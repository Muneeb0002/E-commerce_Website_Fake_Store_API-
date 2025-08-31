
const getData = new Promise((resolve, reject) => {
    fetch('https://fakestoreapi.com/products')
        .then(res => res.json())
        .then(res => resolve(res))
        .catch(err => reject(err))
});

var container = document.getElementById('product-list');

getData.then(products => {
    console.log(products)
    products.forEach(product => {
        var card = document.createElement('div');
        card.classList.add('product-card');

        card.innerHTML = `
            <img class="product-img"  src="${product.image}" >
            <h4 class="product-title">${product.title}</h4> 
            <p class="product-price">$${product.price}</p>
            <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
        `;

        container.appendChild(card);
    });
})
    .catch(error => {
        console.error("Error fetching products:", error);
        container.innerHTML = `
        <div style="text-align:center; padding:20px 20px 20px 20px; color:#e63946;">
            ⚠️ <strong>Failed to load products.</strong><br>
            Please Reload the Page
        </div>`
            ;
    });

  let cartItems = [];

  function addToCart(productId) {
    cartItems.push(productId);

    updateCartModal();

    alert(`Product with ID ${productId} added to cart!`);
  }

  function updateCartModal() {
    const cartModalBody = document.querySelector("#cartModal .modal-body");

    if (cartItems.length === 0) {
      cartModalBody.innerHTML = "Cart is empty!";
    } else {
      cartModalBody.innerHTML = "<ul>" +
        cartItems.map(item => `<li>Product ID: ${item}</li>`).join('') +
        "</ul>";
    }
  }

const aboutBtn = document.getElementById("aboutBtn");
const aboutModal = document.getElementById("aboutModal");

aboutBtn.addEventListener("click", (e) => {
    e.preventDefault();
    aboutModal.style.display = "flex";  
});

function closeModal() {
    aboutModal.style.display = "none";
}


window.addEventListener("click", (e) => {
    if (e.target === aboutModal) {
        closeModal();
    }
});

  function scrollToSection() {
    document.getElementById("about").scrollIntoView({
      behavior: "smooth" 
    });
  }


if (localStorage.getItem("isAdminLoggedIn") !== "true") {
    window.location.href = "admin-login.html";
  }

  function logoutAdmin() {
    localStorage.removeItem("isAdminLoggedIn");
    window.location.href = "admin-login.html";
  }