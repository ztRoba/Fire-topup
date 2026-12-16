const selectionPanel = document.querySelector("#selectionPanel");
const selectionTitle = document.querySelector("#selectionTitle");
const toast = document.querySelector("#toast");
const clearSelection = document.querySelector("#clearSelection");
let selectedPackage = "";

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function makeStagePanel(id, eyebrowText, headingText, bodyText, buttonText) {
  const panel = document.createElement("section");
  panel.className = "selection-panel demo-stage";
  panel.id = id;
  panel.hidden = true;

  const copy = document.createElement("div");
  const eyebrow = document.createElement("span");
  eyebrow.className = "eyebrow";
  eyebrow.textContent = eyebrowText;
  const heading = document.createElement("h3");
  heading.textContent = headingText;
  const body = document.createElement("p");
  body.textContent = bodyText;
  copy.append(eyebrow, heading, body);

  const action = document.createElement("button");
  action.className = "secondary-button";
  action.type = "button";
  action.textContent = buttonText;
  panel.append(copy, action);
  return { panel, heading, body, action };
}

const continueButton = document.createElement("button");
continueButton.className = "select-package demo-next";
continueButton.type = "button";
continueButton.textContent = "Continue to demo review →";
selectionPanel.querySelector("div").append(continueButton);

const review = makeStagePanel(
  "reviewPanel",
  "STEP 2 · REVIEW",
  "Demo order review",
  "This is a visual walkthrough only. No player ID, account information, contact details, or payment details are requested.",
  "Show demo confirmation"
);
selectionPanel.after(review.panel);

const confirmation = makeStagePanel(
  "confirmationPanel",
  "STEP 3 · COMPLETE",
  "Demo walkthrough complete",
  "Nothing was submitted. No order was created, no payment was taken, and no game account was changed.",
  "Start again"
);
review.panel.after(confirmation.panel);

function resetFlow() {
  selectionPanel.hidden = true;
  review.panel.hidden = true;
  confirmation.panel.hidden = true;
  selectedPackage = "";
}

document.querySelectorAll(".select-package").forEach((button) => {
  button.addEventListener("click", () => {
    selectedPackage = button.dataset.package;
    selectionTitle.textContent = selectedPackage + " sample package";
    selectionPanel.hidden = false;
    review.panel.hidden = true;
    confirmation.panel.hidden = true;
    selectionPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});

continueButton.addEventListener("click", () => {
  if (!selectedPackage) return;
  review.heading.textContent = selectedPackage + " sample package";
  review.body.textContent = "Illustrative package only · Sample quantity · No price · No player details collected. This review does not create an order.";
  review.panel.hidden = false;
  confirmation.panel.hidden = true;
  review.panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

review.action.addEventListener("click", () => {
  confirmation.heading.textContent = "Demo walkthrough complete";
  confirmation.body.textContent = "You previewed the " + selectedPackage + " sample package. Nothing was submitted: no order, payment, account change, or fulfillment took place.";
  confirmation.panel.hidden = false;
  confirmation.panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

confirmation.action.addEventListener("click", () => {
  resetFlow();
  showToast("Demo walkthrough reset. No order was created.");
});

clearSelection.addEventListener("click", () => {
  resetFlow();
  showToast("Demo selection cleared.");
});

document.querySelector("#demoNotice").addEventListener("click", () => {
  showToast("Fire Top-up preview: no real orders or payments.");
});
