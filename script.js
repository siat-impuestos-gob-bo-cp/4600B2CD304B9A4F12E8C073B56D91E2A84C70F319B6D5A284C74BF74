// Oculta el aviso "¡Factura Válida!" a los 3 segundos, con fundido suave
setTimeout(() => {
  const toast = document.querySelector('.toast');
  if (toast) {
    toast.classList.add('hide');
    setTimeout(() => toast.remove(), 500); // quita del DOM tras el fade
  }
}, 3000);

// ---------- Menú desplegable "Descargar Factura" ----------
const dropdown = document.querySelector('.download-dropdown');
if (dropdown) {
  const toggleBtn = dropdown.querySelector('.btn-download');

  const setOpen = (open) => {
    dropdown.classList.toggle('open', open);
    toggleBtn.setAttribute('aria-expanded', String(open));
  };

  // Abre / cierra al hacer clic en el botón
  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(!dropdown.classList.contains('open'));
  });

  // Opciones: ROLLO / MEDIA PAGINA
  dropdown.querySelectorAll('.download-option').forEach((option) => {
    option.addEventListener('click', () => {
      const formato = option.dataset.formato; // "rollo" o "media-pagina"
      setOpen(false);
      // Aquí va la acción de descarga según el formato elegido
      console.log('Formato seleccionado:', formato);
    });
  });

  // Cierra al hacer clic fuera o con Escape
  document.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });
}
