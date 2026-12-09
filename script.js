
// 1. FOOD DATA

const foods = [
    {
        id: 1,
        name: "Margherita Pizza",
        category: "Pizza",
        price: 249,
        description: "Classic cheese, tomato and basil.",
        image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600"
    },
    {
        id: 2,
        name: "Veggie Supreme",
        category: "Pizza",
        price: 299,
        description: "Loaded with fresh colourful veggies.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
    },
    {
        id: 3,
        name: "Classic Burger",
        category: "Burger",
        price: 179,
        description: "Crispy patty with fresh lettuce.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
    },
    {
        id: 4,
        name: "Cheese Burger",
        category: "Burger",
        price: 219,
        description: "A juicy burger with melted cheese.",
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600"
    },
    {
        id: 5,
        name: "Cold Coffee",
        category: "Drinks",
        price: 129,
        description: "Chilled coffee topped with foam.",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
    },
    {
        id: 6,
        name: "Fresh Lemonade",
        category: "Drinks",
        price: 89,
        description: "Refreshing lemon with a hint of mint.",
        image: "https://images.unsplash.com/photo-1513558161293-cdadf3ba8f4?w=600"
    },
    {
        id: 7,
        name: "Chocolate Cake",
        category: "Dessert",
        price: 149,
        description: "Rich, soft and full of chocolate.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"
    },
    {
        id: 8,
        name: "Pancakes",
        category: "Dessert",
        price: 159,
        description: "Fluffy pancakes with fresh berries.",
        image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=600"
    }
];


// 2. GET CART DATA FROM LOCAL STORAGE

let cart = JSON.parse(localStorage.getItem("foodieCart")) || [];


// 3. GET HTML ELEMENTS

const foodGrid = document.getElementById("foodGrid");

const cartCount = document.getElementById("cartCount");

const cartOverlay = document.getElementById("cartOverlay");

const cartItems = document.getElementById("cartItems");

const cartTotal = document.getElementById("cartTotal");


// 4. DISPLAY FOOD PRODUCTS

function displayFoods(category = "All") {

    const filteredFoods = category === "All"
        ? foods
        : foods.filter(food => food.category === category);

    foodGrid.innerHTML = filteredFoods.map(food => `

        <div class="food-card">

            <img src="${food.image}" alt="${food.name}"
                onerror="this.src='https://placehold.co/600x400?text=Food'">

            <div class="food-info">

                <span class="food-category">
                    ${food.category}
                </span>

                <h3>${food.name}</h3>

                <p class="food-description">
                    ${food.description}
                </p>

                <div class="food-bottom">

                    <span class="price">
                        ₹${food.price}
                    </span>

                    <button class="add-button"
                        onclick="addToCart(${food.id})">
                        Add
                    </button>

                </div>

            </div>

        </div>

    `).join("");

}


// 5. ADD FOOD TO CART

function addToCart(foodId) {

    const existingItem = cart.find(item => item.id === foodId);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            id: foodId,
            quantity: 1
        });

    }

    saveCart();

}


// 6. CHANGE PRODUCT QUANTITY

function changeQuantity(foodId, change) {

    const item = cart.find(item => item.id === foodId);

    if (!item) return;

    item.quantity += change;

    cart = cart.filter(item => item.quantity > 0);

    saveCart();

}


// 7. SAVE CART IN LOCAL STORAGE

function saveCart() {

    localStorage.setItem("foodieCart", JSON.stringify(cart));

    displayCart();

}


// 8. DISPLAY CART PRODUCTS

function displayCart() {

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    cartCount.textContent = totalQuantity;


    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your cart is empty. Add something tasty!
            </p>
        `;

        cartTotal.textContent = "₹0";

        return;

    }


    let total = 0;

    cartItems.innerHTML = cart.map(item => {

        const food = foods.find(food => food.id === item.id);

        if (!food) return "";

        total += food.price * item.quantity;

        return `

            <div class="cart-item">

                <img src="${food.image}" alt="${food.name}">

                <div class="cart-item-details">

                    <strong>${food.name}</strong>

                    <small>₹${food.price} each</small>

                    <div class="quantity-controls">

                        <button onclick="changeQuantity(${food.id}, -1)">
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity(${food.id}, 1)">
                            +
                        </button>

                    </div>

                </div>

                <strong>
                    ₹${food.price * item.quantity}
                </strong>

            </div>

        `;

    }).join("");


    cartTotal.textContent = `₹${total}`;

}


// 9. FILTER FOOD CATEGORIES

document.getElementById("filters").addEventListener("click", function(event) {

    if (!event.target.matches(".filter")) return;

    document.querySelectorAll(".filter").forEach(button => {
        button.classList.remove("active");
    });

    event.target.classList.add("active");

    displayFoods(event.target.dataset.category);

});


// 10. OPEN CART

document.getElementById("cartButton").addEventListener("click", function() {

    window.location.href = "cart.html";

});


// 11. CLOSE CART

document.getElementById("closeCart").addEventListener("click", function() {

    cartOverlay.classList.remove("open");

});


// CLOSE CART WHEN CLICKING OUTSIDE

cartOverlay.addEventListener("click", function(event) {

    if (event.target === cartOverlay) {

        cartOverlay.classList.remove("open");

    }

});


// 12. PLACE DEMO ORDER

document.getElementById("checkoutButton").addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your cart is empty. Please add food first.");

        return;

    }

    alert("Thank you! Your demo order has been placed.");

    cart = [];

    saveCart();

    cartOverlay.classList.remove("open");

});


// 13. INITIAL DISPLAY

displayFoods();

displayCart();
