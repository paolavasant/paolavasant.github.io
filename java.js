document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("toggle-projects-btn");
  const projectGrid = document.querySelector(".project-grid");

  toggleBtn.addEventListener("click", (e) => {
    e.preventDefault(); // Evita comportamientos extraños si el botón fuera un enlace
    
    projectGrid.classList.toggle("show-all");

    // Cambiar el texto del botón dependiendo del estado
    if (projectGrid.classList.contains("show-all")) {
      toggleBtn.textContent = "Ver menos";
    } else {
      toggleBtn.textContent = "Ver todos los proyectos";
      
      // Opcional: hacer un pequeño scroll hacia arriba de la sección si se ocultan
      document.getElementById("work").scrollIntoView({ behavior: 'smooth' });
    }
  });
});