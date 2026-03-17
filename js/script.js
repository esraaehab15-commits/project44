
let links = document.querySelector("#links");
let userInfo = document.querySelector("#userinfo");
let userD = document.querySelector("#user");
let logoutBtn = document.querySelector("#logout");
let allProducts = document.querySelector(".producthome");
let badge = document.querySelector(".badge");
let cartProductDiv = document.querySelector(".cart-items-container"); 
let cartsProducts = document.querySelector(".viewporduct"); 
let shoppingCartIcon = document.querySelector(".shopping_cart");
let searchInput = document.querySelector("#search_input");
let mainSearchBtn = document.getElementById("mainSearchBtn");
let searchOptions = document.querySelectorAll(".search-opt");


if (localStorage.getItem("username")) {
    if (links) links.style.setProperty("display", "none", "important"); 
    if (userInfo) userInfo.style.setProperty("display", "flex", "important");
    if (userD) {
        userD.innerHTML = "Hi, " + localStorage.getItem("username");
        userD.style.color = "#000";
    }
}


let products = [
   {
        id: 1,
        title: "Chiffon Hijjab",
        subtitle: "Lightweight and perfect for your daily elegant look",
        category:"Hijab",
        price:180,
        imageUrl: "img444/d604202489e8a78b85c18a53c37ca5a1.jpg",
    },
    {
        id: 2,
        title: "Short-Niqab",
        subtitle: "Breathable fabric for maximum comfort and coverage",
        category:"Niqab",
        price:250,
        imageUrl: "img444/9952e865ff0990f1236b970729c54303.jpg",
    },
    {
        id: 3,
        title: "Magnetic Hijab Pins",
        subtitle: "Strong magnets to keep your scarf safe without snags",
        category:"pins",
        price:20,
        imageUrl: "img444/3bb47c794d38514169e8c71cd446f5a7.jpg",
    },
    {
        id: 4,
        title: "Clothing Lengthening",
        subtitle: "Comfortable extensions for a modest look",
        category:"Women's Hijab Complements",
        price:200,
        imageUrl: "img444/1d37dbfeed6eeae6d7f311b12fcccc92.jpg",
    },
    {
        id: 5,
        title: "Full Finger Gloves",
        subtitle: "Classic soft gloves for complete hand coverage",
        category:"Gloves",
        price:100,
        imageUrl: "img444/0d36ff4a29cbc4ee6c6203500c9c063f.jpg",
    },
    {
        id: 6,
        title: "Fingerless Gloves",
        subtitle: "Stylish and practical for easy phone usage",
        category:"Gloves",
        price:150,
        imageUrl: "img444/dd05fd5f5e8dc05307d8de6c45382635.jpg",
    },
    {
        id: 7,
        title: "satan Hijab",
        subtitle: "High-quality stable satin, stays in place all day",
        category:"Hijab",
        price:200,
        imageUrl: "img444/d7fb36095ea696b411fd8fa81ec755f7.jpg",
    },
    {
        id: 8,
        title: "Khimar",
        subtitle: "Elegant flowy design with a soft touch",
        category:"Hijab",
        price:350,
        imageUrl: "img444/d9698994ac3966f9349e233aae889c29.jpg"
    },
    {
        id: 9,
        title: "Cap",
        subtitle: "Non-slip cotton under-scarf for a perfect fit",
        category:"Base Caps",
        price:50,
        imageUrl: "img444/34c10fed7cbb7456ae5c97ffbe88fbbe.jpg",
    },

];

///////////////////////////////////////////////////////
let addedItem = localStorage.getItem("ProductsInCart") ? JSON.parse(localStorage.getItem("ProductsInCart")) : [];
let favItems = localStorage.getItem("productsFav") ? JSON.parse(localStorage.getItem("productsFav")) : [];


function drawItems(productsArray) {
    let y = productsArray.map((item) => {
        let isFav = favItems.find(f => f.id === item.id);
        let heartColor = isFav ? "red" : "gray"; 

        return `
            <div class="card rounded-4 shadow-sm border-0" style="width: 18rem; margin: 10px;">
                <img class="card-img-top" src="${item.imageUrl}" style="height: 250px; object-fit: cover; border-radius: 15px 15px 0 0;">
                <div class="card-body text-center">
                    <h4 class="card-title fw-bold" style="color: #000;">${item.title}</h4>
                    <p class="card-text text-muted small">${item.subtitle}</p>
                    <span class="badge bg-light text-dark mb-2">${item.category}</span>
                    <p class="fw-bold text-dark"> Price : ${item.price} EGP</p>
                    <div class="d-flex justify-content-center gap-2">
                        <button class="btn btn-outline-danger border-0" onclick="addToFav(${item.id})">
                            <i class="fa-solid fa-heart fa-xl" id="heart-${item.id}" style="color: ${heartColor}; transition: 0.3s;"></i>
                        </button>
                        <button class="btn btn-outline-dark border-0" onclick="addToCart(${item.id})">
                             <i class="fa-solid fa-cart-arrow-down fa-xl"></i>
                        </button>
                    </div>
                </div>
            </div>`;
    }).join("");
    allProducts.innerHTML = y;
}
drawItems(products);
///////////////////////////////
function addToFav(id) {
    if (localStorage.getItem("username")) {
        let product = products.find((item) => item.id === id);
        let heartIcon = document.getElementById(`heart-${id}`);
        let index = favItems.findIndex((i) => i.id === id);

        if (index !== -1) {
            favItems.splice(index, 1);
            if(heartIcon) heartIcon.style.color = "gray";
            showNotification("Removed from Favorites");
        } else {
            favItems.push(product);
            if(heartIcon) heartIcon.style.color = "red"; 
            showNotification("Added to Favorites");
        }
        localStorage.setItem("productsFav", JSON.stringify(favItems));
    } else {
        window.location = "log in.html";
    }
}

