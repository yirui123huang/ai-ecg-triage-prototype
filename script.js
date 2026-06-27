const FEATURES = [
  "age_at_ecg",
  "sex",
  "ventricular_rate",
  "atrial_rate",
  "pr_interval",
  "qrs_duration",
  "qt_corrected",
];

function sigmoid(x) {
  return 1 / (1 + Math.exp(-x));
}

function getValue(id) {
  const value = Number(document.getElementById(id).value);
  if (Number.isNaN(value)) {
    throw new Error(`Invalid value for ${id}`);
  }
  return value;
}

function predictProbability(input) {
  if (!window.MODEL_PARAMS || window.MODEL_PARAMS.placeholder === true) {
    throw new Error("Model parameters not loaded.");
  }

  const params = window.MODEL_PARAMS;
  let linear = params.intercept;

  FEATURES.forEach((feature, index) => {
    const scaled = (input[feature] - params.mean[index]) / params.scale[index];
    linear += params.coef[index] * scaled;
  });

  return sigmoid(linear);
}

function triageDecision(probability) {
  if (probability >= 0.65) {
    return {
      triage: "Recommend echocardiography",
      explanation:
        "The predicted risk is high. In this prototype workflow, further echocardiographic assessment may be considered by a clinician.",
    };
  }

  if (probability < 0.35) {
    return {
      triage: "Low priority for echo",
      explanation:
        "The predicted risk is low based on the input ECG-derived features. This does not exclude disease and should not replace clinical judgement.",
    };
  }

  return {
    triage: "Clinician review needed",
    explanation:
      "The model is uncertain. In this prototype workflow, the ECG and clinical context should be reviewed by a clinician instead of forcing a binary AI decision.",
  };
}

function updateOutput(probability) {
  const screening =
    probability >= 0.40
      ? "Screen positive at threshold 0.40"
      : "Screen negative at threshold 0.40";

  const triage = triageDecision(probability);

  document.getElementById("risk-probability").textContent = probability.toFixed(3);
  document.getElementById("screening-decision").textContent = screening;
  document.getElementById("triage-output").textContent = triage.triage;
  document.getElementById("explanation-text").textContent = triage.explanation;
}

document.getElementById("triage-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const input = {
    age_at_ecg: getValue("age_at_ecg"),
    sex: getValue("sex"),
    ventricular_rate: getValue("ventricular_rate"),
    atrial_rate: getValue("atrial_rate"),
    pr_interval: getValue("pr_interval"),
    qrs_duration: getValue("qrs_duration"),
    qt_corrected: getValue("qt_corrected"),
  };

  try {
    const probability = predictProbability(input);
    updateOutput(probability);
    document.getElementById("model-warning").classList.add("hidden");
  } catch (error) {
    document.getElementById("risk-probability").textContent = "—";
    document.getElementById("screening-decision").textContent = "Model unavailable";
    document.getElementById("triage-output").textContent = "Upload model_params.js";
    document.getElementById("explanation-text").textContent =
      "Run the Colab export code to create model_params.js, then upload it to GitHub.";
    document.getElementById("model-warning").classList.remove("hidden");
  }
});
