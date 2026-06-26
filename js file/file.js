document.addEventListener('DOMContentLoaded', function () {
  let navbar = document.querySelector('.navbar');
  let searchForm = document.querySelector('.search-form');
  let cartItem = document.querySelector('.cart-items-container');

  let loader = document.querySelector('.loader')

  
    onload=()=>setTimeout(()=>{
      loader.style.opacity = "0"

    },1000)

  
  
  const menuBtn = document.querySelector('#menu-btn');
  if (menuBtn) {
    menuBtn.onclick = () => {
      navbar.classList.toggle('active');
      searchForm.classList.remove('active');
      cartItem.classList.remove('active');
    };
  }

  const searchBtn = document.querySelector('#search-btn');
  if (searchBtn) {
    searchBtn.onclick = () => {
      searchForm.classList.toggle('active');
      navbar.classList.remove('active');
      cartItem.classList.remove('active');
    };
  }

  const cartBtn = document.querySelector('#cart-btn');
  if (cartBtn) {
    cartBtn.onclick = () => {
      cartItem.classList.toggle('active');
      navbar.classList.remove('active');
      searchForm.classList.remove('active');
    };
  }

  window.onscroll = () => {
    if (navbar) navbar.classList.remove('active');
    if (searchForm) searchForm.classList.remove('active');
    if (cartItem) cartItem.classList.remove('active');
  };

  document.addEventListener('click', function (event) {
    let isClickInsideNavbar = navbar?.contains(event.target) || event.target.id === 'menu-btn';
    let isClickInsideSearch = searchForm?.contains(event.target) || event.target.id === 'search-btn';
    let isClickInsideCart = cartItem?.contains(event.target) || event.target.id === 'cart-btn';

    if (!isClickInsideNavbar && !isClickInsideSearch && !isClickInsideCart) {
      navbar?.classList.remove('active');
      searchForm?.classList.remove('active');
      cartItem?.classList.remove('active');
    }
  });




  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;

      let users = JSON.parse(localStorage.getItem("users")) || [];
      const userExists = users.some(user => user.email === email);
      if (userExists) {
        alert("This email is already registered!");
        return;
      }

      users.push({ name, email, password });
      localStorage.setItem("users", JSON.stringify(users));
      alert("Registered successfully!");
      window.location.href = "login.html";
    });
  }



  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value;

      let users = JSON.parse(localStorage.getItem("users")) || [];
      const user = users.find(user => user.email === email && user.password === password);

      if (user) {
        localStorage.setItem("loggedInUser", JSON.stringify(user));
        window.location.href = "dashboard.html";
      } else {
        alert("Invalid login!");
      }
    });
  }



  const dashboardLink = document.getElementById("dashboard-link");
  const loginLink = document.querySelector('a[href="login.html"]');
  const registerLink = document.querySelector('a[href="register.html"]');
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  if (loggedInUser) {
    if (dashboardLink) dashboardLink.style.display = "inline-block";
    if (loginLink) loginLink.style.display = "none";
    if (registerLink) registerLink.style.display = "none";
  } else {
    if (dashboardLink) dashboardLink.style.display = "none";
    if (loginLink) loginLink.style.display = "inline-block";
    if (registerLink) registerLink.style.display = "inline-block";
  }




  let cart = [];

  function addToCart(item) {
    cart.push(item);
    renderCart();
  }

  function renderCart() {
    const cartContainer = document.querySelector('.cart-items-container');
    if (!cartContainer) return;

    cartContainer.innerHTML = '';

    cart.forEach((item, index) => {
      const div = document.createElement('div');
      div.classList.add('cart-item');
      div.innerHTML = `
        <span class="fas fa-times" data-index="${index}"></span>
        <img src="${item.img}" alt="">
        <div class="content">
          <h3>${item.name}</h3>
          <div class="price">${item.price}</div>
        </div>
      `;
      cartContainer.appendChild(div);
    });

    cartContainer.querySelectorAll('.fa-times').forEach(btn => {
      btn.addEventListener('click', function () {
        const idx = this.getAttribute('data-index');
        cart.splice(idx, 1);
        renderCart();
      });
    });
  }



  document.querySelectorAll('.btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const productBox = btn.closest('.box');
      if (!productBox) return;

      const name = productBox.querySelector('h3')?.innerText;
      const price = productBox.querySelector('.price')?.innerText;
      const img = productBox.querySelector('img')?.src;

      if (name && price && img) {
        addToCart({ name, price, img });
      }
    });
  });



  
  const welcomeMsgBox = document.getElementById("welcomeMsg");
  if (welcomeMsgBox) {
    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    if (user) {
      welcomeMsgBox.innerText = `Welcome, ${user.name}!`;
    } else {
      window.location.href = "login.html";
    }
  }

});
