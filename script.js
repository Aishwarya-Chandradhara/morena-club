(() => {
  "use strict";

  // Change these to suit your launch.
  const CONFIG = {
    launchDate: "2027-03-01T09:00:00+13:00", // ISO 8601 with time zone
    launchedText: "We're open. Mōrena!"
  };

  const $ = (id) => document.getElementById(id);
  const units = ["days", "hours", "minutes", "seconds"].map($);
  const launch = new Date(CONFIG.launchDate).getTime();
  let timer;

  function updateCountdown() {
    const total = Math.max(0, Math.floor((launch - Date.now()) / 1000)) || 0;
    const values = [
      Math.floor(total / 86400),
      Math.floor(total / 3600) % 24,
      Math.floor(total / 60) % 60,
      total % 60
    ];

    units.forEach((el, i) => {
      const next = String(values[i]).padStart(2, "0");
      if (el.textContent === next) return;
      el.textContent = next;
      el.classList.remove("tick");
      void el.offsetWidth; // restarts the animation
      el.classList.add("tick");
    });

    if (launch <= Date.now()) {
      clearInterval(timer);
      document.querySelector(".lead").textContent = CONFIG.launchedText;
    }
  }

  timer = setInterval(updateCountdown, 1000);
  updateCountdown();

  const form = $("signup");
  const input = $("email");
  const button = $("button");
  const message = $("message");
  const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

  function showError(text) {
    form.classList.remove("invalid");
    void form.offsetWidth;
    form.classList.add("invalid");
    input.setAttribute("aria-invalid", "true");
    message.textContent = text;
    input.focus();
  }

  function clearState() {
    form.classList.remove("invalid");
    input.removeAttribute("aria-invalid");
    message.textContent = "";
    button.textContent = "Notify Me";
    button.classList.remove("done");
    button.disabled = false;
  }

  input.addEventListener("input", clearState);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (button.disabled) return;

    const email = input.value.trim();
    if (!email) return showError("Enter your email address.");
    if (!EMAIL.test(email)) return showError("Check the format, like you@example.com.");

    clearState();
    button.disabled = true;
    button.textContent = "Sending…";

    // Demo only: replace this timeout with a request to your email service.
    setTimeout(() => {
      // Skip if the visitor has edited the field in the meantime.
      if (input.value.trim() !== email) return;
      input.value = "";
      button.textContent = "You're on the list";
      button.classList.add("done");
      message.textContent = "Thanks! We'll email you when we open.";
    }, 900);
  });

  const scene = document.querySelector(".scene");
  if (window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
    window.addEventListener("pointermove", (e) => {
      scene.style.setProperty("--x", `${(e.clientX / window.innerWidth - 0.5) * 30}px`);
    });
  }

  $("year").textContent = new Date().getFullYear();
})();
