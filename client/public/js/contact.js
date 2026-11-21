// Contact form: collects what was typed, like collectData() in my old
// store's contact.js. It doesn't send anything (the PDF says it doesn't have to).

function collectData() {
  const first_name = document.getElementById("fname").value.trim();
  const last_name = document.getElementById("lname").value.trim();
  const email = document.getElementById("email").value.trim();
  const country = document.getElementById("country").value;
  const comment = document.getElementById("subject").value.trim();

  console.log("First Name: " + first_name);
  console.log("Last Name: " + last_name);
  console.log("Email: " + email);
  console.log("Country: " + country);
  console.log("Comment: " + comment);

  // Show a thank-you message (textContent, so typed text can't add HTML)
  const result = document.getElementById("contact-result");
  result.textContent = "Thanks" + (first_name ? ", " + first_name : "") + "! We got your message.";
  result.hidden = false;
  document.getElementById("contact-form").reset();
}

document.getElementById("contacted").addEventListener("click", collectData);
