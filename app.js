/* Fastener Straight-Pull Calculator
   Data was transcribed from Fastener_Lifting_Capacity_Calculator_rev.2_added_imperial_sizes.xlsx.
   This app intentionally hides the full library table from the user-facing screen.
*/
const APP_DATA = {
  "metricFasteners": [
    {
      "designation": "M1x0.25",
      "d_mm": 1,
      "pitch_mm": 0.25,
      "series": "Coarse",
      "d2_mm": 0.83762,
      "d3_mm": 0.6932825,
      "as_mm2": 0.4601755458528989
    },
    {
      "designation": "M1.6x0.35",
      "d_mm": 1.6,
      "pitch_mm": 0.35,
      "series": "Coarse",
      "d2_mm": 1.372668,
      "d3_mm": 1.1705955000000001,
      "as_mm2": 1.270022489944223
    },
    {
      "designation": "M2x0.4",
      "d_mm": 2,
      "pitch_mm": 0.4,
      "series": "Coarse",
      "d2_mm": 1.740192,
      "d3_mm": 1.509252,
      "as_mm2": 2.073227374467911
    },
    {
      "designation": "M2.5x0.45",
      "d_mm": 2.5,
      "pitch_mm": 0.45,
      "series": "Coarse",
      "d2_mm": 2.207716,
      "d3_mm": 1.9479085,
      "as_mm2": 3.390795089543035
    },
    {
      "designation": "M3x0.5",
      "d_mm": 3,
      "pitch_mm": 0.5,
      "series": "Coarse",
      "d2_mm": 2.67524,
      "d3_mm": 2.386565,
      "as_mm2": 5.03083244349935
    },
    {
      "designation": "M4x0.7",
      "d_mm": 4,
      "pitch_mm": 0.7,
      "series": "Coarse",
      "d2_mm": 3.545336,
      "d3_mm": 3.141191,
      "as_mm2": 8.778699557218768
    },
    {
      "designation": "M5x0.8",
      "d_mm": 5,
      "pitch_mm": 0.8,
      "series": "Coarse",
      "d2_mm": 4.480384,
      "d3_mm": 4.018504,
      "as_mm2": 14.182516077409502
    },
    {
      "designation": "M6x1",
      "d_mm": 6,
      "pitch_mm": 1,
      "series": "Coarse",
      "d2_mm": 5.35048,
      "d3_mm": 4.77313,
      "as_mm2": 20.1233297739974
    },
    {
      "designation": "M8x1.25",
      "d_mm": 8,
      "pitch_mm": 1.25,
      "series": "Coarse",
      "d2_mm": 7.1881,
      "d3_mm": 6.466412500000001,
      "as_mm2": 36.60846284207682
    },
    {
      "designation": "M10x1.5",
      "d_mm": 10,
      "pitch_mm": 1.5,
      "series": "Coarse",
      "d2_mm": 9.02572,
      "d3_mm": 8.159695,
      "as_mm2": 57.98947542534723
    },
    {
      "designation": "M12x1.75",
      "d_mm": 12,
      "pitch_mm": 1.75,
      "series": "Coarse",
      "d2_mm": 10.86334,
      "d3_mm": 9.8529775,
      "as_mm2": 84.26636752380863
    },
    {
      "designation": "M14x2",
      "d_mm": 14,
      "pitch_mm": 2,
      "series": "Coarse",
      "d2_mm": 12.70096,
      "d3_mm": 11.54626,
      "as_mm2": 115.43913913746103
    },
    {
      "designation": "M16x2",
      "d_mm": 16,
      "pitch_mm": 2,
      "series": "Coarse",
      "d2_mm": 14.70096,
      "d3_mm": 13.54626,
      "as_mm2": 156.66814448611206
    },
    {
      "designation": "M18x2.5",
      "d_mm": 18,
      "pitch_mm": 2.5,
      "series": "Coarse",
      "d2_mm": 16.3762,
      "d3_mm": 14.932825000000001,
      "as_mm2": 192.47232091033888
    },
    {
      "designation": "M20x2.5",
      "d_mm": 20,
      "pitch_mm": 2.5,
      "series": "Coarse",
      "d2_mm": 18.3762,
      "d3_mm": 16.932825,
      "as_mm2": 244.79397575955002
    },
    {
      "designation": "M22x2.5",
      "d_mm": 22,
      "pitch_mm": 2.5,
      "series": "Coarse",
      "d2_mm": 20.3762,
      "d3_mm": 18.932825,
      "as_mm2": 303.3988159159408
    },
    {
      "designation": "M24x3",
      "d_mm": 24,
      "pitch_mm": 3,
      "series": "Coarse",
      "d2_mm": 22.05144,
      "d3_mm": 20.31939,
      "as_mm2": 352.50332509375215
    },
    {
      "designation": "M27x3",
      "d_mm": 27,
      "pitch_mm": 3,
      "series": "Coarse",
      "d2_mm": 25.05144,
      "d3_mm": 23.31939,
      "as_mm2": 459.40575406937097
    },
    {
      "designation": "M30x3.5",
      "d_mm": 30,
      "pitch_mm": 3.5,
      "series": "Coarse",
      "d2_mm": 27.72668,
      "d3_mm": 25.705955,
      "as_mm2": 560.5863316462294
    },
    {
      "designation": "M36x4",
      "d_mm": 36,
      "pitch_mm": 4,
      "series": "Coarse",
      "d2_mm": 33.40192,
      "d3_mm": 31.09252,
      "as_mm2": 816.7213405677705
    },
    {
      "designation": "M42x4.5",
      "d_mm": 42,
      "pitch_mm": 4.5,
      "series": "Coarse",
      "d2_mm": 39.07716,
      "d3_mm": 36.479085,
      "as_mm2": 1120.908351858376
    },
    {
      "designation": "M48x5",
      "d_mm": 48,
      "pitch_mm": 5,
      "series": "Coarse",
      "d2_mm": 44.7524,
      "d3_mm": 41.86565,
      "as_mm2": 1473.1473655180448
    },
    {
      "designation": "M56x5.5",
      "d_mm": 56,
      "pitch_mm": 5.5,
      "series": "Coarse",
      "d2_mm": 52.42764,
      "d3_mm": 49.252215,
      "as_mm2": 2030.015045242428
    },
    {
      "designation": "M64x6",
      "d_mm": 64,
      "pitch_mm": 6,
      "series": "Coarse",
      "d2_mm": 60.10288,
      "d3_mm": 56.63878,
      "as_mm2": 2675.9695822585345
    },
    {
      "designation": "M16x1.5",
      "d_mm": 16,
      "pitch_mm": 1.5,
      "series": "Fine",
      "d2_mm": 15.02572,
      "d3_mm": 14.159695,
      "as_mm2": 167.2480988911584
    },
    {
      "designation": "M12x1.5",
      "d_mm": 12,
      "pitch_mm": 1.5,
      "series": "Fine",
      "d2_mm": 11.02572,
      "d3_mm": 10.159695,
      "as_mm2": 88.12583127343804
    },
    {
      "designation": "M10x1.25",
      "d_mm": 10,
      "pitch_mm": 1.25,
      "series": "Fine",
      "d2_mm": 9.1881,
      "d3_mm": 8.4664125,
      "as_mm2": 61.198493939887506
    },
    {
      "designation": "M8x1.0",
      "d_mm": 8,
      "pitch_mm": 1,
      "series": "Fine",
      "d2_mm": 7.35048,
      "d3_mm": 6.77313,
      "as_mm2": 39.167036121528014
    },
    {
      "designation": "M20x1.5",
      "d_mm": 20,
      "pitch_mm": 1.5,
      "series": "Fine",
      "d2_mm": 19.02572,
      "d3_mm": 18.159695,
      "as_mm2": 271.50310773759713
    },
    {
      "designation": "M24x2",
      "d_mm": 24,
      "pitch_mm": 2,
      "series": "Fine",
      "d2_mm": 22.70096,
      "d3_mm": 21.54626,
      "as_mm2": 384.41601895251193
    }
  ],
  "inchFasteners": [
    {
      "designation": "1/4-20 UNC",
      "d_in": 0.25,
      "tpi": 20,
      "series": "Coarse",
      "pitch_in": 0.05,
      "d2_in": 0.217524,
      "d3_in": 0.1886565,
      "as_in2": 0.031820918060966576
    },
    {
      "designation": "1/4-28 UNF",
      "d_in": 0.25,
      "tpi": 28,
      "series": "Fine",
      "pitch_in": 0.03571428571428571,
      "d2_in": 0.22680285714285714,
      "d3_in": 0.2061832142857143,
      "as_in2": 0.03637381304022048
    },
    {
      "designation": "5/16-18 UNC",
      "d_in": 0.3125,
      "tpi": 18,
      "series": "Coarse",
      "pitch_in": 0.05555555555555555,
      "d2_in": 0.2764155555555556,
      "d3_in": 0.24434055555555556,
      "as_in2": 0.052430200972068346
    },
    {
      "designation": "5/16-24 UNF",
      "d_in": 0.3125,
      "tpi": 24,
      "series": "Fine",
      "pitch_in": 0.041666666666666664,
      "d2_in": 0.28543666666666667,
      "d3_in": 0.26138041666666667,
      "as_in2": 0.05806595950966357
    },
    {
      "designation": "3/8-16 UNC",
      "d_in": 0.375,
      "tpi": 16,
      "series": "Coarse",
      "pitch_in": 0.0625,
      "d2_in": 0.334405,
      "d3_in": 0.298320625,
      "as_in2": 0.07748953187719644
    },
    {
      "designation": "3/8-24 UNF",
      "d_in": 0.375,
      "tpi": 24,
      "series": "Fine",
      "pitch_in": 0.041666666666666664,
      "d2_in": 0.34793666666666667,
      "d3_in": 0.32388041666666667,
      "as_in2": 0.08782805022544907
    },
    {
      "designation": "7/16-14 UNC",
      "d_in": 0.4375,
      "tpi": 14,
      "series": "Coarse",
      "pitch_in": 0.07142857142857142,
      "d2_in": 0.3911057142857143,
      "d3_in": 0.3498664285714286,
      "as_in2": 0.1063080912975103
    },
    {
      "designation": "7/16-20 UNF",
      "d_in": 0.4375,
      "tpi": 20,
      "series": "Fine",
      "pitch_in": 0.05,
      "d2_in": 0.405024,
      "d3_in": 0.3761565,
      "as_in2": 0.11871589823770387
    },
    {
      "designation": "1/2-13 UNC",
      "d_in": 0.5,
      "tpi": 13,
      "series": "Coarse",
      "pitch_in": 0.07692307692307693,
      "d2_in": 0.45003692307692306,
      "d3_in": 0.4056253846153846,
      "as_in2": 0.14189849261064028
    },
    {
      "designation": "1/2-20 UNF",
      "d_in": 0.5,
      "tpi": 20,
      "series": "Fine",
      "pitch_in": 0.05,
      "d2_in": 0.467524,
      "d3_in": 0.4386565,
      "as_in2": 0.15995273793303477
    },
    {
      "designation": "5/8-11 UNC",
      "d_in": 0.625,
      "tpi": 11,
      "series": "Coarse",
      "pitch_in": 0.09090909090909091,
      "d2_in": 0.5659527272727273,
      "d3_in": 0.5134663636363637,
      "as_in2": 0.2260016350540491
    },
    {
      "designation": "5/8-18 UNF",
      "d_in": 0.625,
      "tpi": 18,
      "series": "Fine",
      "pitch_in": 0.05555555555555555,
      "d2_in": 0.5889155555555555,
      "d3_in": 0.5568405555555556,
      "as_in2": 0.2559574083702571
    },
    {
      "designation": "3/4-10 UNC",
      "d_in": 0.75,
      "tpi": 10,
      "series": "Coarse",
      "pitch_in": 0.1,
      "d2_in": 0.685048,
      "d3_in": 0.627313,
      "as_in2": 0.33445992677566216
    },
    {
      "designation": "3/4-16 UNF",
      "d_in": 0.75,
      "tpi": 16,
      "series": "Fine",
      "pitch_in": 0.0625,
      "d2_in": 0.709405,
      "d3_in": 0.673320625,
      "as_in2": 0.3729600025012075
    },
    {
      "designation": "7/8-9 UNC",
      "d_in": 0.875,
      "tpi": 9,
      "series": "Coarse",
      "pitch_in": 0.1111111111111111,
      "d2_in": 0.8028311111111112,
      "d3_in": 0.7386811111111111,
      "as_in2": 0.4617332579068646
    },
    {
      "designation": "7/8-14 UNF",
      "d_in": 0.875,
      "tpi": 14,
      "series": "Fine",
      "pitch_in": 0.07142857142857142,
      "d2_in": 0.8286057142857143,
      "d3_in": 0.7873664285714286,
      "as_in2": 0.5094726035235054
    },
    {
      "designation": "1-8 UNC",
      "d_in": 1,
      "tpi": 8,
      "series": "Coarse",
      "pitch_in": 0.125,
      "d2_in": 0.91881,
      "d3_in": 0.84664125,
      "as_in2": 0.605743984582786
    },
    {
      "designation": "1-12 UNF",
      "d_in": 1,
      "tpi": 12,
      "series": "Fine",
      "pitch_in": 0.08333333333333333,
      "d2_in": 0.9458733333333333,
      "d3_in": 0.8977608333333333,
      "as_in2": 0.663040004446591
    },
    {
      "designation": "1-1/8-7 UNC",
      "d_in": 1.125,
      "tpi": 7,
      "series": "Coarse",
      "pitch_in": 0.14285714285714285,
      "d2_in": 1.0322114285714286,
      "d3_in": 0.9497328571428572,
      "as_in2": 0.7632733447031844
    },
    {
      "designation": "1-1/4-7 UNC",
      "d_in": 1.25,
      "tpi": 7,
      "series": "Coarse",
      "pitch_in": 0.14285714285714285,
      "d2_in": 1.1572114285714286,
      "d3_in": 1.0747328571428572,
      "as_in2": 0.9691093733690113
    },
    {
      "designation": "1-1/4-12 UNF",
      "d_in": 1.25,
      "tpi": 12,
      "series": "Fine",
      "pitch_in": 0.08333333333333333,
      "d2_in": 1.1958733333333333,
      "d3_in": 1.1477608333333333,
      "as_in2": 1.0729425784160664
    },
    {
      "designation": "1-1/2-6 UNC",
      "d_in": 1.5,
      "tpi": 6,
      "series": "Coarse",
      "pitch_in": 0.16666666666666666,
      "d2_in": 1.3917466666666667,
      "d3_in": 1.2955216666666667,
      "as_in2": 1.405248803607185
    }
  ],
  "materials": [
    {
      "name": "1.2311 / P20 (300 HB)",
      "yield_mpa": 854,
      "uts_mpa": 1014,
      "condition": "280\u2013325 HB (\u224829\u201333 HRC)",
      "notes": "Prehardened mold steel; values at ~300 HB per datasheet."
    },
    {
      "name": "1.2312 / P20+S (300 HB)",
      "yield_mpa": 850,
      "uts_mpa": 960,
      "condition": "280\u2013325 HB (\u224829\u201334 HRC)",
      "notes": "P20+S; improved machinability; values at ~300 HB per datasheet."
    },
    {
      "name": "1.2738 HH / HH P20",
      "yield_mpa": 985,
      "uts_mpa": 1085,
      "condition": "310\u2013355 HB (supplied)",
      "notes": "Grouped representative entry for HH P20 and 1.2738 HH; high-hard prehardened mold steel. Strength values are representative HH values; actual section size and heat treatment matter."
    },
    {
      "name": "ASTM A36 (min)",
      "yield_mpa": 250,
      "uts_mpa": 400,
      "condition": "Plate/structural (min)",
      "notes": "Minimum yield and minimum ultimate per common datasheet (varies with product form)."
    },
    {
      "name": "AISI 1018 (cold drawn)",
      "yield_mpa": 370,
      "uts_mpa": 440,
      "condition": "Cold drawn (typical)",
      "notes": "Typical values from Elgin / MW Components datasheet."
    },
    {
      "name": "1.1730 / AISI 1045",
      "yield_mpa": 530,
      "uts_mpa": 625,
      "condition": "Cold drawn / C45U family",
      "notes": "Grouped representative entry for 1.1730 (C45U) and AISI 1045; values based on typical 1045 cold-drawn properties."
    },
    {
      "name": "H13 / 1.2343",
      "yield_mpa": 1360,
      "uts_mpa": 1580,
      "condition": "~46 HRC (heat treated)",
      "notes": "Representative heat-treated hot-work tool steel entry for H13 / 1.2343 family; actual condition can vary materially."
    }
  ],
  "metricGrades": [
    {
      "name": "8.8",
      "proof_mpa": 600,
      "tensile_mpa": 800,
      "yield_mpa": 640
    },
    {
      "name": "10.9",
      "proof_mpa": 830,
      "tensile_mpa": 1040,
      "yield_mpa": 940
    },
    {
      "name": "12.9",
      "proof_mpa": 970,
      "tensile_mpa": 1220,
      "yield_mpa": 1100
    }
  ],
  "inchGrades": [
    {
      "name": "Grade 2",
      "proof_ksi": 55,
      "tensile_ksi": 74,
      "yield_ksi": 57
    },
    {
      "name": "Grade 5",
      "proof_ksi": 85,
      "tensile_ksi": 120,
      "yield_ksi": 92
    },
    {
      "name": "Grade 8",
      "proof_ksi": 120,
      "tensile_ksi": 150,
      "yield_ksi": 130
    }
  ],
  "defaults": {
    "metric": {
      "fastener": "M16x2",
      "grade": "12.9",
      "engagement": 24,
      "efficiency": 0.85,
      "safetyFactor": 5,
      "derating": 0.75,
      "material": "1.2311 / P20 (300 HB)"
    },
    "inch": {
      "fastener": "3/4-16 UNF",
      "grade": "Grade 8",
      "engagement": 1.125,
      "efficiency": 0.85,
      "safetyFactor": 5,
      "derating": 0.5,
      "material": "1.2311 / P20 (300 HB)"
    }
  }
};

