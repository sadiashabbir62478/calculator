// Standard Calculator
let stdExp = "";
function handleStandard(val) {
  const display = document.getElementById("standard-display");
  if (val === "C") stdExp = "";
  else if (val === "DEL") stdExp = stdExp.slice(0, -1);
  else if (val === "=") {
    try {
      stdExp = eval(stdExp).toString();
    } catch {
      stdExp = "Error";
    }
  } else {
    stdExp += val;
  }
  display.value = stdExp;
}

// Scientific Calculator
let sciExp = "";
function handleScientific(val) {
  const display = document.getElementById("scientific-display");
  if (val === "pi") val = Math.PI.toString();
  if (val === "=") {
    try {
      sciExp = eval(sciExp).toString();
    } catch {
      sciExp = "Error";
    }
  } else if (["sin", "cos", "tan", "log", "ln", "sqrt"].includes(val)) {
    try {
      const num = parseFloat(sciExp);
      const fn = {
        sin: Math.sin,
        cos: Math.cos,
        tan: Math.tan,
        log: Math.log10,
        ln: Math.log,
        sqrt: Math.sqrt
      }[val];
      sciExp = fn(num).toString();
    } catch {
      sciExp = "Error";
    }
  } else if (val === "^") {
    sciExp += "**";
  } else {
    sciExp += val;
  }
  display.value = sciExp;
}

// Percentage Calculator
function calculatePercentage() {
  const value = parseFloat(document.getElementById("percentage-value").value);
  const percent = parseFloat(document.getElementById("percentage-percent").value);
  const result = (value * percent) / 100;
  document.getElementById("percentage-result").textContent = `${percent}% of ${value} is ${result}`;
}

// Volume Calculator
function calculateVolume() {
  const shape = document.getElementById("volume-shape").value;
  let volume = 0;
  if (shape === "cube") {
    const s = parseFloat(document.getElementById("cube-side").value);
    volume = Math.pow(s, 3);
  } else if (shape === "sphere") {
    const r = parseFloat(document.getElementById("sphere-radius").value);
    volume = (4 / 3) * Math.PI * Math.pow(r, 3);
  } else if (shape === "cylinder") {
    const r = parseFloat(document.getElementById("cylinder-radius").value);
    const h = parseFloat(document.getElementById("cylinder-height").value);
    volume = Math.PI * Math.pow(r, 2) * h;
  }
  document.getElementById("volume-result").textContent = `Volume: ${volume.toFixed(2)}`;
}

function renderVolumeInputs() {
  const shape = document.getElementById("volume-shape").value;
  const container = document.getElementById("volume-inputs");
  if (shape === "cube") {
    container.innerHTML = `<label>Side: <input type="number" id="cube-side" /></label>`;
  } else if (shape === "sphere") {
    container.innerHTML = `<label>Radius: <input type="number" id="sphere-radius" /></label>`;
  } else if (shape === "cylinder") {
    container.innerHTML = `
      <label>Radius: <input type="number" id="cylinder-radius" /></label>
      <label>Height: <input type="number" id="cylinder-height" /></label>`;
  }
}

// Fraction Calculator
function calculateFraction() {
  const [a, b] = document.getElementById("frac1").value.split("/").map(Number);
  const [c, d] = document.getElementById("frac2").value.split("/").map(Number);
  const op = document.getElementById("fraction-op").value;
  let result;
  if (op === "+") result = (a / b) + (c / d);
  else if (op === "-") result = (a / b) - (c / d);
  else if (op === "*") result = (a / b) * (c / d);
  else if (op === "/") result = (a / b) / (c / d);
  document.getElementById("fraction-result").textContent = `Result: ${result.toFixed(2)}`;
}

// Triangle Area Calculator
function calculateTriangleArea() {
  const base = parseFloat(document.getElementById("triangle-base").value);
  const height = parseFloat(document.getElementById("triangle-height").value);
  const area = 0.5 * base * height;
  document.getElementById("triangle-result").textContent = `Area: ${area}`;
}

// Standard Deviation Calculator
function calculateStdDev() {
  const values = document.getElementById("stddev-values").value.split(",").map(Number);
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length;
  const stddev = Math.sqrt(variance);
  document.getElementById("stddev-result").textContent = `Std Dev: ${stddev.toFixed(2)}`;
}
