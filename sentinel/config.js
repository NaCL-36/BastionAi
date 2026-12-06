/* Sentinel front-end configuration. Edit this file; no other file needs to change.
   The model itself never runs in the browser: it runs behind an API (see README.md). */
window.SENTINEL_CONFIG = {
  /* null  = no backend connected (real analysis is disabled).
     ''    = same origin as this page (e.g. the backend also serves this site).
     'http://localhost:8000' = a separate backend during development. */
  API_URL: null,
  PREDICT_PATH: '/api/predict',   // PROPOSED path, not confirmed by any backend yet
  TIMEOUT_MS: 15000,
  /* Show a confidence value only if the model really returns one AND its meaning is known. */
  SHOW_CONFIDENCE: false,
  /* Input schema: copy it from the real model (names, order, types, allowed values).
     Left empty on purpose: no model file or schema was available, so nothing is guessed.
     Entry shape:
       { name: '<exact feature name>', label: 'Readable label', type: 'number' | 'text' | 'select',
         required: true, min: 0, max: 100, step: 1, options: ['a','b'], hint: 'optional help text' } */
  FEATURES: []
};