const CONSTANTS = {
  G: 9.80665,
  LBF_TO_N: 4.4482216152605,
  N_TO_LBF: 0.2248089430997105,
  MPA_TO_PSI: 145.0377377
};

const state = {
  unitSystem: "metric",
  metric: { ...APP_DATA.defaults.metric },
  inch: { ...APP_DATA.defaults.inch }
};

const $ = (id) => document.getElementById(id);

const els = {
  unitRadios: [...document.querySelectorAll('input[name="unitSystem"]')],
  fastenerSelect: $("fastenerSelect"),
  gradeSelect: $("gradeSelect"),
  materialSelect: $("materialSelect"),
  engagementInput: $("engagementInput"),
  efficiencyInput: $("efficiencyInput"),
  safetyFactorInput: $("safetyFactorInput"),
  deratingInput: $("deratingInput"),
  lengthUnit: $("lengthUnit"),
  gradeLabel: $("gradeLabel"),
  validationMessages: $("validationMessages"),
  allowablePrimary: $("allowablePrimary"),
  allowableSecondary: $("allowableSecondary"),
  equivalentMass: $("equivalentMass"),
  governingCapacity: $("governingCapacity"),
  boltProof: $("boltProof"),
  stripYield: $("stripYield"),
  governingShort: $("governingShort"),
  fastenerDetails: $("fastenerDetails"),
  calculationDetails: $("calculationDetails"),
  resetButton: $("resetButton"),
  copyButton: $("copyButton"),
  toast: $("toast")
};

