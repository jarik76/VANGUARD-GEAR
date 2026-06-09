
const cartContainer =
    document.getElementById("cartItems");

const totalPriceElement =
    document.getElementById("totalPrice");

let cart =
    JSON.parse(localStorage.getItem("cart")) || [];

function renderCart(){

    cartContainer.innerHTML = "";

    let total = 0;

    if(cart.length === 0){

        cartContainer.innerHTML = `
            <div class="alert alert-secondary">
                Кошик порожній
            </div>
        `;

        totalPriceElement.textContent = "$0";

        return;
    }

    cart.forEach((item,index)=>{

        total += item.price * item.quantity;

        cartContainer.innerHTML += `
            <div class="cart-item">

                <div class="cart-product">

                    <img
                        src="${item.image}"
                        alt="${item.name}">

                    <div>
                        <h4>${item.name}</h4>

                        <div class="quantity">
                            Кількість: ${item.quantity}
                        </div>
                    </div>

                </div>

                <div>

                    <div class="cart-price">
                        $${(
                            item.price *
                            item.quantity
                        ).toFixed(2)}
                    </div>

                    <button
                        class="remove-btn"
                        onclick="removeItem(${index})">

                        Видалити

                    </button>

                </div>

            </div>
        `;
    });

    totalPriceElement.textContent =
        "$" + total.toFixed(2);
}

function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    renderCart();
}

document
.getElementById("clearCart")
.addEventListener("click",()=>{

    localStorage.removeItem("cart");

    cart = [];

    renderCart();
});

renderCart();

