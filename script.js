let cart = [];

const cartCountEl = document.getElementById("cart-count");
const cartItemsEl = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const cartPopup = document.getElementById("cart-popup");
const cartIcon = document.getElementById("cart-icon");
const closeCartBtn = document.getElementById("close-cart");

// Tambah produk
document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const price = parseFloat(button.dataset.price); // pastikan ini angka
    const image = button.dataset.image;

    if (isNaN(price)) {
      alert("Harga produk tidak valid!");
      return;
    }

    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({ name, price, image, quantity: 1 });
    }

    updateCart();
  });
});

// Update tampilan cart
function updateCart() {
  // total item count
  cartCountEl.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

  // reset cart list
  cartItemsEl.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    const li = document.createElement("li");
    li.style.display = "flex";
    li.style.alignItems = "center";
    li.style.justifyContent = "space-between";
    li.style.gap = "10px";

    li.innerHTML = `
      <img src="${item.image}" alt="${item.name}" width="40" height="40" style="border-radius:4px;">
      <span style="flex:1;">${item.name}<br>
        <small>$${item.price.toFixed(2)} x ${item.quantity}</small>
      </span>
      <div>
        <button onclick="changeQuantity(${index}, -1)">-</button>
        <button onclick="changeQuantity(${index}, 1)">+</button>
      </div>
    `;

    cartItemsEl.appendChild(li);
  });

  // update total
  cartTotalEl.textContent = total.toFixed(2);
}

// Ubah jumlah
function changeQuantity(index, delta) {
  cart[index].quantity += delta;
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }
  updateCart();
}

// Popup show/hide
cartIcon.addEventListener("click", () => {
  cartPopup.style.display = "block";
});
closeCartBtn.addEventListener("click", () => {
  cartPopup.style.display = "none";
});
