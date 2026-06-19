document.addEventListener("DOMContentLoaded", () => {
  // Grabbing Elements

  const productListDisplay = document.getElementById("product-list");
  const cartItemsDisplay = document.getElementById("cart-items");
  const emptyCartDisplay = document.getElementById("empty-cart");
  const cartTotalDisplay = document.getElementById("cart-total");
  const totalPriceDisplay = document.getElementById("total-price");
  const checkoutBtnDisplay = document.getElementById("checkout-btn");

  const productList = [
    { id: 1, name: "Product-1", price: 29.99 },
    { id: 2, name: "Product-2", price: 19.99 },
    { id: 3, name: "Product-3", price: 59.99 },
  ];

  let cart = JSON.parse(localStorage.getItem("Items")) || [];

  renderSelectedProducts();
  renderPrice();

  productList.forEach((product) => {
    renderProductList(product);
  });

  // Task 1: To render the product list

  function renderProductList(product) {
    const productDiv = document.createElement("div");
    productDiv.classList.add("product");
    productDiv.innerHTML = `
        <span>${product.name} - $${product.price.toFixed(2)}</span>
        <button data-id = "${product.id}" >Add to Cart</button>
        `;

    productListDisplay.appendChild(productDiv);
  }

  // Task 2: To add the selected products to cart

  productListDisplay.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const productId = parseInt(e.target.getAttribute("data-id"));
      const product = productList.find((p) => p.id === productId);
      // Task 2b : push the products in the cart
      cart.push(product);
      saveCartItems();
      renderSelectedProducts();
      renderPrice();
    }
  });

  // Task 3: Render the seleted products

  function renderSelectedProducts() {
    cartItemsDisplay.innerHTML = "";
    if (cart.length > 0) {
      emptyCartDisplay.classList.add("hidden");
      cart.forEach((product) => {
        const selectedProductDiv = document.createElement("div");
        selectedProductDiv.style.display = "flex";
        selectedProductDiv.style.alignItems = "center";
        selectedProductDiv.style.justifyContent = "space-between";
        selectedProductDiv.innerHTML = `
                <span>${product.name} - $${product.price.toFixed(2)}</span>
                <Button data-id = "${product.id}" class = "cart-buttons">Remove</Button>
                `;

        cartItemsDisplay.appendChild(selectedProductDiv);
      });
    } else {
      cartItemsDisplay.innerHTML = `
            <p>Your cart is empty.</p>`;
    }
  }

  // Task 3: To remove the selected element from the cart and DOM

  cartItemsDisplay.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const itemRemoveId = parseInt(e.target.getAttribute("data-id"));
      const itemRemove = cart.find((p) => p.id === itemRemoveId);
      const itemRemoveIndex = cart.indexOf(itemRemove);

      cart.splice(itemRemoveIndex, 1);
      renderSelectedProducts();
      renderPrice();
      saveCartItems();
    }
  });

  // Task 4: Render Price of the selected Items

  function renderPrice() {
    if (cart.length > 0) {
      cartTotalDisplay.classList.remove("hidden");
      let productPrice = 0;
      cart.forEach((product) => {
        productPrice += product.price;
      });
      totalPriceDisplay.textContent = `$${productPrice.toFixed(2)}`;
    } else {
      cartTotalDisplay.classList.add("hidden");
    }
  }

  // Task 5: Checkout the purchase with an alert

  checkoutBtnDisplay.addEventListener("click", () => {
    alert("Checkout Successfully!");
    cart.length = 0;
    renderSelectedProducts();
    renderPrice();
    saveCartItems();
  });

  // Task 6: To store the cart in the local storage to prevent the destruction of variabls on reloading

  function saveCartItems() {
    localStorage.setItem("Items", JSON.stringify(cart));
  }

  // Task 7: To remove the checkout if the cart is empty
});
