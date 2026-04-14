document.addEventListener("DOMContentLoaded", function () {
  const calendarEl = document.getElementById("calendar");

  // Etiquetas de complejidad para mostrar en el modal
  const complejidadLabel = {
    "#e53935": "Alta",
    "#fb8c00": "Media-Alta",
    "#fdd835": "Media",
    "#43a047": "Baja",
    "#1e88e5": "Muy baja"
  };

  // Convierte las tareas de localStorage al formato de FullCalendar
  function obtenerEventos() {
    const tareas = JSON.parse(localStorage.getItem("tareas")) || [];

    return tareas.map(t => ({
      id: String(t.id),
      title: t.titulo,
      date: t.fecha,
      backgroundColor: t.color || "#607d8b",
      borderColor: t.color || "#607d8b",
      textColor: t.color === "#fdd835" ? "#333" : "#fff",
      extendedProps: {
        referenciaNombre: t.referenciaNombre || "Sin referencia",
        descripcion: t.descripcion || "",
        color: t.color
      }
    }));
  }

  // Inicializar FullCalendar
  const calendar = new FullCalendar.Calendar(calendarEl, {
    initialView: "dayGridMonth",
    locale: "es",
    height: "auto",
    headerToolbar: {
      left: "prev,next today",
      center: "title",
      right: "dayGridMonth,listMonth"
    },
    events: obtenerEventos(),
    eventClick: function (info) {
      const { title, startStr, extendedProps } = info.event;
      const { referenciaNombre, descripcion, color } = extendedProps;

      // Formatear fecha
      const [anio, mes, dia] = startStr.split("T")[0].split("-");
      const meses = ["Enero","Febrero","Marzo","Abril","Mayo","Junio",
                     "Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
      const fechaFormateada = `${parseInt(dia)} de ${meses[parseInt(mes)-1]} de ${anio}`;

      // Llenar modal
      document.getElementById("modal-titulo").textContent = title;
      document.getElementById("modal-fecha").textContent = `📅 Fecha: ${fechaFormateada}`;
      document.getElementById("modal-referencia").textContent = `📁 Referencia: ${referenciaNombre}`;
      document.getElementById("modal-descripcion").textContent = descripcion
        ? `📝 ${descripcion}`
        : "";
      document.getElementById("modal-color-bar").style.backgroundColor = color || "#607d8b";

      document.getElementById("modal").classList.remove("oculto");
    }
  });

  calendar.render();

  // Cerrar modal
  document.getElementById("btnCerrarModal").addEventListener("click", () => {
    document.getElementById("modal").classList.add("oculto");
  });

  document.getElementById("modal").addEventListener("click", (e) => {
    if (e.target === document.getElementById("modal")) {
      document.getElementById("modal").classList.add("oculto");
    }
  });
});
