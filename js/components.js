function loadComponent(elementId, filePath) {
  const element = document.getElementById(elementId);
  if (!element) return; // Salir si el elemento no existe

  fetch(filePath)
    .then(response => response.text())
    .then(data => {
      element.innerHTML = data;
    })
    .catch(error => console.error('Error al cargar el componente:', error));
}

// Ejecutar las cargas cuando el documento esté listo
document.addEventListener('DOMContentLoaded', () => {
    loadComponent('navbar-placeholder', 'nav.html');
    loadComponent('footer-placeholder', 'footer.html');
});