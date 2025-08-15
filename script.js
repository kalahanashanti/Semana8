// En este archivo no utilizamos el evento "DOMContentLoaded" porque el script se importa con "defer" en index.html.
// Eso garantiza que el DOM esté cargado cuando este archivo se ejecute.
// Más info => https://www.w3schools.com/tags/att_script_defer.asp

const DATA_URL = "json/data.json"; // URL con los datos a mostrar

const container = document.getElementById("container"); // Trae del DOM el div de id "container" para colocar allí la información

/**
 * Recibe por parámetro un array con los datos que se mostrarán en el DOM.
 * Por cada ítem del array crea un nuevo <p> con "name" y "lastname".
 */
function showData(dataArray) {
  // Limpiamos el contenedor por si se vuelve a llamar
  container.innerHTML = "";

  for (const item of dataArray) {
    const p = document.createElement("p");
    p.textContent = `${item.name} ${item.lastname}`;
    container.appendChild(p);
  }
}

/**
 * Carga los datos desde el JSON usando fetch y muestra los estudiantes.
 * Nota: para que fetch funcione sobre archivos locales, abrir el proyecto con Live Server.
 */
async function loadStudents() {
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} - ${response.statusText}`);
    }

    const data = await response.json();
    // El archivo tiene forma { id, course, teacherName, students: [...] }
    // pero si viniera un array simple, también lo contemplamos.
    if (Array.isArray(data?.students)) {
      showData(data.students);
    } else if (Array.isArray(data)) {
      showData(data);
    } else {
      throw new Error("Formato de JSON inesperado. Se esperaba 'students: []'.");
    }
  } catch (err) {
    console.error(err);
    container.innerHTML = `<p class="error">No se pudieron cargar los datos. ${err.message}</p>`;
  }
}

// Ejecutamos al cargar el script (gracias a defer)
loadStudents();
