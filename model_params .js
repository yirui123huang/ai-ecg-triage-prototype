window.MODEL_PARAMS = {
  "placeholder": false,
  "features": [
    "age_at_ecg",
    "sex",
    "ventricular_rate",
    "atrial_rate",
    "pr_interval",
    "qrs_duration",
    "qt_corrected"
  ],
  "mean": [
    61.269679199724045,
    0.537440496723008,
    83.37899965505346,
    89.73234908589168,
    159.0702311141773,
    94.80925836495344,
    452.8795998620214
  ],
  "scale": [
    16.0088291093417,
    0.4985962386592327,
    20.38871835899758,
    43.8749916168264,
    30.639583171075596,
    21.872021750684034,
    40.09120016897177
  ],
  "coef": [
    0.31283350606670046,
    0.15603496709785625,
    0.17085993600680704,
    0.19827548551001853,
    0.17094889581618888,
    0.33425746391034494,
    0.37294233653649045
  ],
  "intercept": 0.13188698920105854,
  "screening_threshold": 0.4,
  "imputation_medians": {
    "age_at_ecg": 63.0,
    "ventricular_rate": 81.0,
    "atrial_rate": 81.0,
    "pr_interval": 154.0,
    "qrs_duration": 90.0,
    "qt_corrected": 449.0
  },
  "input_ranges": {
    "age_at_ecg": [
      0,
      110
    ],
    "ventricular_rate": [
      30,
      220
    ],
    "atrial_rate": [
      30,
      250
    ],
    "pr_interval": [
      80,
      320
    ],
    "qrs_duration": [
      60,
      220
    ],
    "qt_corrected": [
      300,
      650
    ]
  }
};
