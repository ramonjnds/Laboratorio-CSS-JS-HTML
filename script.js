const primerEncabezado = document.getElementById('red');
primerEncabezado.textContent = 'Adiós';

const encabezadoNaranja = document.getElementById('orange');
encabezadoNaranja.style.color = 'orange';

const encabezadoClickeable = document.getElementById('clickable');
encabezadoClickeable.addEventListener('click', () => {
  encabezadoClickeable.style.color = 'brown';
});