function populateSelect(select, options, labelKey = "name", valueKey = "name") {
  select.innerHTML = "";
  for (const item of options) {
    const option = document.createElement("option");
    option.value = item[valueKey];
    option.textContent = item[labelKey];
    select.appendChild(option);
  }
}

function getLibraries(unitSystem) {
  if (unitSystem === "metric") {
    return {
      fasteners: APP_DATA.metricFasteners,
      grades: APP_DATA.metricGrades,
      defaultValues: APP_DATA.defaults.metric
    };
  }
  return {
    fasteners: APP_DATA.inchFasteners,
    grades: APP_DATA.inchGrades,
    defaultValues: APP_DATA.defaults.inch
  };
}

function setInputsFromState() {
  const s = state[state.unitSystem];
  const libs = getLibraries(state.unitSystem);

  els.gradeLabel.textContent = state.unitSystem === "metric" ? "Fastener class" : "Fastener grade";
  els.lengthUnit.textContent = state.unitSystem === "metric" ? "(mm)" : "(in)";

  populateSelect(els.fastenerSelect, libs.fasteners, "designation", "designation");
  populateSelect(els.gradeSelect, libs.grades, "name", "name");
  populateSelect(els.materialSelect, APP_DATA.materials, "name", "name");

  els.fastenerSelect.value = s.fastener;
  els.gradeSelect.value = s.grade;
  els.materialSelect.value = s.material;
  els.engagementInput.value = s.engagement;
  els.efficiencyInput.value = s.efficiency;
  els.safetyFactorInput.value = s.safetyFactor;
  els.deratingInput.value = s.derating;
}

