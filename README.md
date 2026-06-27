# AI-ECG Triage Prototype — GitHub Pages Version 2

This is a safety-aware static GitHub Pages website for an educational AI-ECG triage prototype.

## Version 2 improvements

- Median imputation for missing numerical ECG-derived features
- Input range validation
- Warning messages when imputation is applied
- Refusal to predict if too many numerical fields are missing
- Screening threshold stored in `model_params.js`

## Required final step

Run `export_model_params_from_colab.py` in Colab after training `model_C`.
It will download a new `model_params.js`. Upload that file to GitHub and replace the placeholder file.

## Safety note

This is an educational research prototype only. It must not be used for real clinical diagnosis, treatment decisions, or patient triage.
