// === Pomocné funkce pro práci s košíkem ===
function addToCart(pizzaName, price) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({ name: pizzaName, price: price });
    localStorage.setItem('cart', JSON.stringify(cart));
}

// === Klik na Order Now ===
document.querySelectorAll('.order-now').forEach(button => {
    button.addEventListener('click', function (e) {
        e.preventDefault();
        const card = this.closest('.pizza-card');
        const name = card.querySelector('h3').textContent;
        const price = card.querySelector('.price').textContent;
        addToCart(name, price);
        window.location.href = 'checkout.html';
    });
});

// === Klik na košík ===
document.querySelectorAll('.cart-icon').forEach(icon => {
    icon.addEventListener('click', function () {
        const card = this.closest('.pizza-card');
        const name = card.querySelector('h3').textContent;
        const price = card.querySelector('.price').textContent;
        addToCart(name, price);
        window.location.href = 'cart.html';
    });
});


    document.addEventListener("DOMContentLoaded", function () {
    const hamburger = document.getElementById("hamburger");
    const mobileMenu = document.getElementById("mobileMenu");

    // Otevření a zavření menu
    hamburger.addEventListener("click", () => {
      if (mobileMenu.style.display === "block") {
        mobileMenu.style.display = "none";
      } else {
        mobileMenu.style.display = "block";
      }
    });

    // Zavření menu při kliknutí na odkaz
    document.querySelectorAll(".mobile-menu a").forEach(link => {
        link.addEventListener("click", () => {
            mobileMenu.style.display = "none";
        });
    });
  });