function updateStateFromInputs() {
  const s = state[state.unitSystem];
  s.fastener = els.fastenerSelect.value;
  s.grade = els.gradeSelect.value;
  s.material = els.materialSelect.value;
  s.engagement = Number(els.engagementInput.value);
  s.efficiency = Number(els.efficiencyInput.value);
  s.safetyFactor = Number(els.safetyFactorInput.value);
  s.derating = Number(els.deratingInput.value);
  saveState();
}

function saveState() {
  try {
    localStorage.setItem("fastenerCalculatorState", JSON.stringify(state));
  } catch (_err) {
    // Local storage may be blocked; app still works.
  }
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem("fastenerCalculatorState"));
    if (!saved) return;
    if (saved.unitSystem === "metric" || saved.unitSystem === "inch") state.unitSystem = saved.unitSystem;
    for (const system of ["metric", "inch"]) {
      if (saved[system]) Object.assign(state[system], saved[system]);
    }
  } catch (_err) {
    // Ignore corrupted local storage.
  }
}

function validateInputs(input) {
  const messages = [];

  if (!(input.engagement > 0)) {
    messages.push({ type: "error", text: "Thread engagement length must be greater than 0." });
  }
  if (!(input.efficiency > 0 && input.efficiency <= 1)) {
    messages.push({ type: "error", text: "Engagement efficiency must be greater than 0 and no more than 1.00." });
  }
  if (!(input.safetyFactor > 1)) {
    messages.push({ type: "error", text: "Safety factor should be greater than 1." });
  }
  if (!(input.derating > 0 && input.derating <= 1)) {
    messages.push({ type: "error", text: "Additional derating must be greater than 0 and no more than 1.00." });
  }

  if (input.fastener) {
    const engagementRatio = input.engagement / input.nominalDiameter;
    if (engagementRatio < 1) {
      messages.push({ type: "warning", text: `Engagement is only ${formatNumber(engagementRatio, 2)}D. Review carefully for thread stripping risk.` });
    } else if (engagementRatio < 1.5) {
      messages.push({ type: "info", text: `Engagement is ${formatNumber(engagementRatio, 2)}D. 1.5D or more is often preferred when practical, depending on material and application.` });
    }
  }

  return messages;
}

