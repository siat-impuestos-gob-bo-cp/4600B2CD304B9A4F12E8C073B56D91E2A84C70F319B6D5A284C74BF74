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

  // Archivos PDF que se descargan según la opción elegida
  const archivos = {
    'rollo': 'Factura_21050__3113767__rollo.pdf',
    'media-pagina': 'Factura_21050__3113767__media.pdf'
  };

  // Opciones: ROLLO / MEDIA PAGINA
  dropdown.querySelectorAll('.download-option').forEach((option) => {
    option.addEventListener('click', () => {
      const formato = option.dataset.formato; // "rollo" o "media-pagina"
      const archivo = archivos[formato];
      setOpen(false);

      if (!archivo) return;

      // Crea un enlace temporal y lo clickea para descargar el PDF
      const link = document.createElement('a');
      link.href = archivo;
      link.download = archivo;
      document.body.appendChild(link);
      link.click();
      link.remove();
    });
  });

  // Cierra al hacer clic fuera o con Escape
  document.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });
}
