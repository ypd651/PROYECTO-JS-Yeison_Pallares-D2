const form = document.getElementById("formTarea");
const selectReferencia = document.getElementById("referencia");
const diaSelect = document.getElementById("dia");
const anioSelect = document.getElementById("anio");

// Carga referencias desde localStorage al select
function cargarReferencias() {
  const referencias = JSON.parse(localStorage.getItem("referencias")) || [];

  // Limpiar opciones anteriores excepto la primera
  selectReferencia.innerHTML = "<option value=''>Selecciona una referencia</option>";

  if (referencias.length === 0) {
    const opt = document.createElement("option");
    opt.disabled = true;
    opt.textContent = "— No hay referencias creadas aún —";
    selectReferencia.appendChild(opt);
    return;
  }

  referencias.forEach(ref => {
    const opt = document.createElement("option");
    opt.value = ref.id;
    // Mostrar: NombreRef (Tipo)
    const tipoLabel = {
      academico: "Académico",
      personal: "Personal",
      laboral: "Laboral",
      investigacion: "Investigación",
      otro: "Otro"
    };
    opt.textContent = `${ref.nombre} (${tipoLabel[ref.tipo] || ref.tipo})`;
    selectReferencia.appendChild(opt);
  });
}

// Rellena días 1-31
function llenarDias() {
  for (let i = 1; i <= 31; i++) {
    const opt = document.createElement("option");
    opt.value = String(i).padStart(2, "0");
    opt.textContent = i;
    diaSelect.appendChild(opt);
  }
}

// Rellena años desde el actual
function llenarAnios() {
  const anioActual = new Date().getFullYear();
  for (let i = anioActual; i <= anioActual + 9; i++) {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = i;
    anioSelect.appendChild(opt);
  }
}

// Inicialización
cargarReferencias();
llenarDias();
llenarAnios();

// Guardar tarea al enviar el formulario
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombreTarea = document.getElementById("nombreTarea").value.trim();
  const referenciaId = selectReferencia.value;
  const dia = document.getElementById("dia").value;
  const mes = document.getElementById("mes").value;
  const anio = document.getElementById("anio").value;
  const complejidad = document.getElementById("complejidad").value;
  const descripcion = document.getElementById("descripcionTarea").value.trim();

  // Validación de referencia obligatoria
  if (!referenciaId) {
    alert("La referencia es obligatoria. Por favor selecciona o crea una.");
    return;
  }

  // Validación de fecha completa
  if (!dia || !mes || !anio) {
    alert("Debes seleccionar una fecha completa.");
    return;
  }

  // Construir fecha en formato YYYY-MM-DD (requerido por FullCalendar)
  const fecha = `${anio}-${mes}-${dia}`;

  // Obtener nombre de la referencia para mostrar en el calendario
  const referencias = JSON.parse(localStorage.getItem("referencias")) || [];
  const refObj = referencias.find(r => r.id == referenciaId);
  const referenciaNombre = refObj ? refObj.nombre : "Sin referencia";

  // Guardar tarea
  const tareas = JSON.parse(localStorage.getItem("tareas")) || [];

  tareas.push({
    id: Date.now(),
    titulo: nombreTarea,
    referenciaId,
    referenciaNombre,
    fecha,
    color: complejidad,
    descripcion
  });

  localStorage.setItem("tareas", JSON.stringify(tareas));

  alert(`Tarea "${nombreTarea}" creada correctamente.`);
  form.reset();
  cargarReferencias(); // recarga por si acaso
});
