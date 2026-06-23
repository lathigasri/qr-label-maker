(function () {
  "use strict";

  var input = document.getElementById("qr-input");
  var qrContainer = document.getElementById("qrcode");
  var emptyState = document.getElementById("empty-state");
  var charCount = document.getElementById("char-count");
  var capacityWarning = document.getElementById("capacity-warning");
  var caption = document.getElementById("label-caption");
  var scanLine = document.getElementById("scan-line");
  var downloadBtn = document.getElementById("download-btn");
  var sizeChips = document.querySelectorAll(".chip[data-size]");
  var levelChips = document.querySelectorAll(".chip[data-level]");
  var swatches = document.querySelectorAll(".swatch[data-dark]");

  // qrcodejs' "H" (high) correction level tops out reliably around ~1270
  // alphanumeric / ~750 byte characters depending on content mix. We warn
  // well before that so the code stays scannable.
  var SAFE_LIMIT = 700;

  var state = {
    text: input.value,
    size: 320,
    level: "M",
    dark: "#1C1B17",
    light: "#F7F3E8"
  };

  var debounceTimer = null;

  function truncate(str, max) {
    if (str.length <= max) return str;
    return str.slice(0, max - 1).trim() + "…";
  }

  function renderQR() {
    qrContainer.innerHTML = "";

    var text = state.text.trim();
    var hasText = text.length > 0;

    emptyState.hidden = hasText;
    downloadBtn.disabled = !hasText;
    caption.textContent = hasText ? truncate(text, 64) : "your label appears here";

    if (!hasText) return;

    // eslint-disable-next-line no-undef
    new QRCode(qrContainer, {
      text: text,
      width: state.size,
      height: state.size,
      colorDark: state.dark,
      colorLight: state.light,
      correctLevel: QRCode.CorrectLevel[state.level]
    });

    // restart the scan-line sweep
    scanLine.classList.remove("is-scanning");
    // force reflow so the animation can replay
    void scanLine.offsetWidth;
    scanLine.classList.add("is-scanning");
  }

  function updateCharCount() {
    var len = state.text.length;
    charCount.textContent = len + (len === 1 ? " character" : " characters");
    var overLimit = len > SAFE_LIMIT;
    capacityWarning.hidden = !overLimit;
  }

  function scheduleRender() {
    updateCharCount();
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(renderQR, 180);
  }

  input.addEventListener("input", function () {
    state.text = input.value;
    scheduleRender();
  });

  sizeChips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      sizeChips.forEach(function (c) { c.classList.remove("is-active"); });
      chip.classList.add("is-active");
      state.size = parseInt(chip.getAttribute("data-size"), 10);
      renderQR();
    });
  });

  levelChips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      levelChips.forEach(function (c) { c.classList.remove("is-active"); });
      chip.classList.add("is-active");
      state.level = chip.getAttribute("data-level");
      renderQR();
    });
  });

  swatches.forEach(function (sw) {
    sw.addEventListener("click", function () {
      swatches.forEach(function (s) { s.classList.remove("is-active"); });
      sw.classList.add("is-active");
      state.dark = sw.getAttribute("data-dark");
      state.light = sw.getAttribute("data-light");
      renderQR();
    });
  });

  downloadBtn.addEventListener("click", function () {
    var canvas = qrContainer.querySelector("canvas");
    if (!canvas) return;

    // Re-draw onto a padded canvas so the downloaded PNG has a clean
    // quiet-zone border around the code, same as the on-screen label.
    var pad = Math.round(canvas.width * 0.12);
    var out = document.createElement("canvas");
    out.width = canvas.width + pad * 2;
    out.height = canvas.height + pad * 2;
    var ctx = out.getContext("2d");
    ctx.fillStyle = state.light;
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(canvas, pad, pad);

    var link = document.createElement("a");
    link.download = "qr-label.png";
    link.href = out.toDataURL("image/png");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });

  // initial paint
  updateCharCount();
  renderQR();
})();
