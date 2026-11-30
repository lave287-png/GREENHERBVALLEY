
let basket = [];

function addToBasket(name, price) {

    basket.push({
        name: name,
        price: price
    });

    displayBasket();

    alert(name + " has been added to your basket!");
}


function displayBasket() {

    let basketItems = document.getElementById("basket-items");
    let basketTotal = document.getElementById("basket-total");

    basketItems.innerHTML = "";

    let total = 0;

    if (basket.length === 0) {
        basketItems.innerHTML =
            "<p>Your basket is currently empty.</p>";
    }

    basket.forEach(function(item, index) {

        total += item.price;

        let product = document.createElement("p");

        product.textContent =
            item.name + " - UGX " + item.price.toLocaleString() + " ";

        let removeButton = document.createElement("button");

        removeButton.textContent = "Remove";

        removeButton.onclick = function() {

            basket.splice(index, 1);

            displayBasket();
        };

        product.appendChild(removeButton);

        basketItems.appendChild(product);
    });

    basketTotal.textContent = total.toLocaleString();
}


function clearBasket() {

    basket = [];

    displayBasket();
}

/* =====================================
   GREEN HERB VALLEY - CONTACT FORM
===================================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const formMessage = document.getElementById("formMessage");

    // Handle form submission
    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        // Display confirmation message
        formMessage.textContent =
            "Thank you for contacting Green Herb Valley! We appreciate your feedback.";

        formMessage.className = "form-message success";

        // Reset the form after submission
        contactForm.reset();

    });

    // Handle form reset
    contactForm.addEventListener("reset", function() {

        formMessage.textContent = "";

        formMessage.className = "form-message";

    });

}
