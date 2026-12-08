// Anish Tripuramallu portfolio - shared scripts (IS 202 Lab 4)
document.addEventListener("DOMContentLoaded", () => {
  // Current year in footer
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  // Typed terminal effect on the home page (skipped if the user prefers reduced motion)
  const typed = document.querySelector("[data-typed]");
  if (typed) {
    const full = typed.getAttribute("data-typed");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      typed.textContent = full;
    } else {
      typed.textContent = "";
      let i = 0;
      const tick = () => {
        typed.textContent = full.slice(0, i);
        i += 1;
        if (i <= full.length) setTimeout(tick, 70);
      };
      setTimeout(tick, 400);
    }
  }

  // Project filter buttons
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projects = document.querySelectorAll(".project-item");
  const count = document.getElementById("project-count");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      let shown = 0;
      projects.forEach((p) => {
        const match = filter === "all" || p.dataset.category.split(" ").includes(filter);
        p.classList.toggle("is-hidden", !match);
        if (match) shown += 1;
      });
      if (count) count.textContent = `Showing ${shown} of ${projects.length} projects`;
    });
  });

  // Contact form: validate, then open a pre-filled email draft
  const form = document.getElementById("contact-form");
  if (form) {
    const status = document.getElementById("form-status");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;
      form.querySelectorAll("[required]").forEach((field) => {
        const valid = field.checkValidity() && field.value.trim() !== "";
        field.classList.toggle("is-invalid", !valid);
        field.setAttribute("aria-invalid", String(!valid));
        if (!valid) ok = false;
      });
      if (!ok) {
        status.textContent = "> error: fill in the highlighted fields.";
        status.className = "form-status mt-3 text-amber";
        form.querySelector(".is-invalid").focus();
        return;
      }
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value.trim() || "Hello from your portfolio";
      const message = form.message.value.trim();
      const body = `${message}\n\nFrom: ${name} (${email})`;
      window.location.href =
        `mailto:anishtrip01@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      status.textContent = "> ok: opening your email app with the message ready to send.";
      status.className = "form-status mt-3 text-green";
      form.reset();
    });
    form.querySelectorAll(".form-control").forEach((field) => {
      field.addEventListener("input", () => {
        field.classList.remove("is-invalid");
        field.removeAttribute("aria-invalid");
      });
    });
  }
});
