function login() {
    let user = document.getElementById("user").value;

    if (user) {
        localStorage.setItem("usuario", user);
        window.location.href = "/index.html";
    }
}
function validarSesion() {
    let user = localStorage.getItem("usuario");

    if (!user) {
        window.location.href = "/login.html";
    } else {
        document.getElementById("nombreUsuario").innerText = user;
    }
}
validarSesion();
