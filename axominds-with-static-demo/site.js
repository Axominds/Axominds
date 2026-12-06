// Set the public inquiry email to enable email drafts.
const company = {
  name: "Axominds",
  inquiryEmail: "",
};

document.title = `${document.title} | ${company.name}`;
document.querySelectorAll("[data-company]").forEach((element) => {
  element.textContent = company.name;
});
document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealTargets = document.querySelectorAll(
    "main .head, main .card, main .step, main .panel, main .notice, main .tablewrap, main .cta",
  );
  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("motion-reveal");
      observer.unobserve(entry.target);
    }
  });
  revealTargets.forEach((element) => revealObserver.observe(element));
}

const form = document.querySelector("#inquiry-form");
if (form) {
  const emailButton = document.querySelector("#email-inquiry");
  const downloadButton = document.querySelector("#download-brief");
  const help = document.querySelector("#inquiry-help");
  const status = document.querySelector("#inquiry-status");
  const recipient = company.inquiryEmail.trim();

  if (recipient) {
    emailButton.hidden = false;
    help.textContent = `This form opens a draft addressed to ${recipient} in your email app. Send it from there or download a copy of your brief.`;
  }

  function createBrief() {
    const fields = new FormData(form);
    const entries = [
      ["Name", "name"],
      ["Email", "email"],
      ["Company", "organization"],
      ["Service", "service"],
      ["Project details", "message"],
    ];
    return entries
      .map(([label, name]) => [label, fields.get(name).trim()])
      .filter(([, value]) => value)
      .map(([label, value]) => label === "Project details" ? `${label}:\n${value}` : `${label}: ${value}`)
      .join("\n\n");
  }

  function validateBrief() {
    for (const name of ["name", "message"]) {
      const field = form.elements.namedItem(name);
      field.setCustomValidity(field.value.trim() ? "" : "Please enter a value.");
    }
    return form.reportValidity();
  }

  form.addEventListener("input", (event) => {
    event.target.setCustomValidity("");
    status.textContent = "";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!recipient || !validateBrief()) return;

    const subject = encodeURIComponent("Project inquiry");
    const body = encodeURIComponent(createBrief().replace(/\r?\n/g, "\r\n"));
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    status.textContent = "Send the draft from your email app to complete your inquiry.";
  });

  downloadButton.addEventListener("click", () => {
    if (!validateBrief()) return;

    const file = new Blob([`Project inquiry\n\n${createBrief()}\n`], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "project-brief.txt";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = "Your project brief is ready to share.";
  });
  const selectedPackage = new URLSearchParams(window.location.search).get("package");
  const serviceSelect = form.elements.namedItem("service");
  const selectedOption = Array.from(serviceSelect.options).find(
    (option) => option.dataset.package === selectedPackage,
  );
  if (selectedOption) serviceSelect.value = selectedOption.value;

  form.hidden = false;
}
