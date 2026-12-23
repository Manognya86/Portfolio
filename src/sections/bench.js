// Where the things lie in the two pictures of the bench: left, top, right and bottom as shares of
// the picture. Measured from the same scene that the photographs were rendered from. The order is
// the number each thing has in bench-*-ids.webp, starting at 1.
export const NAMES = 'radar camera us1 us2 plate caliper gpu c18650 c26650 c21700 coin0 coin1 coin2 pole panel steth scope vial form paper pen lens news redact tablet card slide'.split(' ');
export const BOXES = {
  wide: {
    radar: [0.62, 0.4485, 0.7161, 0.5704], camera: [0.6539, 0.4469, 0.7553, 0.602], us1: [0.5478, 0.5286, 0.5764, 0.6066], us2: [0.5764, 0.5286, 0.6053, 0.6066],
    plate: [0.5444, 0.6531, 0.7458, 0.8536], caliper: [0.7153, 0.7036, 0.7625, 1], gpu: [0.5436, 0, 0.6189, 0.3801], c18650: [0.5456, 0.3969, 0.5953, 0.4286],
    c26650: [0.545, 0.4265, 0.5953, 0.4673], c21700: [0.545, 0.4673, 0.5989, 0.5066], coin0: [0.5953, 0.3974, 0.6169, 0.4316], coin1: [0.5953, 0.4316, 0.6169, 0.4633],
    coin2: [0.5953, 0.4633, 0.6169, 0.502], pole: [0.5481, 0.8541, 0.6494, 0.9832], panel: [0.6225, 0.1413, 0.8419, 0.4296], steth: [0.8572, 0.1036, 0.9694, 0.4622],
    form: [0.7714, 0.674, 0.925, 1], paper: [0.9147, 0.7184, 0.9272, 1], pen: [0.8783, 0.7577, 0.9133, 0.8974], tablet: [0.7606, 0.449, 0.9361, 0.6699],
  },
  tall: {
    radar: [0.2667, 0.6869, 0.4796, 0.7553], camera: [0.3407, 0.69, 0.5605, 0.7569], us1: [0.1025, 0.7503, 0.1667, 0.7947], us2: [0.1667, 0.7503, 0.234, 0.7947],
    plate: [0.0944, 0.7947, 0.5395, 0.9053], caliper: [0.4753, 0.8231, 0.5759, 1], gpu: [0, 0.5233, 0.2593, 0.6731], c18650: [0.0963, 0.6806, 0.2111, 0.6978],
    c26650: [0.0951, 0.6967, 0.2056, 0.7189], c21700: [0.0951, 0.7189, 0.2185, 0.7422], coin0: [0.2056, 0.6811, 0.258, 0.6994], coin1: [0.2056, 0.6994, 0.258, 0.7164],
    coin2: [0.2056, 0.7164, 0.258, 0.74], pole: [0.1056, 0.9039, 0.3278, 0.9736], panel: [0.2562, 0.5319, 0.7438, 0.6897], steth: [0.7185, 0.5017, 0.9654, 0.6947],
    form: [0.5932, 0.8206, 0.9352, 1], paper: [0.9099, 0.8483, 0.9377, 1], pen: [0.8302, 0.8667, 0.9074, 0.9417], tablet: [0.5747, 0.6994, 0.9654, 0.8219],
  },
};