function getCurrentInput() {
  const unitSystem = state.unitSystem;
  const libs = getLibraries(unitSystem);
  const s = state[unitSystem];

  const fastener = libs.fasteners.find(f => f.designation === s.fastener);
  const grade = libs.grades.find(g => g.name === s.grade);
  const material = APP_DATA.materials.find(m => m.name === s.material);

  return {
    unitSystem,
    fastener,
    grade,
    material,
    engagement: Number(s.engagement),
    efficiency: Number(s.efficiency),
    safetyFactor: Number(s.safetyFactor),
    derating: Number(s.derating),
    nominalDiameter: unitSystem === "metric" ? fastener?.d_mm : fastener?.d_in
  };
}

function calculate(input) {
  if (!input.fastener || !input.grade || !input.material) return null;

  if (input.unitSystem === "metric") {
    const f = input.fastener;
    const boltProofN = f.as_mm2 * input.grade.proof_mpa;
    const boltUltimateN = f.as_mm2 * input.grade.tensile_mpa;
    const leEffMm = input.engagement * input.efficiency;
    const d0Mm = (f.d2_mm + f.d3_mm) / 2;
    const threadShearAreaMm2 = 0.5 * Math.PI * d0Mm * leEffMm;
    const tauYmpa = 0.577 * input.material.yield_mpa;
    const tauUmpa = 0.6 * input.material.uts_mpa;
    const stripYieldN = threadShearAreaMm2 * tauYmpa;
    const stripUltimateN = threadShearAreaMm2 * tauUmpa;
    const governingN = Math.min(boltProofN, stripYieldN);
    const governingMode = boltProofN <= stripYieldN ? "Bolt proof load" : "Internal thread stripping";
    const allowableN = governingN / input.safetyFactor * input.derating;

    return {
      unitSystem: "metric",
      governingMode,
      boltProofN,
      boltUltimateN,
      leEff: leEffMm,
      d0: d0Mm,
      threadShearArea: threadShearAreaMm2,
      tauY: tauYmpa,
      tauU: tauUmpa,
      stripYieldN,
      stripUltimateN,
      governingN,
      allowableN,
      allowableLbf: allowableN * CONSTANTS.N_TO_LBF,
      allowableKn: allowableN / 1000,
      equivalentKg: allowableN / CONSTANTS.G,
      equivalentLbm: allowableN * CONSTANTS.N_TO_LBF
    };
  }

  const f = input.fastener;
  const boltProofLbf = f.as_in2 * input.grade.proof_ksi * 1000;
  const boltUltimateLbf = f.as_in2 * input.grade.tensile_ksi * 1000;
  const leEffIn = input.engagement * input.efficiency;
  const d0In = (f.d2_in + f.d3_in) / 2;
  const threadShearAreaIn2 = 0.5 * Math.PI * d0In * leEffIn;
  const tauYpsi = 0.577 * input.material.yield_mpa * CONSTANTS.MPA_TO_PSI;
  const tauUpsi = 0.6 * input.material.uts_mpa * CONSTANTS.MPA_TO_PSI;
  const stripYieldLbf = threadShearAreaIn2 * tauYpsi;
  const stripUltimateLbf = threadShearAreaIn2 * tauUpsi;
  const governingLbf = Math.min(boltProofLbf, stripYieldLbf);
  const governingMode = boltProofLbf <= stripYieldLbf ? "Bolt proof load" : "Internal thread stripping";
  const allowableLbf = governingLbf / input.safetyFactor * input.derating;
  const allowableN = allowableLbf * CONSTANTS.LBF_TO_N;

  return {
    unitSystem: "inch",
    governingMode,
    boltProofLbf,
    boltUltimateLbf,
    leEff: leEffIn,
    d0: d0In,
    threadShearArea: threadShearAreaIn2,
    tauY: tauYpsi,
    tauU: tauUpsi,
    stripYieldLbf,
    stripUltimateLbf,
    governingLbf,
    allowableLbf,
    allowableN,
    allowableKn: allowableN / 1000,
    equivalentKg: allowableN / CONSTANTS.G,
    equivalentLbm: allowableLbf
  };
}

