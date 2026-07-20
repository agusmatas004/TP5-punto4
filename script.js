const miRelojHora = document.getElementById('miRelojHora');
const miRelojPeriodo = document.getElementById('miRelojPeriodo');
const miRelojSegundos = document.getElementById('miRelojSegundos');

function mostrarReloj() {
  const fechaAhora = new Date();
  let hora = fechaAhora.getHours();
  const minuto = fechaAhora.getMinutes();
  const segundo = fechaAhora.getSeconds();
  const esPeriodoPM = hora >= 12;

  const hora12 = hora % 12 || 12;
  const horaTexto = String(hora12).padStart(2, '0');
  const minutoTexto = String(minuto).padStart(2, '0');
  const segundoTexto = String(segundo).padStart(2, '0');
  const textoPeriodo = esPeriodoPM ? 'PM' : 'AM';

  miRelojHora.textContent = `${horaTexto} : ${minutoTexto} :`;
  miRelojPeriodo.textContent = textoPeriodo;
  miRelojSegundos.textContent = segundoTexto;
}

mostrarReloj();
setInterval(mostrarReloj, 1000);
