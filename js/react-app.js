function calcularIMC(peso, altura) {
  var imc = peso / (altura * altura);
  return imc.toFixed(2);
}

var h = React.createElement;

function FormularioPersona(props) {
  var agregarPersona = props.agregarPersona;
  var _React$useState = React.useState({
      nombre: "",
      apellido: "",
      edad: "",
      altura: "",
      peso: "",
    }),
    formulario = _React$useState[0],
    setFormulario = _React$useState[1];

  var _React$useState2 = React.useState(""),
    mensaje = _React$useState2[0],
    setMensaje = _React$useState2[1];

  function manejarCambio(evento) {
    var name = evento.target.name;
    var value = evento.target.value;
    setFormulario(
      Object.assign(
        {},
        formulario,
        (function () {
          var o = {};
          o[name] = value;
          return o;
        })(),
      ),
    );
  }

  function manejarEnvio(evento) {
    evento.preventDefault();

    var nuevaPersona = {
      nombre: formulario.nombre.trim(),
      apellido: formulario.apellido.trim(),
      edad: Number(formulario.edad),
      altura: Number(formulario.altura),
      peso: Number(formulario.peso),
    };

    if (
      nuevaPersona.nombre === "" ||
      nuevaPersona.apellido === "" ||
      nuevaPersona.edad <= 0 ||
      nuevaPersona.altura <= 0 ||
      nuevaPersona.peso <= 0
    ) {
      setMensaje("Por favor, completá todos los campos correctamente.");
      return;
    }

    agregarPersona(nuevaPersona);

    setFormulario({
      nombre: "",
      apellido: "",
      edad: "",
      altura: "",
      peso: "",
    });

    setMensaje("");
  }

  return h(
    "section",
    { className: "panel" },
    h("h2", null, "Cargar persona"),
    h(
      "form",
      { className: "form-grid", onSubmit: manejarEnvio },
      h(
        "div",
        null,
        h("label", null, "Nombre"),
        h("input", {
          name: "nombre",
          type: "text",
          value: formulario.nombre,
          onChange: manejarCambio,
          required: true,
        }),
      ),
      h(
        "div",
        null,
        h("label", null, "Apellido"),
        h("input", {
          name: "apellido",
          type: "text",
          value: formulario.apellido,
          onChange: manejarCambio,
          required: true,
        }),
      ),
      h(
        "div",
        null,
        h("label", null, "Edad"),
        h("input", {
          name: "edad",
          type: "number",
          min: "1",
          value: formulario.edad,
          onChange: manejarCambio,
          required: true,
        }),
      ),
      h(
        "div",
        null,
        h("label", null, "Altura en metros"),
        h("input", {
          name: "altura",
          type: "number",
          min: "0.1",
          step: "0.01",
          placeholder: "Ej: 1.75",
          value: formulario.altura,
          onChange: manejarCambio,
          required: true,
        }),
      ),
      h(
        "div",
        null,
        h("label", null, "Peso en kg"),
        h("input", {
          name: "peso",
          type: "number",
          min: "1",
          step: "0.1",
          value: formulario.peso,
          onChange: manejarCambio,
          required: true,
        }),
      ),
      h("button", { type: "submit" }, "Agregar persona"),
    ),
    h("p", { className: "message" }, mensaje),
  );
}

function TablaPersonas(props) {
  var personas = props.personas;
  var eliminarPersona = props.eliminarPersona;

  return h(
    "section",
    { className: "table-wrapper" },
    h(
      "table",
      null,
      h(
        "thead",
        null,
        h(
          "tr",
          null,
          h("th", null, "Nombre"),
          h("th", null, "Apellido"),
          h("th", null, "Edad"),
          h("th", null, "Altura"),
          h("th", null, "Peso"),
          h("th", null, "IMC"),
          h("th", null, "Acción"),
        ),
      ),
      h(
        "tbody",
        null,
        personas.map(function (persona, indice) {
          return h(
            "tr",
            { key: indice },
            h("td", null, persona.nombre),
            h("td", null, persona.apellido),
            h("td", null, persona.edad),
            h("td", null, persona.altura + " m"),
            h("td", null, persona.peso + " kg"),
            h("td", null, calcularIMC(persona.peso, persona.altura)),
            h(
              "td",
              null,
              h(
                "button",
                {
                  className: "btn-danger",
                  onClick: function () {
                    eliminarPersona(indice);
                  },
                },
                "Quitar",
              ),
            ),
          );
        }),
      ),
    ),
  );
}

function App() {
  var _React$useState3 = React.useState([]),
    personas = _React$useState3[0],
    setPersonas = _React$useState3[1];

  function agregarPersona(persona) {
    setPersonas(personas.concat([persona]));
  }

  function eliminarPersona(indice) {
    var personasActualizadas = personas.filter(function (_, posicion) {
      return posicion !== indice;
    });
    setPersonas(personasActualizadas);
  }

  return h(
    React.Fragment,
    null,
    h(FormularioPersona, { agregarPersona: agregarPersona }),
    h(TablaPersonas, { personas: personas, eliminarPersona: eliminarPersona }),
  );
}

var root = ReactDOM.createRoot(document.getElementById("root"));
root.render(h(App));
