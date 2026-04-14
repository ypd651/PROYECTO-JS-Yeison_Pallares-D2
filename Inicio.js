document.addEventListener("DOMContentLoaded", function () {
  const listaTareasDiv = document.getElementById("listaTareas");

  const complejidadLabel = {
    "#e53935": "Alta",
    "#fb8c00": "Media-Alta",
    "#fdd835": "Media",
    "#43a047": "Baja",
    "#1e88e5": "Muy baja"
  };

  function renderizarTareas() {
    const tareas = JSON.parse(localStorage.getItem("tareas")) || [];

    if (tareas.length === 0) {
      listaTareasDiv.innerHTML = `
        <div class="card">
          <p style="color:#888;">Aún no tienes tareas. <a href="AgregarTarea.html">Crea una aquí</a>.</p>
        </div>`;
      return;
    }

    // Ordenar por fecha
    tareas.sort((a, b) => new Date(a.fecha) - new Date(b.fecha));

    let html = "";
    const meses = ["Enero","Febrero","Marzo","Abril","Mayo","Junio",
                   "Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];

    tareas.forEach(t => {
      const [anio, mes, dia] = t.fecha.split("-");
      const fechaStr = `${parseInt(dia)} de ${meses[parseInt(mes)-1]} de ${anio}`;
      const nivel = complejidadLabel[t.color] || "—";
      const textColor = t.color === "#fdd835" ? "#333" : "#fff";

      html += `
        <div class="tarea-card" style="border-left: 5px solid ${t.color || '#607d8b'}">
          <div class="tarea-header" style="background:${t.color || '#607d8b'}; color:${textColor}">
            <strong>${t.titulo}</strong>
            <span class="nivel">${nivel}</span>
          </div>
          <div class="tarea-body">
            <p>📅 ${fechaStr}</p>
            <p>📁 ${t.referenciaNombre || "Sin referencia"}</p>
            ${t.descripcion ? `<p>📝 ${t.descripcion}</p>` : ""}
          </div>
        </div>`;
    });

    listaTareasDiv.innerHTML = html;
  }

  renderizarTareas();
});
