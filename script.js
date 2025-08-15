const DATA_URL = "data.json";

const container = document.getElementById("container");

function showData(dataArray) {
  
  container.innerHTML = "";

  for (const item of dataArray) {
    const p = document.createElement("p");
    p.textContent = `${item.name} ${item.lastname}`;
    container.appendChild(p);
  }
}

async function loadStudents() {
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} - ${response.statusText}`);
    }

    const data = await response.json();
    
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

loadStudents();