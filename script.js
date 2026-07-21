// Set footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Paid-consult CTA -> Stripe Payment Link.
// Replace the data-stripe-link value in index.html with your real Stripe
// Payment Link (https://buy.stripe.com/...). Stripe hosts the checkout and
// handles all card data; this site never touches payment details.
(function () {
  var cta = document.getElementById("pay-cta");
  if (!cta) return;

  cta.addEventListener("click", function (e) {
    var link = cta.getAttribute("data-stripe-link");
    if (!link || link === "REPLACE_WITH_STRIPE_PAYMENT_LINK") {
      e.preventDefault();
      alert(
        "Payment link not configured yet.\n\n" +
          "Create a Stripe Payment Link (Stripe Dashboard \u2192 Payment Links) " +
          "and paste the URL into the data-stripe-link attribute on the " +
          "\u201cBook & pay securely\u201d button in index.html."
      );
      return;
    }
    // Real link present: open Stripe-hosted checkout.
    window.location.href = link;
  });
})();
