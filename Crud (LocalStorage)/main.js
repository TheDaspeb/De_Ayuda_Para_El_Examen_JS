// DOM

const form = document.getElementById('form');
const nameProduct = document.getElementById('name');
const list = document.getElementById('list');

// DATA

let items = JSON.parse(localStorage.getItem("items")) || [];
let editId = null;

function saveToLocalStorage() {
    localStorage.setItem("items", JSON.stringify(items));
}

function renderItems() {
    list.innerHTML = "";
    items.forEach(item => {
        const li = document.createElement("li");
        li.innerHTML = `
        ${item.name}
        <button onclick="editItem(${item.id})">Editar</button>
        <button onclick="deleteItem(${item.id})">Eliminar</button>
        `;
        list.appendChild(li); 
    });
}

// CREATE

form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (editId) {
        items = items.map(item =>
            item.id === editId ? { ...item, name: nameProduct.value } : item
        );
        editId = null;

    } else {
        const newItem = {
            id: Date.now(),
            name: nameProduct.value
        };
        items.push(newItem);
    }

    nameProduct.value = "";
    saveToLocalStorage();
    renderItems();
});

function editItem(id) {
    const item = items.find(item => item.id === id);
    nameProduct.value = item.name;
    editId = id;
}

function deleteItem(id) {
    items = items.filter(item => item.id !== id);
    saveToLocalStorage();
    renderItems();
}
