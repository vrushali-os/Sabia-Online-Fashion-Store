const bar = document.getElementById("bar");
const nav = document.getElementById("navbar");
const close = document.getElementById("close");

if (bar) {
  bar.addEventListener("click", () => {
    nav.classList.add("active");
  });
}
if (close) {
  close.addEventListener("click", () => {
    nav.classList.remove("active");
  });
}
// Single Product Image Gallery

const mainImg = document.getElementById("main-img");

const smallImgs = document.getElementsByClassName("small-img");

if (mainImg && smallImgs.length > 0) {

    for (let i = 0; i < smallImgs.length; i++) {

        smallImgs[i].onclick = function () {

            mainImg.src = smallImgs[i].src;

        };

    }

}
// SABIA SHOPPING CART

function getCart() {
    return JSON.parse(localStorage.getItem("sabiaCart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("sabiaCart", JSON.stringify(cart));
}

// Add products from Shop page
document.querySelectorAll(".add-cart").forEach(button => {

    button.addEventListener("click", function(event) {

        event.stopPropagation();

        const product = {
            id: this.dataset.id,
            name: this.dataset.name,
            price: Number(this.dataset.price),
            image: this.dataset.image,
            quantity: 1
        };

        const cart = getCart();

        const existing = cart.find(item => item.id === product.id);

        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push(product);
        }

        saveCart(cart);

        alert(product.name + " added to cart!");
    });

});

// Add product from Product Details page
const addButton = document.getElementById("add-to-cart");

if (addButton) {

    addButton.addEventListener("click", function() {

        const size = document.getElementById("product-size").value;
        const quantity = Number(document.getElementById("product-quantity").value);

        if (size === "Select Size") {
            alert("Please select a size.");
            return;
        }

        if (!Number.isInteger(quantity) || quantity < 1) {
            alert("Please enter a valid quantity.");
            return;
        }

        const product = {
            id: this.dataset.id,
            name: this.dataset.name,
            price: Number(this.dataset.price),
            image: this.dataset.image,
            size: size,
            quantity: quantity
        };

        const cart = getCart();
        const existing = cart.find(item =>
            item.id === product.id && item.size === product.size
        );

        if (existing) {
            existing.quantity += quantity;
        } else {
            cart.push(product);
        }

        saveCart(cart);

        alert(product.name + " added to cart!");
    });
}
// DISPLAY CART ITEMS

const cartItemsContainer = document.getElementById("cart-items");

function displayCart() {
    if (!cartItemsContainer) return;

    const cart = getCart();

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <tr>
                <td colspan="6">Your cart is empty.</td>
            </tr>
        `;
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <tr>
                <td>
                    <button class="remove-item" data-id="${item.id}">
                        <i class="fas fa-times-circle"></i>
                    </button>
                </td>
                <td>
                    <img src="${item.image}" width="70">
                </td>
                <td>${item.name}</td>
                <td>₹${item.price.toLocaleString("en-IN")}</td>
                <td>
                    <input
                        type="number"
                        class="cart-quantity"
                        data-id="${item.id}"
                        data-size="${item.size || ""}"
                        value="${item.quantity}"
                        min="1"
                    >
                </td>
                <td>₹${(item.price * item.quantity).toLocaleString("en-IN")}</td>
            </tr>
        `).join("");
    }

    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("cart-subtotal").textContent =
        "₹" + subtotal.toLocaleString("en-IN");

    document.getElementById("cart-total").textContent =
        "₹" + subtotal.toLocaleString("en-IN");
}


// REMOVE PRODUCT

if (cartItemsContainer) {
    cartItemsContainer.addEventListener("click", function(event) {
        const removeButton = event.target.closest(".remove-item");

        if (removeButton) {
            const id = removeButton.dataset.id;

            let cart = getCart();
            cart = cart.filter(item => item.id !== id);

            saveCart(cart);
            displayCart();
        }
    });

    // UPDATE QUANTITY

    cartItemsContainer.addEventListener("change", function(event) {
        if (event.target.classList.contains("cart-quantity")) {
            const id = event.target.dataset.id;
            const size = event.target.dataset.size;
            const quantity = Math.max(1, Number(event.target.value) || 1);

            let cart = getCart();

            const item = cart.find(
                item => item.id === id && (item.size || "") === size
            );

            if (item) {
                item.quantity = quantity;
                saveCart(cart);
                displayCart();
            }
        }
    });

    displayCart();
}