// Checks the donate form and returns an object of error messages.
// An empty object means the donation is valid.
// "today" can be passed in so the tests do not depend on the real date.
export function validateDonation(donation, today = new Date()) {
  const errors = {};

  if (!donation.medicine.trim()) {
    errors.medicine = "Enter the medicine name.";
  }

  if (!donation.expiry) {
    errors.expiry = "Enter the expiry date.";
  } else {
    // The date input gives "YYYY-MM-DD". new Date("YYYY-MM-DD") would read that
    // as UTC, so build both dates from parts to compare days in local time.
    const [year, month, day] = donation.expiry.split("-").map(Number);
    const expiryDay = new Date(year, month - 1, day);
    const todayStart = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    );

    if (expiryDay <= todayStart) {
      errors.expiry = "The expiry date must be after today.";
    }
  }

  // The number input gives a string, and an empty string when nothing is typed.
  const quantity = Number(donation.quantity);
  if (donation.quantity === "") {
    errors.quantity = "Enter the quantity.";
  } else if (!Number.isInteger(quantity) || quantity < 1) {
    errors.quantity = "The quantity must be a whole number of at least 1.";
  }

  if (!donation.image) {
    errors.image = "Add a photo of the medicine.";
  }

  return errors;
}
