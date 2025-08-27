const imagenPerfil = document.getElementById("imagen")
const nombreEmpleado = document.getElementById("nombre");
const puestoEmpleado = document.getElementById("puesto");

const urlEmpleados = "http://localhost:8080/empleados";


fetch(urlEmpleados)
.then(res=>res.json())
.then(data =>{
    
    console.log(data);
    console.log("empleado 3: ", data[3].imagenPerfil);

    //random sobre los empleados existentes
    let randomEmpleado = Math.floor(Math.random() * data.length);

    console.log("el ganador es: ", data[randomEmpleado]); //data[indice del ganador]

    imagenPerfil.src = `images/${data[randomEmpleado].imagenPerfil}`; //string literal => "images/JLuis_Cantero.png"
    nombreEmpleado.innerText = data[randomEmpleado].nombreEmpleado;
    puestoEmpleado.innerText = data[randomEmpleado].puesto;

})
.catch(err => console.log(err));