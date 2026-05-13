let cartData = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cartItems");
const subTotalEl = document.getElementById("subTotal");
const deliveryEl = document.getElementById("delivery");
const finalTotalEl = document.getElementById("finalTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

function renderCart() {
    cartItems.innerHTML = "";
    let subTotal = 0;

    if (cartData.length === 0) {
        cartItems.innerHTML = `
            <tr>
                <td colspan="5" style="padding:40px;text-align:center;color:#777;">
                    🛒 Your cart is empty
                </td>
            </tr>
        `;

        subTotalEl.innerText = "0.00";
        deliveryEl.innerText = "0.00";
        finalTotalEl.innerText = "0.00";
        return;
    }

    cartData.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        subTotal += itemTotal;

        cartItems.innerHTML += `
            <tr>
                <td>
                    <img src="${item.imageURL}">
                    <br>${item.name}
                </td>
                <td>$${item.price.toFixed(2)}</td>
                <td>
                    <input 
                        type="number" 
                        min="1" 
                        value="${item.quantity}"
                        class="qty-input"
                        onchange="updateQty(${index}, this.value)">
                </td>
                <td>$${itemTotal.toFixed(2)}</td>
                <td>
                    <button class="remove-btn" onclick="removeItem(${index})">🗑</button>
                </td>
            </tr>
        `;
    });

    subTotalEl.innerText = subTotal.toFixed(2);
    deliveryEl.innerText = "0.00";
    finalTotalEl.innerText = subTotal.toFixed(2);

    localStorage.setItem("cart", JSON.stringify(cartData));
}

function updateQty(index, qty) {
    cartData[index].quantity = parseInt(qty);
    if (cartData[index].quantity < 1) cartData[index].quantity = 1;
    renderCart();
}

function removeItem(index) {
    const removedItemName = cartData[index].name;

    cartData.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cartData));
    renderCart();

    Swal.fire({
        icon: "success",
        title: "Item Removed",
        text: `${removedItemName} removed successfully`,
        timer: 1800,
        showConfirmButton: false
    });
}

checkoutBtn.addEventListener("click", () => {
    if (cartData.length === 0) {
        Swal.fire({
            icon: "info",
            title: "Cart is empty",
            text: "Please add some products before checkout",
            confirmButtonColor: "#c88a3d"
        });
        return;
    }

    Swal.fire({
        icon: "success",
        title: "Order Placed!",
        text: "Thank you for your purchase",
        confirmButtonColor: "#c88a3d"
    });

    cartData = [];
    localStorage.removeItem("cart");
    renderCart();
});

renderCart();
