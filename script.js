function toggleMenu() {
  const sidebar = document.getElementById("sidebar");
  const arrow = document.querySelector(".arrow");
  sidebar.classList.toggle("active");
  arrow.classList.toggle("rotate");
}

// Cerrar el menú si se hace clic fuera
document.addEventListener("click", function(event) {
  const sidebar = document.getElementById("sidebar");
  const menuHeader = document.querySelector(".menu-header");
  const arrow = document.querySelector(".arrow");

  if (
    !sidebar.contains(event.target) &&
    !menuHeader.contains(event.target)
  ) {
    sidebar.classList.remove("active");
    arrow.classList.remove("rotate");
  }
});
