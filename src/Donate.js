import React, { useState } from "react";
import { validateDonation } from "./validateDonation";
import "./Donate.css";

function Donate() {
  const [medicine, setMedicine] = useState("");
  const [expiry, setExpiry] = useState("");
  const [quantity, setQuantity] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateDonation({ medicine, expiry, quantity, image });
    const firstInvalidField = Object.keys(newErrors)[0];

    setErrors(newErrors);
    setSubmitted(!firstInvalidField);

    // Each input id matches its error name, so we can move to the first problem.
    if (firstInvalidField) {
      document.getElementById(firstInvalidField).focus();
    }
  };

  const handleImageChange = (e) => {
    // The list is empty when the user opens the file picker and cancels.
    const file = e.target.files[0] || null;
    setImage(file);
    setPreview(file ? URL.createObjectURL(file) : null);
  };

  // Tells screen readers that a field is invalid and where its message is.
  const errorProps = (field) => ({
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  });

  const showError = (field) =>
    errors[field] && (
      <p id={`${field}-error`} className="field-error">
        {errors[field]}
      </p>
    );

  return (
    <div className="donate-form">
      <h2>🩺 Donate Medicine</h2>
      {/* noValidate turns off the browser popups so our own messages show instead.
          Editing any field hides the old success message. */}
      <form onSubmit={handleSubmit} onChange={() => setSubmitted(false)} noValidate>
        <label htmlFor="medicine">Medicine Name</label>
        <input
          id="medicine"
          type="text"
          value={medicine}
          onChange={(e) => setMedicine(e.target.value)}
          required
          {...errorProps("medicine")}
        />
        {showError("medicine")}

        <label htmlFor="expiry">Expiry Date</label>
        <input
          id="expiry"
          type="date"
          value={expiry}
          onChange={(e) => setExpiry(e.target.value)}
          required
          {...errorProps("expiry")}
        />
        {showError("expiry")}

        <label htmlFor="quantity">Quantity</label>
        <input
          id="quantity"
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
          {...errorProps("quantity")}
        />
        {showError("quantity")}

        <label htmlFor="image">Upload Medicine Photo</label>
        <input
          id="image"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          required
          {...errorProps("image")}
        />
        {showError("image")}

        {preview && (
          <div className="preview">
            <p>📸 Preview:</p>
            <img src={preview} alt="Selected medicine" />
          </div>
        )}

        <button type="submit">Submit</button>
      </form>

      {/* This box is always on the page so screen readers announce new text in it. */}
      <div role="status">
        {submitted && (
          <p className="success-message">
            ✅ Your details look valid. This is a prototype, so nothing was
            actually sent or saved.
          </p>
        )}
      </div>
    </div>
  );
}

export default Donate;
