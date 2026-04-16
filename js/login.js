function login() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const mensaje = document.getElementById("mensaje");

  if (email === "" || password === "") {
    mostrarMensaje(mensaje, "Por favor completa todos los campos.", "error");
    return;
  }

  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  const usuarioEncontrado = usuarios.find(
    u => u.email === email && u.password === password
  );

  if (usuarioEncontrado) {
    localStorage.setItem("sesionActiva", JSON.stringify(usuarioEncontrado));
    mostrarMensaje(mensaje, "Bienvenido " + usuarioEncontrado.nombre + "...", "exito");
    setTimeout(() => { window.location.href = "index.html"; }, 1000);
  } else {
    mostrarMensaje(mensaje, "Correo o contraseña incorrectos.", "error");
  }
}

function mostrarMensaje(el, texto, tipo) {
  el.textContent = texto;
  el.className = `visible ${tipo}`;
}

// Permitir login con Enter
document.addEventListener("keydown", e => {
  if (e.key === "Enter") login();
});
