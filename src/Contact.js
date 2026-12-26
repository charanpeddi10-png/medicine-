import React from "react";

function Contact() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-2">📞 Contact Us</h2>
      <p>Medicycle is a student prototype. It does not collect or deliver medicines yet.</p>
      <ul className="mt-4 space-y-2">
        <li>
          <strong>Questions or ideas:</strong>{" "}
          <a
            href="https://github.com/charanpeddi10-png/medicine-sharing/issues"
            className="text-blue-700 underline hover:text-blue-500"
          >
            Open an issue on GitHub
          </a>
        </li>
        <li><strong>Location:</strong> Chennai, Tamil Nadu, India</li>
      </ul>
    </div>
  );
}

export default Contact;
