// FORM SETUP: paste the URL from your form service (Formspree, Basin, etc.) between the quotes.
// While it is empty, forms open an email draft addressed to EMAIL instead.
const FORM_ENDPOINT = "";
const EMAIL = "txchampionservices@gmail.com";

const menu = document.querySelector(".menu");
menu.addEventListener("click", () => {
  const open = document.getElementById("nav").classList.toggle("open");
  menu.setAttribute("aria-expanded", open);
});

document.querySelectorAll(".js-form").forEach((form) => {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const status = form.querySelector(".status");
    const data = new FormData(form);
    if (data.get("Website")) return; // spam trap
    data.delete("Website");
    const kind = form.dataset.kind;
    if (!FORM_ENDPOINT) {
      const keys = [...new Set(data.keys())];
      const body = keys.map((k) => k + ": " + data.getAll(k).join(", ")).join("\n");
      location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(kind) + "&body=" + encodeURIComponent(body);
      status.textContent = "Your email app should open with the message ready to send.";
      return;
    }
    data.append("Form", kind);
    status.textContent = "Sending...";
    try {
      const r = await fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!r.ok) throw new Error(r.status);
      form.reset();
      status.textContent = "Thanks, we got it.";
    } catch {
      status.textContent = "That didn't go through. Please call 817-735-4800.";
    }
  });
});
