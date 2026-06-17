// Seleccionar elementos del DOM
const inputNombre = document.querySelector('#nombre');
const inputApellido = document.querySelector('#apellido');
const btnAgregar = document.querySelector('#btnAgregar');
const mensaje = document.querySelector('#mensaje');
const listaVisual = document.querySelector('#listaVisual');

const btnJSON = document.querySelector('#btnJSON');
const btnLimpiarJSON = document.querySelector('#btnLimpiarJSON');
const resultadoJSON = document.querySelector('#resultadoJSON');

const inputBusqueda = document.querySelector('#busqueda');
const btnBuscar = document.querySelector('#btnBuscar');
const resultadoBusqueda = document.querySelector('#resultadoBusqueda');

const listaEmpleados = [];

btnAgregar.addEventListener('click', () => {
  const nombre = inputNombre.value.trim();
  const apellido = inputApellido.value.trim();

  if (nombre === '' || apellido === '') {
    mostrarMensaje('Advertencia: nombre y apellido no pueden estar vacíos.', 'advertencia');
    return;
  }

  const empleado = {
    nombre: nombre,
    apellido: apellido,
    saludar() {
      console.log(`Hola, soy ${this.nombre} ${this.apellido}`);
    }
  };

  listaEmpleados.push(empleado);
  empleado.saludar(); 

  mostrarMensaje(`Empleado ${nombre} ${apellido} agregado correctamente.`, 'exito');
  actualizarListaVisual();

  inputNombre.value = '';
  inputApellido.value = '';
});


function mostrarMensaje(texto, clase) {
  mensaje.textContent = texto;
  mensaje.className = '';
  mensaje.classList.add(clase);
}

function actualizarListaVisual() {
  listaVisual.innerHTML = '';
  listaEmpleados.forEach(emp => {
    const li = document.createElement('li');
    li.textContent = `${emp.nombre} ${emp.apellido}`;
    listaVisual.appendChild(li);
  });
}

btnJSON.addEventListener('click', () => {
  if (listaEmpleados.length === 0) {
    resultadoJSON.style.display = 'block';
    resultadoJSON.textContent = 'No hay empleados para mostrar.';
    return;
  }

  
  const soloDatos = listaEmpleados.map(emp => ({
    nombre: emp.nombre,
    apellido: emp.apellido
  }));

  const listaJSON = JSON.stringify(soloDatos, null, 2);
  resultadoJSON.style.display = 'block';
  resultadoJSON.textContent = listaJSON;
  console.log(listaJSON);
});

btnLimpiarJSON.addEventListener('click', () => {
  resultadoJSON.style.display = 'none';
  resultadoJSON.textContent = '';
});

btnBuscar.addEventListener('click', () => {
  const nombreBuscado = inputBusqueda.value.trim().toLowerCase();

  if (nombreBuscado === '') {
    resultadoBusqueda.textContent = 'Escribe un nombre para buscar.';
    resultadoBusqueda.className = 'advertencia';
    return;
  }

  const empleadoEncontrado = listaEmpleados.find(
    emp => emp.nombre.toLowerCase() === nombreBuscado
  );

  if (empleadoEncontrado) {
    resultadoBusqueda.textContent = `Encontrado: ${empleadoEncontrado.nombre} ${empleadoEncontrado.apellido}`;
    resultadoBusqueda.className = 'exito';

    const posicion = listaEmpleados.indexOf(empleadoEncontrado);
    console.log(`Posición en el arreglo: ${posicion}`);
  } else {
    resultadoBusqueda.textContent = `No se encontró ningún empleado llamado "${inputBusqueda.value}".`;
    resultadoBusqueda.className = 'no-encontrado';
  }
});