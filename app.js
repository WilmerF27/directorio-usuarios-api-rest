const API_URL = "https://jsonplaceholder.typicode.com/users";

const buscadorEl = document.getElementById("buscador");
const btnRecargarEl = document.getElementById("btnRecargar");
const estadoEl = document.getElementById("estado");
const listaUsuariosEl = document.getElementById("listaUsuarios");

let usuariosGuardados = [];
let controladorPeticion = null;

function actualizarEstado(mensaje, estado = "info") {
estadoEl.textContent = mensaje;
estadoEl.className = "text-sm";

const estilos = {
loading: "text-amber-400",
error: "text-rose-400",
info: "text-slate-400",
};

estadoEl.classList.add(estilos[estado] || estilos.info);
}

function pintarUsuarios(usuarios) {
listaUsuariosEl.innerHTML = "";

if (usuarios.length === 0) {
actualizarEstado("No hay usuarios que coincidan con ese filtro.", "info");
return;
}

actualizarEstado(`Mostrando ${usuarios.length} usuario(s).`, "info");

usuarios.forEach((usuario) => {
const tarjeta = document.createElement("article");
tarjeta.className ="rounded-xl bg-slate-900 border border-slate-800 p-4 space-y-1 cursor-pointer";

tarjeta.innerHTML = `
  <h2 class="font-semibold text-base text-white">${usuario.name}</h2>
  <p class="text-xs text-sky-400">${usuario.email}</p>
  <p class="text-xs text-slate-400">Ciudad: ${usuario.address.city}</p>
  <p class="text-xs text-slate-400">Empresa: ${usuario.company.name}</p>
  <div class="detalles-extra hidden mt-2 pt-2 border-t border-slate-700 text-xs text-slate-300 space-y-1">
  <p>Teléfono: ${usuario.phone}</p>
  <p>Sitio web: ${usuario.website}</p>
  <p>Dirección: ${usuario.address.street}, ${usuario.address.city}</p>
`;

tarjeta.addEventListener("click", () =>{
   const detallesEl = tarjeta.querySelector(".detalles-extra");
   detallesEl.classList.toggle("hidden");
})

listaUsuariosEl.appendChild(tarjeta);
});
}

async function obtenerUsuarios() {
  if(controladorPeticion){
    controladorPeticion.abort();
  }

  controladorPeticion = new AbortController();
  const{ signal } = controladorPeticion;

actualizarEstado("Cargando usuarios desde la API...", "loading");
listaUsuariosEl.innerHTML = "";

try {
const respuesta = await fetch(API_URL, { signal });
if (!respuesta.ok) {
  throw new Error(`Error HTTP ${respuesta.status}`);
}

const datos = await respuesta.json();
usuariosGuardados = datos;
aplicarFiltro();
} catch (error) {
  if(error.name === "AbortError"){
    return;
  }
console.error("Error en fetch:", error);
actualizarEstado( "Ocurrió un problema al consultar la API. Revisa tu conexión o intenta recargar.",
   "error "
);
}
}

buscadorEl.addEventListener("input", aplicarFiltro);

function aplicarFiltro() {
  const consulta = buscadorEl.value.trim(). toLowerCase();

  const filtrados = usuariosGuardados.filter((usuario) => {
    const porNombre = usuario.name.toLowerCase().includes(consulta);
    const porCiudad = usuario.address.city.toLowerCase().includes(consulta);
    return porNombre || porCiudad;
  });

  pintarUsuarios(filtrados);
}

btnRecargarEl.addEventListener("click", obtenerUsuarios);

obtenerUsuarios();