const API_USERS = "http://localhost:3001/users";

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
        const role = document.getElementById("role").value;

        if (!email || !password) {
            alert("Todos los campos son obligatorios");
            return;
        }

        // Verificar si ya existe
        const res = await fetch(`${API_USERS}?email=${email}`);
        const users = await res.json();

        if (users.length > 0) {
            alert("El usuario ya existe");
            return;
        }

        // Crear usuario
        await fetch(API_USERS, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password, role })
        });

        alert("Usuario registrado correctamente");

        registerForm.reset();
    });
}



// LOGIN

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value.trim();

        const res = await fetch(
            `${API_USERS}?email=${email}&password=${password}`
        );
        const users = await res.json();

        if (users.length === 0) {
            alert("Credenciales incorrectas");
            return;
        }

        // 👇 PRIMERO se crea la variable
        const user = users[0];

        // 👇 LUEGO se usa
        localStorage.setItem("authUser", JSON.stringify(user));

        if (user.role === "admin") {
            window.location.href = "./pages/admin.html";
        } else {
            window.location.href = "./pages/user.html";
        }

    });
}


// LocalStorage



const authUser = JSON.parse(localStorage.getItem("authUser"));

if (authUser) {
    console.log("Usuario logueado:", authUser.email);
}

// -------------------- PROTECCIÓN DE RUTAS --------------------

const path = window.location.pathname;

// PROTEGER ADMIN
if (path.includes("/pages/admin.html")) {
    if (!authUser || authUser.role !== "admin") {
        alert("Acceso denegado");
        window.location.href = "../index.html";
    }
}

// PROTEGER USER
if (path.includes("/pages/user.html")) {
    if (!authUser) {
        window.location.href = "../index.html";
    }
}

function logout() {
    localStorage.removeItem("authUser");
    window.location.href = "../index.html";
}

