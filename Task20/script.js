
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";

let items = [];

const itemList = document.getElementById("item-list");
const emptyMessage = document.getElementById("empty-message");
const totalAmount = document.getElementById("total-amount");
const bookingForm = document.getElementById("booking-form");
const bookingMessage = document.getElementById("booking-message");
const bookButton = document.getElementById("book-btn");

const addButtons = document.querySelectorAll(".add-btn");
const skipButtons = document.querySelectorAll(".skip-btn");

function updateItems() {
    itemList.innerHTML = "";

    if (items.length === 0) {
        itemList.innerHTML = '<p id="empty-message">No items added yet.</p>';
    }

    let total = 0;

    items.forEach(function(item) {
        total += item.price * item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        const name = document.createElement("span");
        name.className = "cart-item-name";
        name.textContent = item.name + " × " + item.quantity;

        const price = document.createElement("span");
        price.className = "cart-item-price";
        price.textContent = "₹" + (item.price * item.quantity);

        const removeButton = document.createElement("button");
        removeButton.className = "cart-item-remove";
        removeButton.type = "button";
        removeButton.innerHTML = '<i class="fa-solid fa-trash"></i>';
        removeButton.setAttribute("aria-label", "Remove " + item.name);

        removeButton.addEventListener("click", function() {
            removeItem(item.name);
        });

        div.appendChild(name);
        div.appendChild(price);
        div.appendChild(removeButton);

        itemList.appendChild(div);
    });

    totalAmount.textContent = "₹" + total;
    bookButton.disabled = items.length === 0;
}

function addItem(name, price) {
    const existingItem = items.find(function(item) {
        return item.name === name;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        items.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    bookingMessage.textContent = "";
    updateItems();
}

function removeItem(name) {
    const existingItem = items.find(function(item) {
        return item.name === name;
    });

    if (existingItem) {
        existingItem.quantity--;

        if (existingItem.quantity === 0) {
            items = items.filter(function(item) {
                return item.name !== name;
            });
        }
    }

    updateItems();
}

addButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        addItem(name, price);
    });
});

skipButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const card = button.closest(".service-card");
        const name = card.querySelector("h3").textContent;

        const existingItem = items.find(function(item) {
            return item.name === name;
        });

        if (existingItem) {
            removeItem(name);
        } else {
            bookingMessage.textContent = "This service is not in your cart.";
            bookingMessage.className = "error-message";
        }
    });
});

function getTotal() {
    return items.reduce(function(total, item) {
        return total + item.price * item.quantity;
    }, 0);
}

bookingForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("full-name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (items.length === 0) {
        bookingMessage.textContent = "Please add a service before booking.";
        bookingMessage.className = "error-message";
        return;
    }

    if (!name || !email || !phone) {
        bookingMessage.textContent = "Please fill in all the details.";
        bookingMessage.className = "error-message";
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        bookingMessage.textContent = "Please enter a valid 10-digit phone number.";
        bookingMessage.className = "error-message";
        return;
    }

    if (
        typeof emailjs === "undefined" ||
        EMAILJS_PUBLIC_KEY === "YOUR_PUBLIC_KEY" ||
        EMAILJS_SERVICE_ID === "YOUR_SERVICE_ID" ||
        EMAILJS_TEMPLATE_ID === "YOUR_TEMPLATE_ID"
    ) {
        bookingMessage.textContent = "EmailJS setup is incomplete. Please configure your EmailJS details.";
        bookingMessage.className = "error-message";
        return;
    }

    const orderDetails = items.map(function(item) {
        return item.name + " x " + item.quantity + " = ₹" +
            (item.price * item.quantity);
    }).join("\n");

    const templateParams = {
        customer_name: name,
        customer_email: email,
        customer_phone: phone,
        order_details: orderDetails,
        total_amount: "₹" + getTotal()
    };

    bookButton.disabled = true;
    bookButton.textContent = "Sending...";

    try {
        await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            templateParams
        );

        bookingMessage.textContent =
            "Thank you for booking the service! We will get back to you soon.";
        bookingMessage.className = "success-message";

        bookingForm.reset();
        items = [];
        updateItems();

    } catch (error) {
        console.error("Email sending failed:", error);

        bookingMessage.textContent =
            "Unable to send your booking right now. Please try again.";
        bookingMessage.className = "error-message";

    } finally {
        bookButton.disabled = items.length === 0;
        bookButton.innerHTML = 'Book Now <i class="fa-solid fa-arrow-right"></i>';
    }
});

const menuButton = document.getElementById("menu-btn");
const closeButton = document.getElementById("close-btn");
const mobileMenu = document.getElementById("mobile-menu");
const overlay = document.getElementById("overlay");

function openMenu() {
    mobileMenu.classList.add("active");
    overlay.classList.add("active");
}

function closeMenu() {
    mobileMenu.classList.remove("active");
    overlay.classList.remove("active");
}

menuButton.addEventListener("click", openMenu);
closeButton.addEventListener("click", closeMenu);
overlay.addEventListener("click", closeMenu);

document.querySelectorAll(".mobile-menu a").forEach(function(link) {
    link.addEventListener("click", closeMenu);
});

document.getElementById("newsletter-form").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("newsletter-name").value.trim();
    const email = document.getElementById("newsletter-email").value.trim();
    const message = document.getElementById("newsletter-message");

    if (!name || !email) {
        message.textContent = "Please enter your name and email.";
        return;
    }

    message.textContent = "Thank you for subscribing, " + name + "!";
    this.reset();
});

updateItems();
