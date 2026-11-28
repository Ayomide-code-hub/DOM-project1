
// STEP 1: Select the elements from the HTML
const products = document.querySelectorAll(".list-products > .card-body");
const total = document.querySelector(".total");

// STEP 2: Create a function to calculate the total price
function calculateTotal() {
    let totalPrice = 0;

    products.forEach(product => {
        const price = product.querySelector(".unit-price");
        const quantity = product.querySelector(".quantity");

        if (product.isConnected) {
            const unitPrice = parseFloat(price.textContent);
            const itemQuantity = parseInt(quantity.textContent);

            totalPrice += unitPrice * itemQuantity;
        }
    });

    total.textContent = `${totalPrice} $`;
}

// STEP 3: Add click events to each product
products.forEach(product => {

    // Select the buttons inside each product
    const plusButton = product.querySelector(".fa-plus-circle");
    const minusButton = product.querySelector(".fa-minus-circle");
    const deleteButton = product.querySelector(".fa-trash-alt");
    const heartButton = product.querySelector(".fa-heart");

    const quantity = product.querySelector(".quantity");

    // STEP 4: Increase quantity
    plusButton.addEventListener("click", function () {
        quantity.textContent = Number(quantity.textContent) + 1;

        calculateTotal();
    });

    // STEP 5: Decrease quantity
    minusButton.addEventListener("click", function () {
        if (Number(quantity.textContent) > 0) {
            quantity.textContent = Number(quantity.textContent) - 1;
        }

        calculateTotal();
    });

    // STEP 6: Delete product
    deleteButton.addEventListener("click", function () {
        product.remove();

        calculateTotal();
    });

    // STEP 7: Like or unlike product
    heartButton.addEventListener("click", function () {
        if (heartButton.style.color === "red") {
            heartButton.style.color = "";
        } else {
            heartButton.style.color = "red";
        }
    });

});

// STEP 8: Calculate the initial total
calculateTotal();
