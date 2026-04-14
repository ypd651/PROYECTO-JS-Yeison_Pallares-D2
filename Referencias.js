const form = document.getElementById("formReferencias");
const listaDiv = document.getElementById("listaReferencias");

// Etiquetas legibles para el tipo de proyecto
const tipoLabel = {
  academico: "Académico",
  personal: "Personal",
  laboral: "Laboral",
  investigacion: "Investigación",
  otro: "Otro"
};

// Renderiza la lista de referencias guardadas
function renderizarLista() {
  const referencias = JSON.parse(localStorage.getItem("referencias")) || [];

  if (referencias.length === 0) {
    listaDiv.innerHTML = "<p class='ref-empty'>Aún no hay referencias guardadas.</p>";
    return;
  }

  let html = "<h3>Referencias guardadas</h3>";
  referencias.forEach(ref => {
    html += `
      <div class="ref-item">
        <strong>${ref.nombre}</strong>
        <span>Tipo: ${tipoLabel[ref.tipo] || ref.tipo}</span>
        <p>${ref.descripcion}</p>
      </div>
    `;
  });

  listaDiv.innerHTML = html;
}

// Guarda una nueva referencia
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const tipo = document.getElementById("tipo").value.trim();
  const nombre = document.getElementById("nombreReferencia").value.trim();
  const descripcion = document.getElementById("descripcion").value.trim();

  if (!tipo || !nombre || !descripcion) {
    alert("Por favor completa todos los campos.");
    return;
  }

  const referencias = JSON.parse(localStorage.getItem("referencias")) || [];

  referencias.push({
    id: Date.now(),
    tipo,
    nombre,
    descripcion
  });

  localStorage.setItem("referencias", JSON.stringify(referencias));

  form.reset();
  renderizarLista();
  alert("Referencia guardada correctamente.");
});

// Mostrar lista al cargar la página
renderizarLista();
