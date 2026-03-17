
let addedItem = localStorage.getItem("ProductsInCart") ? JSON.parse(localStorage.getItem("ProductsInCart")) : [];
let favItems = localStorage.getItem("productsFav") ? JSON.parse(localStorage.getItem("productsFav")) : [];


let badge = document.querySelector(".badge");
if (badge) {
    badge.style.display = "none";
}

function drawCartPage() {
    let productsList = document.querySelector(".products");
    if (!productsList) return;

    if (addedItem.length === 0) {
        productsList.innerHTML = `
            <div class="text-center mt-5 w-100">
                <h3 class="text-dark">Your cart is empty</h3>
                <a href="index.html" class="btn btn-dark mt-3 px-4 py-2" style="background-color: #000; border:none;">Go Shopping</a>
            </div>`;
        return;
    }

    let totalAll = 0;
    let productsHTML = `<div class="row w-100 justify-content-center g-3">`; 

    addedItem.forEach((item) => {
        let price = Number(item.price) || 0;
        let qty = Number(item.qty) || 1;
        let itemTotal = price * qty;
        totalAll += itemTotal;

        productsHTML += `
        <div class="col-md-6 col-lg-5">
            <div class="card shadow-sm border-0 text-dark p-2" style="border-radius: 10px;">
                <div class="row g-0 align-items-center">
                    <div class="col-3 text-center">
                        <img src="${item.imageUrl}" class="rounded" style="width: 70px; height: 70px; object-fit: cover;" alt="${item.title}">
                    </div>
                    <div class="col-9">
                        <div class="card-body d-flex align-items-center justify-content-between py-1">
                            <div>
                                <h6 class="card-title fw-bold mb-0" style="font-size: 15px; color: #000;">${item.title}</h6>
                                <small class="text-muted">${price} EGP</small>
                            </div>
                            <div class="d-flex align-items-center border rounded bg-light px-2">
                                <button class="btn btn-sm p-0 fw-bold" onclick="updateQty(${item.id}, 'minus')">-</button>
                                <span class="fw-bold px-3" style="font-size: 14px;">${qty}</span>
                                <button class="btn btn-sm p-0 fw-bold" onclick="updateQty(${item.id}, 'plus')">+</button>
                            </div>
                            <div class="text-end">
                                <span class="fw-bold text-danger d-block">${itemTotal} EGP</span>
                                <i class="fa-solid fa-trash text-muted" style="cursor:pointer; font-size: 14px;" onclick="removeItem(${item.id})"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>`;
    });

    productsHTML += `</div>`; 

    productsHTML += `
        <div class="col-12 p-3 bg-white border rounded mt-4 text-center shadow-sm mx-auto mb-5" style="max-width: 400px;">
            <h5 class="fw-bold text-dark mb-3"> Total Price : <span class="text-danger">${totalAll} EGP</span></h5>
            <button class="btn btn-dark w-100 py-2 fw-bold" style="background-color: #000; border: none;" onclick="checkout()"> Checkout </button>
        </div>`;

    productsList.innerHTML = productsHTML;
}


function drawFavItems() {
    let favContainer = document.querySelector(".products-fav");
    if (!favContainer) return;

    if (favItems.length === 0) {
        favContainer.innerHTML = "<p class='text-center text-muted mt-3'>You haven't liked any products yet.</p>";
        return;
    }

    let favHTML = `<div class="row g-3 w-100 justify-content-center m-0">`;

    favItems.forEach((item) => {
        favHTML += `
        <div class="col-10 col-sm-6 col-md-4 col-lg-3 mb-3">
            <div class="card h-100 border-0 shadow-sm text-center p-2" style="border-radius: 12px;">
                <img src="${item.imageUrl}" class="rounded mb-2" style="width: 100%; aspect-ratio: 1/1; object-fit: cover;">
                <div class="card-body p-1">
                    <h6 class="fw-bold mb-1" style="font-size: 14px; color: #000;">${item.title}</h6>
                    <p class="text-muted small mb-2">${item.price} EGP</p>
                    <div class="d-flex justify-content-between align-items-center mt-2 px-2">
                         <i class="fa-solid fa-heart text-danger fs-5" style="cursor:pointer" onclick="removeFromFav(${item.id})"></i>
                         <button class="btn btn-sm btn-outline-dark p-1 px-2" style="font-size: 11px;" onclick="addToCartFromFav(${item.id})"> Add To Cart </button>
                    </div>
                </div>
            </div>
        </div>`;
    });

    favHTML += `</div>`;
    favContainer.innerHTML = favHTML;
}
///////////////////////////////////////
function updateQty(id, action) {
    let item = addedItem.find(i => i.id === id);
    if (item) {
        if (action === 'plus') item.qty++;
        else if (item.qty > 1) item.qty--;
        localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
        drawCartPage();
    }
}

function removeItem(id) {
    addedItem = addedItem.filter(i => i.id !== id);
    localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
    drawCartPage();
}

function removeFromFav(id) {
    favItems = favItems.filter((i) => i.id !== id);
    localStorage.setItem("productsFav", JSON.stringify(favItems));
    drawFavItems();
}

function addToCartFromFav(id) {
    let product = favItems.find(i => i.id === id);
    let itemInCart = addedItem.find(i => i.id === id);
    if (itemInCart) { itemInCart.qty++; } 
    else { addedItem.push({ ...product, qty: 1 }); }
    localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
    drawCartPage();
   
}

function checkout() {
    alert("Thank you for your purchase!");
    localStorage.removeItem("ProductsInCart");
    location.reload();
}

drawCartPage();
drawFavItems();
///////////////////////
