
// 1. FOOD DATA

const foods = [
    {
        id: 1,
        name: "Margherita Pizza",
        category: "Pizza",
        price: 249,
        image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600"
    },
    {
        id: 2,
        name: "Veggie Supreme",
        category: "Pizza",
        price: 299,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
    },
    {
        id: 3,
        name: "Classic Burger",
        category: "Burger",
        price: 179,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
    },
    {
        id: 4,
        name: "Cheese Burger",
        category: "Burger",
        price: 219,
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600"
    },
    {
        id: 5,
        name: "Cold Coffee",
        category: "Drinks",
        price: 129,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
    },
    {
        id: 6,
        name: "Fresh Lemonade",
        category: "Drinks",
        price: 89,
        image: "https://images.unsplash.com/photo-1513558161293-cdadf3ba8f4?w=600"
    },
    {
        id: 7,
        name: "Chocolate Cake",
        category: "Dessert",
        price: 149,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"
    },
    {
        id: 8,
        name: "Pancakes",
        category: "Dessert",
        price: 159,
        image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=600"
    }
];


// 2. GET CART FROM LOCAL STORAGE

let cart = JSON.parse(localStorage.getItem("foodieCart")) || [];


// 3. GET HTML ELEMENTS

const cartProducts = document.getElementById("cartProducts");

const totalItems = document.getElementById("totalItems");

const subtotal = document.getElementById("subtotal");

const grandTotal = document.getElementById("grandTotal");


// 4. DISPLAY CART PRODUCTS

function displayCart() {

    let total = 0;

    let quantityTotal = 0;


    if (cart.length === 0) {

        cartProducts.innerHTML = `
            <div class="empty-cart-page">
                <h3>Your cart is empty!</h3>

                <p>Add some delicious food to your cart.</p>

                <a href="index.html#menu" class="primary-button">
                    Explore Menu
                </a>
            </div>
        `;

        totalItems.textContent = 0;

        subtotal.textContent = "₹0";

        grandTotal.textContent = "₹0";

        return;

    }


    cartProducts.innerHTML = cart.map(item => {

        const food = foods.find(product => product.id === item.id);

        if (!food) return "";

        const itemTotal = food.price * item.quantity;

        total += itemTotal;

        quantityTotal += item.quantity;


        return `

            <div class="cart-product">

                <img src="${food.image}" alt="${food.name}">

                <div class="cart-product-details">

                    <h3>${food.name}</h3>

                    <p>${food.category}</p>

                    <strong>₹${food.price}</strong>

                    <div class="cart-quantity">

                        <button onclick="changeQuantity(${food.id}, -1)">
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity(${food.id}, 1)">
                            +
                        </button>

                    </div>

                </div>

                <div class="cart-product-right">

                    <strong>₹${itemTotal}</strong>

                    <button class="remove-button"
                        onclick="removeProduct(${food.id})">
                        Remove
                    </button>

                </div>

            </div>

        `;

    }).join("");


    // UPDATE ORDER SUMMARY

    totalItems.textContent = quantityTotal;

    subtotal.textContent = `₹${total}`;

    grandTotal.textContent = `₹${total}`;

}


// 5. CHANGE QUANTITY

function changeQuantity(foodId, change) {

    const item = cart.find(product => product.id === foodId);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        cart = cart.filter(product => product.id !== foodId);

    }

    saveCart();

}


// 6. REMOVE PRODUCT

function removeProduct(foodId) {

    cart = cart.filter(item => item.id !== foodId);

    saveCart();

}


// 7. SAVE CART

function saveCart() {

    localStorage.setItem("foodieCart", JSON.stringify(cart));

    displayCart();

}


// 8. CHECKOUT BUTTON

document.getElementById("checkoutButton").addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    alert("Your checkout page will be connected here.");

});


// 9. INITIAL DISPLAY

displayCart();
