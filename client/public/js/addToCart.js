// Add to Cart without reloading the page.
// Each Add to Cart form is sent in the background (fetch) instead of loading
// a new page, so the page stays where it is instead of jumping to the top.
// Then the cart count in the nav (and the "Your cart" box) is updated, and the
// button shows "✓ Added" for a moment.
// If anything goes wrong (for example the login ran out), the form is sent
// the normal way instead, so adding to the cart always works.
(function () {
  var forms = document.querySelectorAll("form.add-to-cart");

  function setCartCount(count) {
    var spots = document.querySelectorAll(".cart-count, .cart-count-text");
    for (var i = 0; i < spots.length; i++) {
      spots[i].textContent = count;
    }
  }

  for (var i = 0; i < forms.length; i++) {
    forms[i].addEventListener("submit", function (event) {
      event.preventDefault();
      var form = this;
      var button = form.querySelector("button");
      if (button.disabled) return; // already adding: ignore extra clicks
      button.disabled = true;

      fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        credentials: "same-origin",
      })
        .then(function (response) {
          if (!response.ok) throw new Error("status " + response.status);
          return response.json(); // a redirect to /login is HTML, so this fails too
        })
        .then(function (data) {
          setCartCount(data.cartCount);
          button.textContent = "✓ Added";
          button.classList.add("added");
          setTimeout(function () {
            button.textContent = "Add to Cart";
            button.classList.remove("added");
            button.disabled = false;
          }, 1200);
        })
        .catch(function () {
          form.submit(); // fall back to the normal form
        });
    });
  }
})();
