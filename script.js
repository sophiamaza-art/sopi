
const foods = [
    {name:"Cheese Pizza",price:80,emoji:"🍕"},
    {name:"Burger",price:75,emoji:"🍔"},
    {name:"Fries",price:45,emoji:"🍟"},
    {name:"Iced Coffee",price:50,emoji:"🧋"},
    {name:"Milk Tea",price:65,emoji:"🥤"},
    {name:"Fried Chicken",price:35,emoji:"🍗"},
    {name:"Footlong",price:45,emoji:"🌭"},
    {name:"Shawarma",price:55,emoji:"🌯"},
    {name:"Coke Float",price:25,emoji:"🥤"}
];

let cart = [];

function showPage(page) {
    document.querySelectorAll(".page").forEach(p =>
        p.style.display = "none"
    );
    document.getElementById(page).style.display = "block";

    if(page === "cart") displayCart();
}

function displayFoods(list, target) {
    document.getElementById(target).innerHTML =
    list.map(f => `
        <div class="food">
            <span class="emoji">${f.emoji}</span>
            <div>
                <h3>${f.name}</h3>
                <p>₱${f.price}</p>
            </div>
            <button onclick="addCart('${f.name}')">Add +</button>
        </div>
    `).join("");
}

function addCart(name) {
    let item = cart.find(f => f.name === name);

    if(item) item.qty++;
    else {
        let food = foods.find(f => f.name === name);
        cart.push({...food, qty:1});
    }

    updateCount();
    alert(name + " added to cart!");
}

function updateCount() {
    document.getElementById("count")?.textContent;
}

function displayCart() {
    let area = document.getElementById("cartItems");

    if(cart.length === 0) {
        area.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        area.innerHTML = cart.map(f => `
            <div class="food">
                <span class="emoji">${f.emoji}</span>
                <div>
                    <h3>${f.name}</h3>
                    <p>₱${f.price}</p>
                    <button onclick="changeQty('${f.name}',-1)">−</button>
                    ${f.qty}
                    <button onclick="changeQty('${f.name}',1)">+</button>
                </div>
                <b>₱${f.price * f.qty}</b>
            </div>
        `).join("");
    }

    let total = cart.reduce((s,f) => s + f.price*f.qty, 0);

    document.getElementById("subtotal").textContent = "₱" + total;
    document.getElementById("total").textContent = "₱" + total;
}

function changeQty(name, amount) {
    let item = cart.find(f => f.name === name);
    item.qty += amount;

    if(item.qty <= 0)
        cart = cart.filter(f => f.name !== name);

    displayCart();
}

function searchFood() {
    let key = document.getElementById("search").value.toLowerCase();
    let result = foods.filter(f =>
        f.name.toLowerCase().includes(key)
    );
    displayFoods(result, "popular");
}

function placeOrder() {
    if(cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for ordering at UniMeal!");
    cart = [];
    displayCart();
}

function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(email === "" || password === "") {
        document.getElementById("message").textContent =
            "Please fill in all fields!";
    } else {
        document.getElementById("message").textContent =
            "Login successful! Welcome to UniMeal.";
    }
}

displayFoods(foods, "foodList");
displayFoods(foods.slice(0,5), "popular");
