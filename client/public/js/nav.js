// Marks the nav button for the current page as "active" (green),
// the same idea as init_linked() in my old store's links.js.

function markActiveLink() {
  const path = window.location.pathname; // e.g. "/products"
  const section = path.startsWith("/solopage") ? "/products" : path; // a single product counts as Products

  document.querySelectorAll("#buttons .nav-button").forEach((link) => {
    if (link.getAttribute("href") === section) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("DOMContentLoaded", markActiveLink);