//////////////////////////////////
function showNotification(msg) {
    let box = document.getElementById("notification-box");
    if(box) {
        box.innerHTML = msg;
        box.className = "my-notification"; 
        box.style.display = "block";
        setTimeout(() => { box.style.display = "none"; }, 2000);
    }
}

// //////////////////////////////////////////////////
function drawCartItems() {
    cartProductDiv.innerHTML = ""; 
    addedItem.forEach((item) => {
        cartProductDiv.innerHTML += `
        <div class="cart-item-row d-flex align-items-center justify-content-between mb-2 p-2 border-bottom text-white">
            <div class="flex-grow-1">
                <div style="font-size: 13px; font-weight: bold;">${item.title}</div>
                <div style="font-size: 11px;">${item.qty} x ${item.price} EGP</div>
            </div>
            <div class="d-flex align-items-center">
                <button class="btn btn-sm text-white" onclick="updateQty(${item.id}, 'minus')">-</button>
                <span class="px-2">${item.qty}</span>
                <button class="btn btn-sm text-white" onclick="updateQty(${item.id}, 'plus')">+</button>
            </div>
        </div>`;
    });
    let totalQty = addedItem.reduce((acc, curr) => acc + curr.qty, 0);
    badge.innerHTML = totalQty;
    badge.style.display = totalQty > 0 ? "block" : "none";
}

function addToCart(id) {
    if (localStorage.getItem("username")) {
        let chosenItem = products.find((item) => item.id === id);
        let itemInCart = addedItem.find((i) => i.id === id);
        if (itemInCart) { itemInCart.qty += 1; } 
        else { addedItem.push({ ...chosenItem, qty: 1 }); }
        
        localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
        drawCartItems();
        showNotification("Added to Cart");
    } else {
        window.location = "log in.html";
    }
}

////////////////////////////////////////////
let searchMode = "Name";
searchOptions.forEach(opt => {
    opt.addEventListener("click", (e) => {
        searchMode = e.target.textContent; 
        mainSearchBtn.textContent = "Search By " + searchMode;
        searchInput.placeholder = "Search by " + searchMode + "...";
    });
});

searchInput.addEventListener("keyup", (e) => {
    let text = e.target.value.toLowerCase();
    let filtered = products.filter(item => {
        if (searchMode === "Name") return item.title.toLowerCase().includes(text);
        return item.category.toLowerCase().includes(text);
    });
    drawItems(filtered);
});

////////////////////////////////////////
if (shoppingCartIcon) {
    shoppingCartIcon.addEventListener("click", () => {
        if (cartsProducts.style.display === "none" || cartsProducts.style.display === "") {
            cartsProducts.style.display = "block";
        } else {
            cartsProducts.style.display = "none";
        }
    });
}

// /////////////////////////////////////////
if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        localStorage.clear();
        setTimeout(() => { window.location = "log in.html"; }, 500);
    });
}

drawCartItems();
///////////////////////

function drawCartItems() {
    cartProductDiv.innerHTML = ""; 
    addedItem.forEach((item) => {
        cartProductDiv.innerHTML += `
        <div class="cart-item-row d-flex align-items-center justify-content-between text-dark mb-2 pb-2 border-bottom">
            <div class="d-flex align-items-center" style="flex: 1;">
                <img src="${item.imageUrl}" style="width: 40px; height: 40px; object-fit: cover; border-radius: 5px; margin-right: 10px;">
                
                <div>
                    <div style="font-size: 12px; font-weight: bold;">${item.title}</div>
                    <div style="font-size: 10px; color: #666;">${item.qty} x ${item.price} EGP</div>
                </div>
            </div>

            <div class="d-flex align-items-center gap-2">
                <div class="d-flex align-items-center border border-dark rounded">
                    <button class="btn btn-sm p-1" onclick="updateQty(${item.id}, 'minus')">-</button>
                    <span class="px-2" style="font-size: 12px;">${item.qty}</span>
                    <button class="btn btn-sm p-1" onclick="updateQty(${item.id}, 'plus')">+</button>
                </div>
                <i class="fa-solid fa-trash text-danger" style="cursor:pointer;" onclick="removeItem(${item.id})"></i>
            </div>
        </div>`;
    });

    let totalQty = addedItem.reduce((acc, curr) => acc + curr.qty, 0);
    badge.innerHTML = totalQty;
    badge.style.display = totalQty > 0 ? "block" : "none";
}


function updateQty(id, action) {
    let itemIndex = addedItem.findIndex((i) => i.id === id);
    let item = addedItem[itemIndex];

    if (action === 'plus') {
        item.qty += 1;
    } else if (action === 'minus') {
        item.qty -= 1;
  
        if (item.qty === 0) {
            addedItem.splice(itemIndex, 1);
            showNotification("Item removed");
        }
    }
    
    localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
    drawCartItems(); 
}


function removeItem(id) {
    addedItem = addedItem.filter((i) => i.id !== id);
    localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
    drawCartItems();
    showNotification("Removed from Cart");
}


function addToFav(id) {
    if (localStorage.getItem("username")) {
        let product = products.find((item) => item.id === id);
        let heartIcon = document.getElementById(`heart-${id}`);
        let index = favItems.findIndex((i) => i.id === id);

        if (index !== -1) {
            favItems.splice(index, 1);
            if(heartIcon) heartIcon.style.color = "gray"; 
        } else {
            favItems.push(product);
            if(heartIcon) heartIcon.style.color = "red"; 
        }
        localStorage.setItem("productsFav", JSON.stringify(favItems));
    } else {
        window.location = "log in.html";
    }
}