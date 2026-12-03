function extractNumbers(str) {
    return (str.match(/\d+/g) || []).map(Number);
}
console.log(extractNumbers("1sg32ghs45"));
console.log(extractNumbers("hello"));

function fibonacci(a = 0, b = 1) {
    console.log(a);

    if(a === 144) {
        return;
    }
    setTimeout(() => {
        fibonacci(b, a + b);
    }, 1000);
}
fibonacci();

async function getProducts() {
    try {
        const response = await fetch(
            "https://fakestoreapi.com/products"
        );

        if (!response.ok) {
            throw new Error("Ошибка");
            
        }
        const data = await response.json();

        data.forEach((product) => {
            console.log(product.title);
        });
    }catch (error) {
        console.log("Ошибка:", error.message);
    }
}
getProducts();

const colors = document.querySelector("#colors");

colors.addEventListener("click", (event) => {
    if(event.target.tagName === "BUTTON") {
        document.body.style.backgroundColor = event.target.textContent;
    }
});

const counter = document.querySelector("#counter");

let number = 0;

const interval = setInterval(() => {
    number++;

    counter.textContent = number;

    if (number === 100) {
        clearInterval(interval);
    }
}, 1);

const open = document.querySelector("#open");
const menu = document.querySelector("#menu");

open.addEventListener("click", () => {
    menu.classList.toggle("hidden");
});
menu.addEventListener("click", (event) => {
    if(event.target.tagName === "LI") {
        const items = menu.querySelectorAll("li");
        items.forEach((item) => {
            item.classList.remove("active");
        });
        event.target.classList.add("active");
    }
});


const productsContainer = document.querySelector("#products");

async function getProducts() {
    try {
        const response = await fetch("./products.json");

        if (!response.ok) {
            throw new Error("Ошибка загрузки");
        }

        const data = await response.json();

        const filteredProducts = data.filter((product) => {
            return product.inStock === true;
        });

        filteredProducts.forEach((product) => {
            productsContainer.innerHTML += `
                <div>
                    <h2>${product.name}</h2>
                    <p>Цена: ${product.price}$</p>
                </div>
            `;
        });

    } catch (error) {
        console.log(error.message);
    }
}

getProducts();

const loadBtn = document.querySelector("#load");
const searchInput = document.querySelector("#search");
const productssContainer = document.querySelector("#productss");


let products = [];

async function getProductss() {
    try{
        const response = await fetch ("https://fakestoreapi.com/products");

        if(!response.ok) {
            throw new Error("Ошибка товара");
        }

        productss = await response.json();
        renderProductss(productss);
    }catch (error) {
        console.log(error.message);
        productssContainer.textContent = "Не удалось выполнить запрос";
    }
}
function renderProductss(data) {
    productssContainer.innerHTML = "";

    data.forEach((product) => {
        productssContainer.innerHTML += `
            <div>
                <h2>${product.title}</h2>
                <p>Цена: ${product.price}$</p>
                <p>Рейтинг: ${product.rating.rate}</p>
            </div>
`
    });
}
loadBtn.addEventListener("click", getProductss);