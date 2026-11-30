// Cart page: Update and Remove without reloading the page.
// Each form is sent in the background (fetch). The server answers with the
// cart as JSON (quantities, subtotals, grand total, item count), and this
// script updates the page from it, so the page doesn't jump to the top.
// If anything goes wrong, the form is sent the normal way instead.
(function () {
  function money(n) {
    return "$" + Number(n).toFixed(2);
  }

  // Make the page match the cart the server sent back.
  function showCart(data) {
    if (data.items.length === 0) {
      // Last item removed: reload to show the "Your cart is empty" message.
      window.location.reload();
      return;
    }

    var byCode = {};
    for (var i = 0; i < data.items.length; i++) byCode[data.items[i].code] = data.items[i];

    var rows = document.querySelectorAll(".cart-table tr[data-code]");
    for (var j = 0; j < rows.length; j++) {
      var row = rows[j];
      var item = byCode[row.getAttribute("data-code")];
      if (!item) {
        row.remove(); // removed (or quantity set to 0)
        continue;
      }
      row.querySelector("input[name=quantity]").value = item.quantity;
      row.querySelector(".cart-subtotal").textContent = money(item.subtotal);
    }

    document.querySelector(".cart-total").textContent = money(data.total);
    var badges = document.querySelectorAll(".cart-count");
    for (var k = 0; k < badges.length; k++) badges[k].textContent = data.cartCount;
  }

  // Briefly show a message on the button, e.g. "✓ Updated".
  function flash(button, text) {
    var original = button.textContent;
    button.textContent = text;
    setTimeout(function () {
      button.textContent = original;
    }, 1200);
  }

  function sendInBackground(form, doneText) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var button = form.querySelector("button");
      if (button.disabled) return; // already sending: ignore extra clicks
      button.disabled = true;

      fetch(form.action, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/x-www-form-urlencoded",
        },
        credentials: "same-origin",
        body: new URLSearchParams(new FormData(form)).toString(),
      })
        .then(function (response) {
          // 400 = quantity wasn't a whole number 0-99: the server sends the
          // cart back unchanged, so the box goes back to the saved quantity.
          if (!response.ok && response.status !== 400) throw new Error("status " + response.status);
          return response.json(); // a redirect to /login is HTML, so this fails too
        })
        .then(function (data) {
          showCart(data);
          button.disabled = false;
          if (data.ok && doneText) flash(button, doneText);
        })
        .catch(function () {
          form.submit(); // fall back to the normal form
        });
    });
  }

  var updateForms = document.querySelectorAll(".cart-quantity-form");
  for (var i = 0; i < updateForms.length; i++) sendInBackground(updateForms[i], "✓ Updated");

  var removeForms = document.querySelectorAll(".cart-remove-form");
  for (var j = 0; j < removeForms.length; j++) sendInBackground(removeForms[j], null);
})();
