function guardarUsuario() {
  const id = document.getElementById("id").value;
  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const mensaje = document.getElementById("mensaje-registro");

  if (nombre === "" || email === "" || password === "") {
    mostrarMensaje(mensaje, "Todos los campos son obligatorios.", "error");
    return;
  }

  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  if (id === "") {
    // Verificar email duplicado
    const existe = usuarios.find(u => u.email === email);
    if (existe) {
      mostrarMensaje(mensaje, "Ya existe un usuario con ese email.", "error");
      return;
    }
    usuarios.push({
      id: Date.now(),
      nombre,
      email,
      password
    });
    mostrarMensaje(mensaje, "Usuario registrado correctamente.", "exito");
  } else {
    usuarios = usuarios.map(u => {
      if (u.id == id) {
        return { id: Number(id), nombre, email, password };
      }
      return u;
    });
    mostrarMensaje(mensaje, "Usuario actualizado correctamente.", "exito");
  }

  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  limpiarFormulario();
  mostrarUsuarios();
}

function mostrarUsuarios() {
  const lista = document.getElementById("listaUsuarios");
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  if (usuarios.length === 0) {
    lista.innerHTML = "<p style='color:var(--text-muted); font-size:0.85rem;'>No hay usuarios registrados.</p>";
    return;
  }

  lista.innerHTML = "";
  usuarios.forEach(u => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${u.nombre} — ${u.email}</span>
      <button onclick="editarUsuario(${u.id})" style="width:auto; padding:0.35rem 0.75rem; font-size:0.78rem;">Editar</button>
      <button onclick="eliminarUsuario(${u.id})" style="width:auto; padding:0.35rem 0.75rem; font-size:0.78rem; background:transparent; border:1px solid var(--danger); color:var(--danger);">Eliminar</button>
    `;
    lista.appendChild(li);
  });
}

function editarUsuario(id) {
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  const usuario = usuarios.find(u => u.id == id);
  if (!usuario) return;
  document.getElementById("id").value = usuario.id;
  document.getElementById("nombre").value = usuario.nombre;
  document.getElementById("email").value = usuario.email;
  document.getElementById("password").value = usuario.password;
}

function eliminarUsuario(id) {
  if (!confirm("¿Eliminar este usuario?")) return;
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  usuarios = usuarios.filter(u => u.id != id);
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  mostrarUsuarios();
}

function limpiarFormulario() {
  document.getElementById("id").value = "";
  document.getElementById("nombre").value = "";
  document.getElementById("email").value = "";
  document.getElementById("password").value = "";
}

function mostrarMensaje(el, texto, tipo) {
  el.textContent = texto;
  el.className = `visible ${tipo}`;
  setTimeout(() => { el.className = ""; el.textContent = ""; }, 3000);
}

mostrarUsuarios();
