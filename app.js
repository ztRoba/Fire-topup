const selectionPanel = document.querySelector("#selectionPanel");
const selectionTitle = document.querySelector("#selectionTitle");
const toast = document.querySelector("#toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

document.querySelectorAll(".select-package").forEach((button) => {
  button.addEventListener("click", () => {
    const packageName = button.dataset.package;
    selectionTitle.textContent = packageName + " sample package";
    selectionPanel.hidden = false;
    selectionPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});

document.querySelector("#clearSelection").addEventListener("click", () => {
  selectionPanel.hidden = true;
  showToast("Demo selection cleared.");
});

document.querySelector("#demoNotice").addEventListener("click", () => {
  showToast("Preview mode: no real orders or payments.");
});