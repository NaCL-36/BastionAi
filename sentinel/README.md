# Sentinel (educational graduation project)

Static front end for a machine-learning intrusion-detection project. **No model file or Backend was available when this
version was prepared**, so real model analysis is disabled and nothing about the model is assumed.

## Architecture (proposed)
User -> website (this folder) -> API -> Backend (preprocessing + model) -> result shown in the website.
The model never runs in the browser. The site does not capture network traffic and does not block anything.

## Run the site
Open `index.html`, or serve the folder: `python -m http.server` and visit http://localhost:8000.

## What works now
- Navigation, animations, themes, NSL-KDD KDDTrain+ statistics (published figures).
- **Simulation** page: random records and fixed illustrative rules. It never calls the model.
- **Model** page: schema-driven form, validation, request states (ready, analyzing, success, input error,
  server/API error, empty or unexpected response), double-submit protection and configurable request timeout.
- English/Arabic interface toggle, responsive RTL layout, appearance, contrast and motion preferences.
- Account menu preview and local activity dashboard. It records up to 500 recent events in this browser only;
  the demo login is not authentication and the log is not secure or shared across devices.

## What is NOT done (needs your input)
1. The trained model file and its framework (scikit-learn, PyTorch, ...).
2. Exact feature names, order, types and allowed values, plus preprocessing used in training
   (encoding, scaling, missing values). Put the feature list in `FEATURES` in `config.js`.
3. The class labels the model predicts and a known input/output example.
4. A Backend exposing the API below. None was created: a fake backend would pretend predictions work.
5. Real account authentication, roles and a central admin audit trail. Current account and activity screens are local demos.
6. Whether the model returns a confidence and how it is computed (`SHOW_CONFIDENCE` stays `false` until known).
7. CSV upload: only add once the exact column names/order of the file are known. Not implemented.

## Configure the API address
Edit `config.js`: `API_URL: null` (disabled) | `''` (same origin) | `'http://localhost:8000'` (separate dev backend).
A separate backend must allow CORS for the site's origin. No secrets belong in front-end files.

## Proposed API contract (UNCONFIRMED, adjust to the real Backend)
`POST /api/predict` with `Content-Type: application/json`

Request: `{ "record": { "<feature_name>": <value>, ... } }`

Response the UI understands: `{ "prediction": "<class label>" }`
Optional: `"confidence": <number 0..1>`, shown only if `SHOW_CONFIDENCE` is true.
Status codes: 400/422 = invalid record, other non-2xx = service error. Error bodies should avoid internal details.

## Backend requirements (when you build it)
Load the model safely for its format, validate inputs against the expected features, apply the same preprocessing
in the same order as training, return the predicted class, handle errors without leaking internals, and document the
dependencies. Do not store user inputs unless you document it. Packet capture and automatic blocking are separate
components and are out of scope here.
