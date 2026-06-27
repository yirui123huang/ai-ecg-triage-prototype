# AI-ECG Triage Prototype — GitHub Pages Version

This is a static GitHub Pages website for an educational AI-ECG triage prototype.

## Important safety note

This is an educational research prototype only. It must not be used for real clinical diagnosis, treatment decisions, or patient triage.

## Files

- `index.html` — website page
- `style.css` — website styling
- `script.js` — risk calculation and triage logic
- `model_params.js` — model coefficients exported from Colab
- `export_model_params_from_colab.py` — code to export your trained logistic regression model parameters

## How to use

1. Train `model_C` in Colab.
2. Run the code in `export_model_params_from_colab.py`.
3. Download the generated `model_params.js`.
4. Upload `index.html`, `style.css`, `script.js`, and `model_params.js` to your GitHub repository.
5. Enable GitHub Pages from the repository settings.

## Why this version works on GitHub Pages

GitHub Pages is static hosting, so it cannot directly run Python or load a `.pkl` model file on the server. This version exports the logistic regression equation into JavaScript and runs it directly in the browser.
