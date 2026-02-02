const API_URL = "http://localhost:3000/products";

const form = document.getElementById("form");
const nameProduct = document.getElementById("name");
const list = document.getElementById("list");

let editId = null;

async function getProduct() {
    const response = await fetch(API_URL);
    const products = await response.json();
    renderItems(products);   
}

function renderItems(products) {
    list.innerHTML = "";
    products.forEach(product => {
        const li = document.createElement("li");

        li.innerHTML = `
        ${product.name}
        <button onclick="startEdit(${product.id}, '${product.name}')">Editar</button>
        <button onclick="deleteproduct(${product.id})">Eliminar</button>
        `;

        list.appendChild(li);
    });
}

async function createProduct(name) {
    await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name })
    });

    getProduct();
}

async function updateProduct(id, name) {
    await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ id, name })
    });
    
    getProduct();
}

async function deleteProduct(id) {
    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    getProduct();
    
}

function startEdit(id, name) {
    nameProduct.value = name;
    editId = id;
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = nameProduct.value.trim();
    if (!name) return;

    if (editId) {
        updateProduct(editId, name);
        editId = null;
    } else {
        createProduct(name);
    }
});

getProduct()