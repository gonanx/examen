const form = document.getElementById("contactForm");
const resultado = document.getElementById("resultado");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;

    resultado.innerHTML = `
        <h3>Datos ingresados:</h3>
        <p><strong>Nombre:</strong> ${nombre}</p>
        <p><strong>Email:</strong> ${email}</p>
    `;
});

resetBtn.addEventListener("click", function () {
    form.reset();
    resultado.innerHTML = "";
});
