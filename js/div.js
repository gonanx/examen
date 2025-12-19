document.getElementById("toggleBtn").addEventListener("click", function () {
    const actorList = document.querySelector(".actor_list");

    actorList.classList.toggle("oculto");

    if (actorList.classList.contains("oculto")) {
        this.textContent = "Mostrar actores";
    } else {
        this.textContent = "Ocultar actores";
    }
});
