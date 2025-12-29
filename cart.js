document.addEventListener("DOMContentLoaded", () => {

    const cartItemsEl = document.getElementById("cart-items");
    const totalPriceEl = document.getElementById("total-price");
    const payBtn = document.getElementById("pay-btn");
    const payMsg = document.getElementById("pay-message");

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    function renderCart() {
        cartItemsEl.innerHTML = "";
        let total = 0;

        if (cart.length === 0) {
            cartItemsEl.innerHTML = `<p class="empty-cart">Your cart is empty.</p>`;
            totalPriceEl.innerText = "0.00";
            payBtn.style.display = "none";
            return;
        }

        payBtn.style.display = "inline-block";

        cart.forEach((item, index) => {
            const div = document.createElement("div");
            div.classList.add("cart-item");

            div.innerHTML = `
                <span>${item.name} - $${item.price}</span>
                <button class="remove-btn" data-index="${index}">Remove</button>
            `;

            cartItemsEl.appendChild(div);
            total += item.price;
        });

        totalPriceEl.innerText = total.toFixed(2);
        localStorage.setItem("cart", JSON.stringify(cart));
    }

    // Remove item
    cartItemsEl.addEventListener("click", (e) => {
        if (e.target.classList.contains("remove-btn")) {
            cart.splice(e.target.dataset.index, 1);
            renderCart();
        }
    });

    renderCart();
});
document.addEventListener("DOMContentLoaded", () => {

    const payBtn = document.getElementById("pay-btn"); // your existing button
    const cartItemsEl = document.getElementById("cart-items");
    const totalPriceEl = document.getElementById("total-price");

    // Create a message element dynamically
    const payMessage = document.createElement("p");
    payMessage.id = "pay-message";
    payMessage.style.fontWeight = "bold";
    payMessage.style.color = "green";
    payMessage.style.textAlign = "center";
    payMessage.style.marginTop = "20px";

    // Add message element after the Pay button
    payBtn.parentNode.insertBefore(payMessage, payBtn.nextSibling);

    payBtn.addEventListener("click", () => {

        // Clear cart
        localStorage.removeItem("cart");

        // Update UI
        cartItemsEl.innerHTML = "";
        totalPriceEl.innerText = "0.00";
        payBtn.style.display = "none";

        // Show success message
        payMessage.innerText = "✅ Payment Successful! Thank you for your purchase.";

        // Optional: remove the message after 5 seconds
        setTimeout(() => {
            payMessage.innerText = "";
        }, 10000);
    });

});
