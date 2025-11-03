function calcular() {
  const ingresos = parseFloat(document.getElementById("ingresos").value) || 0;
  const costos = parseFloat(document.getElementById("costos").value) || 0;
  const fijos = parseFloat(document.getElementById("fijos").value) || 0;
  const otros = parseFloat(document.getElementById("otros").value) || 0;

  const ingresosMensuales = ingresos;
  const utilidadBruta = ingresosMensuales - costos;
  const utilidadNeta = utilidadBruta - fijos - otros;
  const utilidadAnual = utilidadNeta * 12;

  // 🟡 Validaciones y mensajes según los casos
  if (ingresos <= 0) {
    alert("⚠️ El valor de ingresos no puede ser cero o negativo. Ingresa una cifra válida.");
    return;
  }

  if (utilidadNeta < 0) {
    alert("📉 Atención: tu utilidad neta es negativa. Estás generando pérdidas.");
  } else if (utilidadNeta === 0) {
    alert("😐 Tu utilidad neta es cero. No hay ganancias ni pérdidas.");
  } else {
    console.log("✅ La empresa genera utilidad positiva.");
  }

  const resultados = `
    <p>📈 Utilidad bruta: <b>$${utilidadBruta.toLocaleString()}</b></p>
    <p>📉 Utilidad neta: <b>$${utilidadNeta.toLocaleString()}</b></p>
    <p>🏦 Utilidad neta anual: <b>$${utilidadAnual.toLocaleString()}</b></p>`;
      // Evento para reiniciar el formulario
document.getElementById("nuevoPresupuesto").addEventListener("click", () => {
  // Limpia todos los campos
  document.getElementById("ingresos").value = "";
  document.getElementById("costos").value = "";
  document.getElementById("fijos").value = "";
  document.getElementById("otros").value = "";
  document.getElementById("otros").value = "";
  document.getElementById("esenciales").value = "";
  document.getElementById("complementarios").value = "";
  document.getElementById("ocasionales").value = "";

  // Oculta los resultados y vuelve arriba al formulario
  document.querySelector(".resultado-final").style.display = "none";
  window.scrollTo({ top: 0, behavior: "smooth" });
});

  document.getElementById("resultados").innerHTML = resultados;

  mostrarGrafico();
}

function mostrarGrafico() {
  const esenciales = parseFloat(document.getElementById("esenciales").value) || 0;
  const complementarios = parseFloat(document.getElementById("complementarios").value) || 0;
  const ocasionales = parseFloat(document.getElementById("ocasionales").value) || 0;

  const ctx = document.getElementById("graficoVentas").getContext("2d");

  new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Esenciales", "Complementarios", "Ocasionales"],
      datasets: [{
        data: [esenciales, complementarios, ocasionales],
        backgroundColor: ["#0099cc", "#33cc99", "#ffcc00"]
      }]
    },
    options: {
      plugins: {
        legend: { position: "bottom" },
        title: {
          display: true,
          text: "Distribución de Ventas por Tipo de Producto"
        }
      }
    }
    
  });
}

