const cards = document.querySelectorAll(".product-card");

cards.forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform =
            `perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0)";
    });

});

window.addEventListener("scroll", () => {

    const navbar =
        document.querySelector(".custom-navbar");

    if(window.scrollY > 50){
        navbar.style.background =
            "rgba(16,19,26,.98)";
    }else{
        navbar.style.background =
            "rgba(16,19,26,.90)";
    }

});
document.querySelectorAll(".add-to-cart").forEach(button => {

    button.addEventListener("click", () => {

        const product = {
            name: button.dataset.name,
            price: Number(button.dataset.price),
            image: button.dataset.image,
            quantity: 1
        };

        let cart =
            JSON.parse(localStorage.getItem("cart")) || [];

        const existing = cart.find(
            item => item.name === product.name
        );

        if(existing){
            existing.quantity++;
        }else{
            cart.push(product);
        }

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

        alert("Товар додано в кошик");
    });

});
function updateCartCount(){

    const cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    const count = cart.reduce(
        (sum,item)=>sum + item.quantity,
        0
    );

    document.getElementById("cartCount").textContent =
        count;
}

updateCartCount();