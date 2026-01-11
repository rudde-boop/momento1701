const usuarioCorrecto = "ruddexy";
const contrasenaCorrecta = "1234";

let intentos = 0;
const maxIntentos = 3;

const inputUsuario = document.getElementById("usuario");
const inputContrasena = document.getElementById("contrasena");
const boton = document.getElementById("btnIngresar");
const resultado = document.getElementById("resultado");


boton.addEventListener("click", function () {


    let usuario = inputUsuario.value;
    let contrasena = inputContrasena.value;

    if (intentos >= maxIntentos) {
        resultado.textContent = " Usuario bloqueado. Ha superado el número de intentos.";
        return;
    }

    if (usuario === usuarioCorrecto && contrasena === contrasenaCorrecta) {
        resultado.textContent = "Bienvenido al sistema";
    } else {
        intentos++;
        if (intentos < maxIntentos) {
            resultado.textContent = ` Datos incorrectos. Intento ${intentos} de 3.`;
        } else {
            resultado.textContent = " Usuario bloqueado. Ha superado el número de intentos.";
        }
    }
});
