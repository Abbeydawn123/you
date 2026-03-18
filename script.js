let userName = "";
let selectedStyle = "";

function startFlow() {
  document.getElementById("flow").classList.remove("hidden");
}

function nextStep(step) {
  document.querySelectorAll(".step").forEach(s => s.classList.add("hidden"));
  document.getElementById("step" + step).classList.remove("hidden");

  if (step === 2) {
    userName = document.getElementById("nameInput").value;
  }
}

function selectStyle(style) {
  selectedStyle = style;
  showPreview();
}

function showPreview() {
  document.querySelectorAll(".step").forEach(s => s.classList.add("hidden"));
  document.getElementById("step3").classList.remove("hidden");

  let preview = document.getElementById("previewBox");
  preview.className = selectedStyle;
  preview.innerText = userName;
}

function resetFlow() {
  location.reload();
}