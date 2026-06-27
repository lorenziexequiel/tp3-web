const formPersona = document.getElementById("formPersona");
const tablaPersonas = document.getElementById("tablaPersonas");
const mensaje = document.getElementById("mensaje");

const personas = [];

function calcularIMC(peso, altura) {
  const imc = peso / (altura * altura);
  return imc.toFixed(2);
}

function mostrarPersonas() {
  tablaPersonas.innerHTML = "";

  personas.forEach(function (persona, indice) {
    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${persona.nombre}</td>
      <td>${persona.apellido}</td>
      <td>${persona.edad}</td>
      <td>${persona.altura} m</td>
      <td>${persona.peso} kg</td>
      <td>${calcularIMC(persona.peso, persona.altura)}</td>
      <td>
        <button class="btn-danger" onclick="eliminarPersona(${indice})">
          Quitar
        </button>
      </td>
    `;

    tablaPersonas.appendChild(fila);
  });
}

function eliminarPersona(indice) {
  personas.splice(indice, 1);
  mostrarPersonas();
}

formPersona.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const apellido = document.getElementById("apellido").value.trim();
  const edad = Number(document.getElementById("edad").value);
  const altura = Number(document.getElementById("altura").value);
  const peso = Number(document.getElementById("peso").value);

  if (nombre === "" || apellido === "" || edad <= 0 || altura <= 0 || peso <= 0) {
    mensaje.textContent = "Por favor, completá todos los campos correctamente.";
    return;
  }

  const nuevaPersona = {
    nombre: nombre,
    apellido: apellido,
    edad: edad,
    altura: altura,
    peso: peso
  };

  personas.push(nuevaPersona);

  mensaje.textContent = "";
  formPersona.reset();
  mostrarPersonas();
});
