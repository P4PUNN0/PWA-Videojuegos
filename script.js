// ============================================
// REGISTRO DE SERVICE WORKER
// ============================================
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js')
    .then(reg => {
      console.log('✅ Registro de Service Worker exitoso', reg);
      // Instalar la PWA
      if (reg.prompt) {
        reg.prompt();
      }
    })
    .catch(err => console.warn('⚠️ Error al registrar Service Worker:', err));
}

// ============================================
// MANEJO DEL FORMULARIO Y HISTORIAL
// ============================================
const formulario = document.getElementById('formulario');
const historial = document.getElementById('historial');
const btnClear = document.getElementById('btn-clear');

// Cargar historial desde localStorage
function cargarHistorial() {
  const datos = JSON.parse(localStorage.getItem('videojuegosHistorial')) || [];
  historial.innerHTML = '';
  
  datos.forEach(entrada => {
    agregarEntradaAlDOM(entrada);
  });
}

// Agregar entrada al DOM
function agregarEntradaAlDOM(entrada) {
  const div = document.createElement('div');
  div.className = 'user-entry';
  div.innerHTML = `
    <div class="entry-name">👤 ${entrada.nombre}</div>
    <div class="entry-meta">📧 ${entrada.email} | 🎮 ${entrada.juego || 'No especificado'}</div>
    <div class="entry-msg">💬 "${entrada.mensaje || 'Sin mensaje'}"</div>
  `;
  historial.insertBefore(div, historial.firstChild);
}

// Manejar envío del formulario
formulario.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const nombre = document.getElementById('nombre').value;
  const email = document.getElementById('email').value;
  const juego = document.getElementById('juego').value;
  const mensaje = document.getElementById('mensaje').value;
  
  // Crear objeto de entrada
  const entrada = {
    nombre,
    email,
    juego,
    mensaje,
    fecha: new Date().toLocaleString('es-MX')
  };
  
  // Obtener historial actual
  const datos = JSON.parse(localStorage.getItem('videojuegosHistorial')) || [];
  datos.unshift(entrada); // Agregar al inicio
  
  // Guardar en localStorage (máximo 10 entradas)
  localStorage.setItem('videojuegosHistorial', JSON.stringify(datos.slice(0, 10)));
  
  // Agregar al DOM
  agregarEntradaAlDOM(entrada);
  
  // Limpiar formulario
  formulario.reset();
  
  // Mostrar confirmación
  console.log('✅ Registro guardado:', entrada);
});

// Limpiar historial
btnClear.addEventListener('click', () => {
  if (confirm('¿Estás seguro de que deseas limpiar el historial?')) {
    localStorage.removeItem('videojuegosHistorial');
    historial.innerHTML = '';
    console.log('🗑️ Historial limpiado');
  }
});

// Cargar historial al iniciar
cargarHistorial();

// ============================================
// MENSAJE DE PWA INSTALADA
// ============================================
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  console.log('📱 PWA lista para instalar');
});

window.addEventListener('appinstalled', () => {
  console.log('✅ PWA instalada correctamente');
});