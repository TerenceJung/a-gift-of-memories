// A Gift of Memories — the only script: the phone menu and the contact form.
{
  // Phone menu
  const nav = document.querySelector(".nav");
  const menuButton = document.querySelector(".menu-btn");
  if (nav && menuButton) {
    menuButton.addEventListener("click", () => {
      const open = nav.toggleAttribute("data-open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.textContent = open ? "Close" : "Menu";
    });
  }

  // Placeholder links (href="#") are still TBD: don't jump to the top of the page
  document.addEventListener("click", (event) => {
    const link = event.target instanceof Element && event.target.closest('a[href="#"]');
    if (link) event.preventDefault();
  });

  // Contact form: no server needed. It opens the visitor's email app with the message written out.
  const form = document.querySelector("[data-mail-form]");
  if (form) {
    const status = form.querySelector(".form-status");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const subject = `A Gift of Memories: message from ${name || "a visitor"}`;
      const body = [
        `Name: ${name}`,
        `Email: ${data.get("email") || ""}`,
        `Phone: ${data.get("phone") || "(not given)"}`,
        `I am: ${data.get("role") || ""}`,
        "",
        String(data.get("message") || ""),
      ].join("\n");
      window.location.href = `mailto:${form.dataset.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      if (status) status.hidden = false;
    });
  }
}
