const tecnologias = [
  {
    nombre: "HTML",
    tipo: "Frontend",
    nivel: 2,
    descripcion: "Define la estructura de una página web."
  },
  {
    nombre: "CSS",
    tipo: "Frontend",
    nivel: 3,
    descripcion: "Permite dar estilos y organizar elementos visualmente."
  },
  {
    nombre: "JavaScript",
    tipo: "Frontend",
    nivel: 4,
    descripcion: "Agrega interactividad y lógica a la página."
  },
  {
    nombre: "React",
    tipo: "Frontend",
    nivel: 5,
    descripcion: "Permite construir interfaces usando componentes."
  },
  {
    nombre: "Node.js",
    tipo: "Backend",
    nivel: 4,
    descripcion: "Permite ejecutar JavaScript del lado del servidor."
  },
  {
    nombre: "MongoDB",
    tipo: "Base de datos",
    nivel: 3,
    descripcion: "Base de datos NoSQL orientada a documentos."
  }
];

const contenedorTarjetas = document.getElementById("contenedorTarjetas");
const btnTodos = document.getElementById("btnTodos");
const btnFrontend = document.getElementById("btnFrontend");
const btnOrdenar = document.getElementById("btnOrdenar");
const btnResaltar = document.getElementById("btnResaltar");

let resaltarAvanzados = false;

function mostrarTarjetas(lista) {
  contenedorTarjetas.innerHTML = "";

  lista.forEach(function (tecnologia) {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("tech-card");

    if (resaltarAvanzados && tecnologia.nivel >= 4) {
      tarjeta.classList.add("highlight");
    }

    tarjeta.innerHTML = `
      <h3>${tecnologia.nombre}</h3>
      <p><strong>Tipo:</strong> ${tecnologia.tipo}</p>
      <p><strong>Nivel:</strong> ${tecnologia.nivel}</p>
      <p>${tecnologia.descripcion}</p>
    `;

    contenedorTarjetas.appendChild(tarjeta);
  });
}

btnTodos.addEventListener("click", function () {
  resaltarAvanzados = false;
  mostrarTarjetas(tecnologias);
});

btnFrontend.addEventListener("click", function () {
  const frontend = tecnologias.filter(function (tecnologia) {
    return tecnologia.tipo === "Frontend";
  });

  mostrarTarjetas(frontend);
});

btnOrdenar.addEventListener("click", function () {
  const ordenadas = [...tecnologias].sort(function (a, b) {
    return b.nivel - a.nivel;
  });

  mostrarTarjetas(ordenadas);
});

btnResaltar.addEventListener("click", function () {
  resaltarAvanzados = !resaltarAvanzados;
  mostrarTarjetas(tecnologias);
});

mostrarTarjetas(tecnologias);
