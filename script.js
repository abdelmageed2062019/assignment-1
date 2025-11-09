const allPagesCheckbox = document.querySelector("#all-pages");
const pageCheckboxes = Array.from(
  document.querySelectorAll('input[data-page]')
);
const doneButton = document.querySelector(".done");

function syncAllCheckboxState() {
  if (!allPagesCheckbox) return;
  const allChecked = pageCheckboxes.every((checkbox) => checkbox.checked);
  allPagesCheckbox.checked = allChecked;
  allPagesCheckbox.indeterminate =
    !allChecked && pageCheckboxes.some((checkbox) => checkbox.checked);
}

allPagesCheckbox?.addEventListener("change", () => {
  const { checked } = allPagesCheckbox;
  pageCheckboxes.forEach((checkbox) => {
    checkbox.checked = checked;
  });
  syncAllCheckboxState();
});

pageCheckboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    syncAllCheckboxState();
  });
});

doneButton?.addEventListener("click", () => {
  doneButton.textContent = "Done!";
  doneButton.disabled = true;
  doneButton.disabled = true;
});

syncAllCheckboxState();

