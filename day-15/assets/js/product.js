let products = [
    {
        Id: 1,
        name: "Sanex – RFX2 Brushed Titanium",
        imageURL: "./assets/img/chair1.png",
        partsName: "Body Parts",
        review: 4.5,
        price: 32
    },
    {
        Id: 2,
        name: "M249 GAMMA Silver",
        imageURL: "./assets/img/chair2.png",
        partsName: "Electronic",
        review: 5,
        price: 30
    },
    {
        Id: 3,
        name: "Mirror Cut Face Wheels",
        imageURL: "./assets/img/chair3.png",
        partsName: "Electronic",
        review: 3,
        price: 20
    },
    {
        Id: 4,
        name: "M195 METHOS Black",
        imageURL: "./assets/img/chair4.png",
        partsName: "Body Parts",
        review: 5,
        price: 100
    },
    {
        Id: 5,
        name: "HF-2 Gloss Black",
        imageURL: "./assets/img/chair5.png",
        partsName: "Lighting",
        review: 4.5,
        price: 18
    },
    {
        Id: 6,
        name: "Chrome Arm Chair",
        imageURL: "./assets/img/chair6.png",
        partsName: "Body Parts",
        review: 4,
        price: 19
    },
    {
        Id: 7,
        name: "Leather Steering Wheel",
        imageURL: "./assets/img/chair7.png",
        partsName: "Repair Parts",
        review: 4,
        price: 5
    },
    {
        Id: 8,
        name: "Premium Leather Chair",
        imageURL: "./assets/img/chair8.png",
        partsName: "Body Parts",
        review: 3,
        price: 15
    },
    
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productsRow = document.getElementById("productRow");
const cartCount = document.getElementById("cart-count");

function renderProducts(list) {
    productsRow.innerHTML = "";

    list.forEach(p => {
        productsRow.innerHTML += `
        <div class="col-xl-3 col-lg-4 col-md-6 col-12">
            <div class="box-chair text-center p-3">
                <img src="${p.imageURL}" class="img-fluid w-50" alt="">
                <h5 class="mt-3">${p.name}</h5>
                <h6>$${p.price}</h6>

                <button class="add-cart-btn" onclick="addToCart(${p.Id})">
                    Add to Cart
                </button>
            </div>
        </div>
        `;
    });
}

function addToCart(productId) {
    const product = products.find(item => item.Id === productId);
    const index = cart.findIndex(item => item.Id === productId);

    if (index === -1) {
        cart.push({ ...product, quantity: 1 });
    } else {
        cart[index].quantity += 1;
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    cartCount.innerText = cart.length;
}

document.addEventListener("DOMContentLoaded", () => {
    renderProducts(products);
    cartCount.innerText = cart.length;
});
