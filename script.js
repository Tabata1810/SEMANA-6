const form = document.getElementById('mainForm');
const inputs = document.querySelectorAll('input');
const btn = document.getElementById('submitBtn');

// Objeto para rastrear si cada campo es válido
const validacion = {
    userName: false,
    userEmail: false,
    userPass: false,
    userCheck: false,
    userAge: false
};

const comprobarInputs = (e) => {
    const inputId = e.target.id;
    const valor = e.target.value;
    const msg = document.getElementById('m-' + inputId.slice(4).toLowerCase());

    switch (inputId) {
        case "userName":
            validacion.userName = valor.length >= 3;
            break;
        case "userEmail":
            validacion.userEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
            break;
        case "userPass":
            validacion.userPass = /^(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/.test(valor);
            break;
        case "userCheck":
            const p1 = document.getElementById('userPass').value;
            validacion.userCheck = (valor === p1 && valor !== "");
            break;
        case "userAge":
            validacion.userAge = parseInt(valor) >= 18;
            break;
    }

    // Aplicar estilos visuales
    if (validacion[inputId]) {
        e.target.classList.add('success-border');
        e.target.classList.remove('error-border');
        msg.style.display = 'none';
    } else {
        e.target.classList.add('error-border');
        e.target.classList.remove('success-border');
        msg.style.display = 'block';
    }

    // Habilitar botón si todos en el objeto 'validacion' son true
    const todoValido = Object.values(validacion).every(v => v === true);
    btn.disabled = !todoValido;
};

// Agregar el evento a cada input
inputs.forEach(input => {
    input.addEventListener('keyup', comprobarInputs);
    input.addEventListener('blur', comprobarInputs);
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("✅ Registro completado exitosamente");
});