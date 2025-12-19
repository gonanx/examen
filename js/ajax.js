document.getElementById("loadBtn").addEventListener("click", loadCountries);

function loadCountries() {
    console.log("Botón clicado"); // Para verificar que funciona

    fetch("https://restcountries.com/v3.1/all?fields=name,flags")
        .then(response => response.json())
        .then(data => {
            const container = document.getElementById("countriesContainer");
            container.innerHTML = "";

            data.forEach(country => {
                const card = document.createElement("div");
                card.classList.add("country-card");

                card.innerHTML = `
                    <img src="${country.flags.svg}" alt="Bandera de ${country.name.common}">
                    <h3>${country.name.common}</h3>
                `;

                container.appendChild(card);
            });
        })
        .catch(error => console.error("Error al cargar países:", error));
}
