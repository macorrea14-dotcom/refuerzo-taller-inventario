function guardarUsuario() {
  let id = document.getElementById("id").value;
  let nombre = document.getElementById("nombre").value;

  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  if (nombre === "" || email === "" || password === "") {
    alert("Todos los campos son obligatorios");
    return;
  }
  if (id === "") {
    usuarios.push({
      id: Date.now(),
      nombre: nombre,
      email: email,
      password: password,
    });
  } else {
    usuarios = usuarios.map((u) => {
      if (u.id == id) {
        return {
          id: Number(id),
          nombre: nombre,
          email: email,
          password: password,
        };
      }
      return u;
    });
  }
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  limpiarFormulario();
  mostrarUsuarios();
}
function mostrarUsuarios() {
  let lista = document.getElementById("listaUsuarios");
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  lista.innerHTML = "";
  usuarios.forEach((u) => {
    let li = document.createElement("li");
    li.innerHTML = `
${u.nombre} - ${u.email}
<button onclick="editarUsuario(${u.id})">Editar</button>
<button onclick="eliminarUsuario(${u.id})">Eliminar</button>
`;
    lista.appendChild(li);
  });
}

function editarUsuario(id) {
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  let usuario = usuarios.find((u) => u.id == id);
  document.getElementById("id").value = usuario.id;
  document.getElementById("nombre").value = usuario.nombre;
  document.getElementById("email").value = usuario.email;
  document.getElementById("password").value = usuario.password;
}
function eliminarUsuario(id) {
  if (!confirm("¿Eliminar usuario?")) return;
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  usuarios = usuarios.filter((u) => u.id != id);
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  mostrarUsuarios();
}
function limpiarFormulario() {
  document.getElementById("id").value = "";
  document.getElementById("nombre").value = "";
  document.getElementById("email").value = "";
  document.getElementById("password").value = "";
}
mostrarUsuarios();
