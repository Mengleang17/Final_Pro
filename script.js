document.addEventListener("DOMContentLoaded", () => {

    // Load cart from localStorage
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let cartCountEl = document.getElementById("cart-count");

    // Show initial cart count on page load
    cartCountEl.innerText = cart.length;

    // Handle "Add to Cart" buttons
    document.querySelectorAll(".cart-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();

            const name = btn.dataset.name;
            const price = parseFloat(btn.dataset.price);

            if (!name || isNaN(price)) {
                alert("Product data missing!");
                return;
            }

            // Add item to cart array
            cart.push({ name, price });

            // Save cart to localStorage
            localStorage.setItem("cart", JSON.stringify(cart));

            // Update cart icon count
            cartCountEl.innerText = cart.length;

            // Optional: show total price in localStorage
            let total = cart.reduce((sum, item) => sum + item.price, 0);
            localStorage.setItem("cartTotal", total.toFixed(2));

            // Optional alert
            alert(`Added to cart!\nItems: ${cart.length}\nTotal: $${total.toFixed(2)}`);
        });
    });

});