// The names a model gives to things, for the bench and the five close-ups after it. Each one: the words, a
// place in the picture, which corner of the label stands there (top, center or bottom, then left, center or
// right), the thing it belongs to, and a 1 if it is written upwards. unit: how large the words are meant to be.
export const LABELS = {
  wide: [
    { unit: 0.0063, list: [
      ['Cold plate', 0.5469, 0.3764, 'tl', 'gpu'],
      ['Coolant in', 0.5573, 0.1203, 'br', 'gpu'],
      ['Coolant out', 0.6006, 0.1133, 'bl', 'gpu'],
      ['X-ray', 0.6279, 0.1453, 'bl', 'panel'],
      ['Fracture', 0.6859, 0.2481, 'tr', 'panel'],
      ['Blood smears', 0.8298, 0.3905, 'tr', 'panel'],
      ['Batteries', 0.5485, 0.5058, 'tl', 'c21700'],
      ['Radar', 0.6234, 0.4521, 'bl', 'radar'],
      ['Camera', 0.7263, 0.4507, 'bl', 'camera'],
      ['Ultrasonic', 0.5511, 0.6026, 'tl', 'us1'],
      ['License plate', 0.7472, 0.6569, 'br', 'plate'],
      ['65 mm', 0.5543, 0.7624, 'cc', 'plate', 1],
      ['Utility pole', 0.6009, 0.897, 'bl', 'pole'],
      ['Prompt injection', 0.8132, 0.6298, 'tl', 'tablet'],
      ['Loan form, 20 fields', 0.7785, 0.6775, 'bl', 'form'],
    ] },
    { unit: 0.0092, list: [
      ['Camera', 0.4144, 0.8113, 'br', 'camera'],
      ['Radar', 0.5363, 0.5956, 'bl', 'radar'],
      ['65 mm', 0.4502, 0.2471, 'cc', 'plate'],
      ['Ultrasonic', 0.8488, 0.8438, 'bl', 'us2'],
      ['License plate', 0.4383, 0.4685, 'tl', 'plate'],
    ] },
    { unit: 0.0092, list: [
      ['Cold plate', 0.6666, 0.2834, 'br', 'gpu'],
      ['Coolant in', 0.683, 0.211, 'cr', 'gpu'],
      ['Coolant out', 0.821, 0.211, 'cl', 'gpu'],
      ['18650, Li-ion', 0.3446, 0.646, 'bl', 'c18650'],
      ['26650, LiFePO₄', 0.4025, 0.9244, 'tl', 'c26650'],
      ['21700, Li-ion', 0.6863, 0.8073, 'tl', 'c21700'],
    ] },
    { unit: 0.0092, list: [
      ['Fracture', 0.5063, 0.8221, 'tr', 'panel'],
      ['Blood smears', 0.8019, 0.7268, 'bl', 'panel'],
      ['White blood cells', 0.7484, 0.1979, 'bl', 'slide'],
    ] },
    { unit: 0.0092, list: [
      ['Loan form, 20 fields', 0.4929, 0.1905, 'bl', 'form'],
      ['Signature', 0.3635, 0.7659, 'tl', 'form'],
    ] },
    { unit: 0.0092, list: [
      ['Prompt injection', 0.5643, 0.4064, 'bl', 'tablet'],
      ['Personal data removed', 0.4039, 0.7172, 'br', 'redact'],
      ['Fake news', 0.8884, 0.2734, 'bl', 'news'],
    ] },
  ],
  tall: [
    { unit: 0.0236, list: [
      ['Cold plate', 0.0989, 0.6691, 'tl', 'gpu'],
      ['X-ray', 0.2711, 0.5354, 'bl', 'panel'],
      ['Fracture', 0.3984, 0.5907, 'tr', 'panel'],
      ['Blood smears', 0.7237, 0.5435, 'tr', 'panel'],
      ['Radar', 0.2768, 0.6903, 'bl', 'radar'],
      ['Camera', 0.4944, 0.6932, 'bl', 'camera'],
      ['Ultrasonic', 0.1124, 0.7907, 'tl', 'us1'],
      ['License plate', 0.5424, 0.7981, 'br', 'plate'],
      ['Utility pole', 0.2215, 0.9272, 'bl', 'pole'],
      ['Prompt injection', 0.9172, 0.798, 'tr', 'tablet'],
      ['Loan form, 20 fields', 0.6113, 0.8236, 'bl', 'form'],
    ] },
    { unit: 0.0258, list: [
      ['Camera', 0.1799, 0.4479, 'br', 'camera'],
      ['Radar', 0.3214, 0.3626, 'bl', 'radar'],
      ['65 mm', 0.2143, 0.2256, 'cc', 'plate'],
      ['Ultrasonic', 0.7617, 0.5321, 'tr', 'us2'],
      ['License plate', 0.209, 0.1211, 'bl', 'plate'],
    ] },
    { unit: 0.0258, list: [
      ['Cold plate', 0.5405, 0.2401, 'br', 'gpu'],
      ['Coolant in', 0.564, 0.2, 'cr', 'gpu'],
      ['Coolant out', 0.747, 0.2, 'cl', 'gpu'],
      ['18650, Li-ion', 0.1181, 0.3826, 'bl', 'c18650'],
      ['26650, LiFePO₄', 0.1931, 0.4979, 'tl', 'c26650'],
      ['21700, Li-ion', 0.5623, 0.3853, 'bl', 'c21700'],
    ] },
    { unit: 0.0258, list: [
      ['Fracture', 0.3222, 0.455, 'tr', 'panel'],
      ['Blood smears', 0.7065, 0.4169, 'bl', 'panel'],
      ['White blood cells', 0.6189, 0.204, 'bl', 'slide'],
    ] },
    { unit: 0.0258, list: [
      ['Loan form, 20 fields', 0.2197, 0.203, 'bl', 'form'],
      ['Signature', 0.0515, 0.4325, 'tl', 'form'],
    ] },
    { unit: 0.0258, list: [
      ['Prompt injection', 0.3476, 0.2892, 'bl', 'tablet'],
      ['Personal data removed', 0.0646, 0.4197, 'bl', 'redact'],
    ] },
  ],
};
