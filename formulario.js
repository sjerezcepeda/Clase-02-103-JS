// // asi se hace un arreglo
// let frutas = ["manzana", "Pera"];
// // asi se agrega un nuevo objeto al final del arreglo
// frutas.push("Naranja");
// console.log(frutas);

// // asi se agrega un nuevo objeto al principio del arreglo
// let verduras = ["Apio", "Lechuga"];

// verduras.unshift("Repollo");
// console.log(verduras);

// // esta variable constante esta guardando mensajes para mostrar
// // const mensaje = document.getElementById("mensaje");

// // mensaje.innerHTML = "<h1>Bienvenido al Curso Frontend</h1>";

// // const mensaje = document.getElementById("mensaje");
// // // backstick se hace con alt + 96
// // mensaje.innerHTML = `
// // <h2>Datos del Profesor</h2>
// // <p>Nombre: Eric Railef</p>
// // <p>Carrera: Ingenieria en Informática - Profe de Matemáticas</p>
  
// // `;

const btnValidar = document.getElementById("btnValidar");

const contenedorErrores = document.getElementById("errores");

btnValidar.addEventListener("click", () => {

  contenedorErrores.innerHTML = "";

  const nombre = document.getElementById("nombre").value.trim();

  const correo = document.getElementById("correo").value.trim();

  const carrera = document.getElementById("carrera").value;

  const semestre = document.getElementById("semestre").value;

  const promedio = document.getElementById("promedio").value;

  const fechaNacimiento = document.getElementById("fechaNacimiento").value;

  let errores = [];

//   Validaciones

if(nombre === ""){
    errores.push("Debes ingresar el nombre");
}
const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if(correo ===""){
    errores.push("Debes ingresar un correo electronico");
}else if(!regexCorreo.test(correo)){
    errores.push("El correo electronico no es valido")
}

if(carrera ===""){
    errores.push("Debes seleccionar una carrera");
}

if(semestre ===""){
    errores.push("Debes ingresar un semestre");
}

if(promedio ===""){
    errores.push("Debes ingresar un promedio");
}else if(parseFloat(promedio) < 1 || parseFloat(promedio) >7){
    errores.push("El promedio debe estar entre el 1.0 y 7.0");
}

if(fechaNacimiento === ""){
    errores.push("Debes ingresar una fecha");
}

if(errores.length  > 0){
    contenedorErrores.innerHTML = `
    <ul>
        ${errores.map( error => `<li> ${error}</li>`).join("")}
    </ul>
    `;

    return;
 
}
// crear un objeto

const alumno = {
    nombre,
    correo,
    carrera,
    semestre,
    promedio,
    fechaNacimiento
};

localStorage.setItem(
    "alumno",
    JSON.stringify(alumno)
);
window.location.href = "perfil.html";


});