function formatNumber(value, decimals = 0) {
  if (!Number.isFinite(value)) return "—";
  return new Intl.NumberFormat(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(value);
}

function formatSmart(value, unit) {
  if (!Number.isFinite(value)) return "—";
  const abs = Math.abs(value);
  let decimals = 0;
  if (abs < 10) decimals = 2;
  else if (abs < 100) decimals = 1;
  return `${formatNumber(value, decimals)} ${unit}`;
}

function formatKgFromN(forceN) {
  return formatSmart(forceN / CONSTANTS.G, "kg");
}

function formatKgFromLbf(forceLbf) {
  return formatKgFromN(forceLbf * CONSTANTS.LBF_TO_N);
}

function setDl(dl, rows) {
  dl.innerHTML = "";
  for (const [term, definition] of rows) {
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = term;
    dd.textContent = definition;
    dl.append(dt, dd);
  }
}

function renderMessages(messages) {
  els.validationMessages.innerHTML = "";
  for (const message of messages) {
    const div = document.createElement("div");
    div.className = `message ${message.type}`;
    div.textContent = message.text;
    els.validationMessages.appendChild(div);
  }
}

function render() {
  updateStateFromInputs();

  const input = getCurrentInput();
  const messages = validateInputs(input);
  renderMessages(messages);
  const hasErrors = messages.some(m => m.type === "error");
  const result = hasErrors ? null : calculate(input);

  if (!result) {
    els.allowablePrimary.textContent = "—";
    els.allowableSecondary.textContent = "Correct input errors to calculate.";
    els.equivalentMass.textContent = "—";
    els.governingCapacity.textContent = "—";
    els.boltProof.textContent = "—";
    els.stripYield.textContent = "—";
    els.governingShort.textContent = "Input issue";
    setDl(els.fastenerDetails, []);
    setDl(els.calculationDetails, []);
    return;
  }

  els.governingShort.textContent = result.governingMode;

  if (result.unitSystem === "metric") {
    els.allowablePrimary.textContent = formatSmart(result.equivalentKg, "kg");
    els.allowableSecondary.textContent = `${formatSmart(result.allowableKn, "kN")} | ${formatSmart(result.allowableLbf, "lbf")}`;
    els.governingCapacity.textContent = formatKgFromN(result.governingN);
    els.boltProof.textContent = formatKgFromN(result.boltProofN);
    els.stripYield.textContent = formatKgFromN(result.stripYieldN);
    setDl(els.fastenerDetails, [
      ["Nominal diameter", formatSmart(input.fastener.d_mm, "mm")],
      ["Pitch", formatSmart(input.fastener.pitch_mm, "mm")],
      ["Series", input.fastener.series],
      ["Tensile area", `${formatNumber(input.fastener.as_mm2, 2)} mm²`]
    ]);
    setDl(els.calculationDetails, [
      ["Effective engagement", formatSmart(result.leEff, "mm")],
      ["Mean shear diameter", formatSmart(result.d0, "mm")],
      ["Thread shear area", `${formatNumber(result.threadShearArea, 2)} mm²`],
      ["Tapped material shear yield", `${formatNumber(result.tauY, 1)} MPa`],
      ["Bolt ultimate tensile load", `${formatKgFromN(result.boltUltimateN)} (${formatSmart(result.boltUltimateN / 1000, "kN")})`],
      ["Thread strip ultimate load", `${formatKgFromN(result.stripUltimateN)} (${formatSmart(result.stripUltimateN / 1000, "kN")})`]
    ]);
  } else {
    els.allowablePrimary.textContent = formatSmart(result.equivalentKg, "kg");
    els.allowableSecondary.textContent = `${formatSmart(result.allowableLbf, "lbf")} | ${formatSmart(result.allowableKn, "kN")}`;
    els.governingCapacity.textContent = formatKgFromLbf(result.governingLbf);
    els.boltProof.textContent = formatKgFromLbf(result.boltProofLbf);
    els.stripYield.textContent = formatKgFromLbf(result.stripYieldLbf);
    setDl(els.fastenerDetails, [
      ["Nominal diameter", `${formatNumber(input.fastener.d_in, 3)} in`],
      ["TPI", `${formatNumber(input.fastener.tpi, 0)}`],
      ["Series", input.fastener.series],
      ["Tensile area", `${formatNumber(input.fastener.as_in2, 4)} in²`]
    ]);
    setDl(els.calculationDetails, [
      ["Effective engagement", `${formatNumber(result.leEff, 3)} in`],
      ["Mean shear diameter", `${formatNumber(result.d0, 3)} in`],
      ["Thread shear area", `${formatNumber(result.threadShearArea, 4)} in²`],
      ["Tapped material shear yield", `${formatNumber(result.tauY, 0)} psi`],
      ["Bolt ultimate tensile load", `${formatKgFromLbf(result.boltUltimateLbf)} (${formatSmart(result.boltUltimateLbf, "lbf")})`],
      ["Thread strip ultimate load", `${formatKgFromLbf(result.stripUltimateLbf)} (${formatSmart(result.stripUltimateLbf, "lbf")})`]
    ]);
  }

  els.equivalentMass.textContent = `${formatSmart(result.allowableKn, "kN")} | ${formatSmart(result.allowableLbf, "lbf")}`;
}

function resetCurrentSystem() {
  const defaults = getLibraries(state.unitSystem).defaultValues;
  state[state.unitSystem] = { ...defaults };
  setInputsFromState();
  render();
}

function copySummary() {
  const input = getCurrentInput();
  const result = calculate(input);
  if (!result) return;

  const loadLine = `${formatSmart(result.equivalentKg, "kg")} (${formatSmart(result.allowableKn, "kN")}; ${formatSmart(result.allowableLbf, "lbf")})`;

  const text = [
    "Fastener straight-pull estimate",
    `Unit system: ${result.unitSystem === "metric" ? "Metric" : "Inch-series"}`,
    `Fastener: ${input.fastener.designation}`,
    `Grade/class: ${input.grade.name}`,
    `Tapped material: ${input.material.name}`,
    `Engagement: ${input.engagement} ${result.unitSystem === "metric" ? "mm" : "in"}`,
    `Efficiency: ${input.efficiency}`,
    `Safety factor: ${input.safetyFactor}`,
    `Derating: ${input.derating}`,
    `Governing limit: ${result.governingMode}`,
    `Estimated allowable straight-pull load: ${loadLine}`,
    "Note: engineering guidance only; not a certified lifting-point rating."
  ].join("\n");

  navigator.clipboard?.writeText(text).then(() => showToast("Summary copied")).catch(() => showToast("Copy unavailable"));
}

function showToast(text) {
  els.toast.textContent = text;
  els.toast.classList.add("show");
  setTimeout(() => els.toast.classList.remove("show"), 1600);
}

function onSystemChange(value) {
  state.unitSystem = value;
  for (const radio of els.unitRadios) radio.checked = radio.value === value;
  setInputsFromState();
  render();
}

function init() {
  loadState();
  for (const radio of els.unitRadios) {
    radio.checked = radio.value === state.unitSystem;
    radio.addEventListener("change", () => onSystemChange(radio.value));
  }

  setInputsFromState();

  for (const el of [
    els.fastenerSelect,
    els.gradeSelect,
    els.materialSelect,
    els.engagementInput,
    els.efficiencyInput,
    els.safetyFactorInput,
    els.deratingInput
  ]) {
    el.addEventListener("input", render);
    el.addEventListener("change", render);
  }

  els.resetButton.addEventListener("click", resetCurrentSystem);
  els.copyButton.addEventListener("click", copySummary);
  render();
}

init();

if (typeof module !== "undefined") {
  module.exports = { APP_DATA, CONSTANTS, calculate };
}
