const bookingForm = document.getElementById("booking-form");
const matchSelect = bookingForm.querySelector("#match");
const standSelect = bookingForm.querySelector("#stand");
const quantityInput = bookingForm.querySelector("#quantity");
const summaryEmpty = document.getElementById("summary-empty");
const summaryDetails = document.getElementById("summary-details");
const summaryMatch = document.getElementById("summary-match");
const summaryStand = document.getElementById("summary-stand");
const summaryQuantity = document.getElementById("summary-quantity");
const summaryUnitPrice = document.getElementById("summary-unit-price");
const summaryTotal = document.getElementById("summary-total");
const toast = document.getElementById("toast");
let toastTimeout;

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => {
    toast.hidden = true;
  }, 2500);
}

function updateSummary() {
  const matchOption = matchSelect.selectedOptions[0];
  const standOption = standSelect.selectedOptions[0];
  const quantity = Number(quantityInput.value);
  const quantityIsValid =
    Number.isInteger(quantity) &&
    quantity >= Number(quantityInput.min) &&
    quantity <= Number(quantityInput.max);

  if (!matchSelect.value || !standSelect.value || !quantityIsValid) {
    summaryEmpty.hidden = false;
    summaryDetails.hidden = true;
    summaryTotal.textContent = "—";
    return;
  }

  const unitPrice = Number(matchOption.dataset.price) + Number(standOption.dataset.price);
  const total = unitPrice * quantity;

  summaryMatch.textContent = matchOption.textContent.split(" — ")[0];
  summaryStand.textContent = standOption.textContent.split(" — ")[0];
  summaryQuantity.textContent = String(quantity);
  summaryUnitPrice.textContent = currency.format(unitPrice);
  summaryTotal.textContent = currency.format(total);
  summaryEmpty.hidden = true;
  summaryDetails.hidden = false;

  showToast("Booking summary updated.");
}

bookingForm.addEventListener("change", updateSummary);
quantityInput.addEventListener("input", updateSummary);
bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
});
