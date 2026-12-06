const form = document.querySelector("#demo-inquiry");
const status = document.querySelector("#form-status");
const preview = document.querySelector("#inquiry-preview");
const summary = document.querySelector("#inquiry-summary");

form.addEventListener("input", (event) => {
  event.target.setCustomValidity("");
  preview.hidden = true;
  status.textContent = "";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  for (const name of ["name", "message"]) {
    const field = form.elements.namedItem(name);
    field.setCustomValidity(field.value.trim() ? "" : "Please enter a value.");
  }
  if (!form.reportValidity()) return;

  const fields = new FormData(form);
  const name = fields.get("name").trim();
  const email = fields.get("email").trim();
  const project = fields.get("project");
  const message = fields.get("message").trim();
  summary.textContent = [name, email, project, message].join("\n");
  preview.hidden = false;
  status.textContent = "Your sample inquiry is ready to preview below.";
});

form.hidden = false;
