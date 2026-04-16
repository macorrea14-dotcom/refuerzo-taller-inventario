const sesion = JSON.parse(localStorage.getItem("sesionActiva"));

if (!sesion) {
  window.location.href = "login.html";
} else {
  document.getElementById("bienvenida").textContent = "Bienvenido de nuevo, " + sesion.nombre;
}

function cerrarSesion() {
  localStorage.removeItem("sesionActiva");
  window.location.href = "login.html";
}
