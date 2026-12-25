let menu = [];

let cart = [];


async function loadMenu() {

    const response =
        await fetch("/api/menu");

    menu = await response.json();

    displayMenu();
}


function displayMenu() {

    const container =
        document.getElementById(
            "menuContainer"
        );

    container.innerHTML = "";


    menu.forEach(item => {

        const card =
            document.createElement("div");

        card.className = "food-card";


        card.innerHTML = `

            <img src="${item.image_url}"
                 alt="${item.item_name}">

            <div class="food-info">

                <span class="category">
                    ${item.category}
                </span>

                <h3>
                    ${item.item_name}
                </h3>

                <p>
                    ${item.description}
                </p>

                <div class="price">
                    ₹${item.price}
                </div>

                <button
                    class="add-btn"
                    onclick="addToCart(${item.id})">

                    Add to Cart

                </button>

            </div>

        `;

        container.appendChild(card);

    });

}


function addToCart(id) {

    const item =
        menu.find(food => food.id === id);


    if (!item) {
        return;
    }


    const existing =
        cart.find(food => food.id === id);


    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...item,
            quantity: 1
        });

    }


    updateCartCount();

    alert(
        item.item_name +
        " added to cart!"
    );
}


function updateCartCount() {

    const count =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );


    document.getElementById(
        "cartCount"
    ).textContent = count;

}


function showCart() {

    const modal =
        document.getElementById(
            "cartModal"
        );

    const container =
        document.getElementById(
            "cartItems"
        );


    container.innerHTML = "";


    if (cart.length === 0) {

        container.innerHTML =
            "<p>Your cart is empty.</p>";

        document.getElementById(
            "cartTotal"
        ).textContent = "0";

    } else {

        let total = 0;


        cart.forEach(item => {

            total +=
                item.price *
                item.quantity;


            container.innerHTML += `

                <div class="cart-item">

                    <span>
                        ${item.item_name}
                        × ${item.quantity}
                    </span>

                    <span>
                        ₹${(
                            item.price *
                            item.quantity
                        ).toFixed(2)}
                    </span>

                </div>

            `;

        });


        document.getElementById(
            "cartTotal"
        ).textContent =
            total.toFixed(2);

    }


    modal.classList.remove("hidden");

}


function closeCart() {

    document.getElementById(
        "cartModal"
    ).classList.add("hidden");

}


function placeOrder() {

    if (cart.length === 0) {

        alert("Your cart is empty.");

        return;

    }


    alert(
        "Order system will be connected to MySQL in the next step."
    );

}


loadMenu();