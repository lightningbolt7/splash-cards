// Background removal, run off the main thread so the UI stays responsive.
// Model: BRIA RMBG-1.4 (free for non-commercial use) via Transformers.js.
// The model downloads once from Hugging Face and is cached by the browser.
const TF_URL = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js';
const MODEL_ID = 'briaai/RMBG-1.4';

let lib = null, model = null, processor = null, device = null;

async function hasWebGPU() {
  try { return !!(self.navigator && navigator.gpu && await navigator.gpu.requestAdapter()); }
  catch { return false; }
}

async function load(preferGPU) {
  lib ??= await import(TF_URL);
  const { AutoModel, AutoProcessor, env } = lib;
  env.allowLocalModels = false;
  const files = {};
  const progress_callback = (p) => {
    if (p.status === 'progress' && p.file && p.total) {
      files[p.file] = [p.loaded, p.total];
      let l = 0, t = 0;
      for (const [a, b] of Object.values(files)) { l += a; t += b; }
      postMessage({ type: 'progress', loaded: l, total: t });
    }
  };
  const tryLoad = (dev) => AutoModel.from_pretrained(MODEL_ID, {
    device: dev,
    dtype: dev === 'webgpu' ? 'fp16' : 'q8',
    config: { model_type: 'custom' },
    progress_callback,
  });
  if (preferGPU && await hasWebGPU()) {
    try { model = await tryLoad('webgpu'); device = 'webgpu'; }
    catch { model = null; }
  }
  if (!model) { model = await tryLoad('wasm'); device = 'wasm'; }
  processor = await AutoProcessor.from_pretrained(MODEL_ID, {
    config: {
      do_normalize: true, do_pad: false, do_rescale: true, do_resize: true,
      image_mean: [0.5, 0.5, 0.5], feature_extractor_type: 'ImageFeatureExtractor',
      image_std: [1, 1, 1], resample: 2, rescale_factor: 0.00392156862745098,
      size: { width: 1024, height: 1024 },
    },
  });
}

self.onmessage = async ({ data }) => {
  try {
    if (!model) {
      postMessage({ type: 'loading' });
      await load(!!data.preferGPU);
    }
    postMessage({ type: 'running', device });
    const { RawImage } = lib;
    const image = await RawImage.fromBlob(data.blob);
    const { pixel_values } = await processor(image);
    const { output } = await model({ input: pixel_values });
    const mask = await RawImage.fromTensor(output[0].mul(255).to('uint8')).resize(image.width, image.height);
    const buf = new Uint8ClampedArray(mask.data);
    postMessage({ type: 'done', mask: buf, width: mask.width, height: mask.height, channels: mask.channels }, [buf.buffer]);
  } catch (e) {
    postMessage({ type: 'error', message: String((e && e.message) || e) });
  }
};
