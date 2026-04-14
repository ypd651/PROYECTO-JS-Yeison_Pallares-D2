# 📚 CampusBuild

**CampusBuild** es una aplicación web enfocada en la gestión de tareas y actividades académicas, permitiendo organizarlas en un calendario y asociarlas con referencias obligatorias.

---

## 🚀 Características principales

* ✅ Creación de tareas académicas
* ✅ Sistema de **referencias obligatorias**
* ✅ Integración con calendario
* ✅ Almacenamiento en **localStorage** (sin base de datos)
* ✅ Interfaz modular (Inicio, Referencias, Tareas, Calendario)
* ✅ Selección de fecha personalizada (día, mes, año)
* ✅ Clasificación por colores según importancia

---

## 🧩 Estructura del proyecto

```
/CampusBuild
│
├── Inicio.html
├── Referencias.html
├── Tareas.html
├── Calendario.html
│
├── css/
│   ├── style.css
│   ├── Referencias.css
│   ├── Tareas.css
│   └── Calendario.css
│
├── js/
│   ├── Referencias.js
│   ├── Tareas.js
│   └── Calendario.js
│
└── README.md
```

---

## ⚙️ Cómo funciona

### 🔹 1. Crear referencias

El usuario debe crear primero una referencia desde el módulo de **Referencias**.

Estas se guardan en el navegador usando:

```js
localStorage.setItem("referencias", JSON.stringify(referencias));
```

---

### 🔹 2. Crear tareas

Al crear una tarea:

* Se debe seleccionar una referencia obligatoriamente
* Se asigna color según importancia
* Se selecciona fecha

Las tareas se almacenan en:

```js
localStorage.setItem("tareas", JSON.stringify(tareas));
```

---

### 🔹 3. Visualización en calendario

Las tareas creadas se pueden visualizar en el calendario según su fecha asignada.

---

## 🧠 Tecnologías utilizadas

* HTML5
* CSS3
* JavaScript (Vanilla JS)
* LocalStorage

---

## 📌 Reglas importantes del sistema

* ⚠️ No se puede crear una tarea sin referencia
* ⚠️ Los datos no se sincronizan en la nube (solo navegador)
* ⚠️ Si se borra el almacenamiento del navegador, se pierden los datos

---

## 🎯 Objetivo del proyecto

Facilitar la organización académica de estudiantes mediante una herramienta simple, visual y funcional que conecte tareas con sus respectivas referencias.

---

## 🔮 Posibles mejoras futuras

* 🔹 Edición y eliminación de tareas
* 🔹 Sincronización con base de datos
* 🔹 Sistema de usuarios/login
* 🔹 Notificaciones o recordatorios
* 🔹 Filtros por tipo de tarea o referencia

---

## 👨‍💻 Autor

Proyecto desarrollado como práctica académica para gestión de actividades escolares.

---

## 📄 Licencia

Este proyecto es de uso educativo y libre para modificación.
