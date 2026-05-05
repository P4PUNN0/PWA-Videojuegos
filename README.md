# 🎮 Videojuegos GOOD - Progressive Web App (PWA)

## 📱 Descripción

Una **Progressive Web App (PWA)** funcional y educativa que demuestra las características principales de las aplicaciones web progresivas. Esta PWA permite a los usuarios explorar una tienda de videojuegos, registrarse y mantener un historial de registros, todo funcionando sin conexión a internet.

## ✨ Características Principales

### 🎯 Características PWA
- ✅ **Funcionamiento Offline** - Funciona completamente sin conexión a internet
- ✅ **Service Worker** - Caché inteligente de recursos
- ✅ **Instalable** - Se puede instalar como app nativa en dispositivos
- ✅ **Responsivo** - Diseño adaptable a cualquier dispositivo
- ✅ **Rápido** - Carga rápida gracias al caching
- ✅ **Seguro** - Utiliza HTTPS (en producción)

### 🎮 Contenido Temático
- Catálogo de 6 categorías de videojuegos diferentes
- Interfaz gaming moderna con animaciones
- Formulario de registro de usuarios
- Historial persistente usando localStorage
- Diseño oscuro optimizado para gamers

## 📁 Estructura del Proyecto

```
ClaseMuestra/
├── index.html          # Página principal
├── manifest.json       # Configuración PWA
├── sw.js              # Service Worker
├── script.js          # Lógica de aplicación
├── README.md          # Este archivo
├── css/
│   └── style.css      # Estilos gaming
└── img/
    ├── favicon.png
    ├── icon_*.png     # Iconos en varios tamaños
    └── screen.png     # Screenshot
```

## 🚀 Cómo Usar

### 1. Abrir la Aplicación
```
1. Abre index.html en un navegador moderno
2. La app se registrará automáticamente en el Service Worker
```

### 2. Instalar como PWA
**En navegadores de escritorio (Chrome, Edge):**
- Busca el botón "Instalar" en la barra de direcciones
- Haz clic y la app se instalará en tu máquina

**En dispositivos móviles:**
- Abre en Chrome/Firefox
- Selecciona "Agregar a pantalla de inicio" o "Instalar"

### 3. Usar el Registro
- Completa el formulario con tus datos
- Tu registro se guardará automáticamente
- El historial aparecerá en tiempo real a la derecha
- Los datos persisten incluso si cierras la app

### 4. Probar Modo Offline
- Una vez instalada, desconéctate de internet
- La app seguirá funcionando normalmente
- Todos los datos se mantendrán

## 🛠️ Archivos Clave

### manifest.json
Define la configuración PWA:
```json
{
  "name": "Videojuegos GOOD",
  "display": "standalone",
  "start_url": "./",
  "icons": [...],
  "background_color": "#0d0d0f",
  "theme_color": "#0055ff"
}
```

### sw.js (Service Worker)
Maneja:
- **Install** - Almacena recursos en caché
- **Activate** - Limpia cachés antiguos
- **Fetch** - Sirve contenido del caché primero, luego de red

Estrategia: **Cache First** - Rápido pero offline-first

### script.js
Funcionalidades:
- Registro del Service Worker
- Manejo del formulario
- Gestión del historial con localStorage
- Eventos de instalación PWA

## 🎨 Diseño y Estilos

**Tema:** Oscuro/Gaming
- **Color primario:** Azul (#0055ff)
- **Color secundario:** Dorado (#d4af37)
- **Fondo:** Gris oscuro muy oscuro (#0d0d0f)

**Animaciones:**
- Hover efecto de tarjetas
- Glow effect en títulos
- Transiciones suaves
- Slide-in para entradas de historial

## 📊 Especificaciones Técnicas

| Característica | Valor |
|---|---|
| **Idioma** | Español (es-MX) |
| **Tamaño Mínimo** | ~50KB (sin imágenes) |
| **Compatibilidad** | Chrome 40+, Firefox 44+, Edge 17+, Safari 15+ |
| **LocalStorage** | Máximo 10 registros |
| **Cache** | v1_videojuegos_good |

## 🔒 Seguridad

- ✅ Sin datos sensibles en localStorage
- ✅ Service Worker validado
- ✅ Content Security Policy lista (para producción)
- ✅ HTTPS recomendado (para instalación)

## 📚 Recursos Educativos

### ¿Qué es una PWA?
Una Progressive Web App es una aplicación web que utiliza tecnologías modernas para proporcionar a los usuarios una experiencia similar a la de una aplicación nativa.

### Características Técnicas Utilizadas:
1. **Web App Manifest** - Define la apariencia de la app
2. **Service Workers** - Habilitan funcionamiento offline
3. **HTTPS** - Comunicación segura
4. **Responsive Design** - Adaptación a dispositivos
5. **LocalStorage** - Persistencia de datos

## 🐛 Troubleshooting

**La PWA no se instala:**
- Verifica que estés usando HTTPS (en producción)
- Chrome requiere al menos 192x192px icon
- Recarga la página completamente

**El Service Worker no se registra:**
- Abre DevTools (F12) → Console
- Verifica que no haya errores de CORS
- Revisa que sw.js esté en el mismo directorio

**El historial no se guarda:**
- Revisa que localStorage esté habilitado
- Comprueba la consola para errores
- El límite es de 10 registros máximo

## 📝 Próximas Mejoras

- [ ] Sincronización en segundo plano (Background Sync)
- [ ] Notificaciones push
- [ ] Base de datos más robusta (IndexedDB)
- [ ] Más categorías de juegos
- [ ] Sistema de puntuaciones
- [ ] Modo multijugador local

## 👨‍🎓 Créditos

**Práctica Educativa:** PWA - Clase Muestra
**Instructor:** [Nombre del Instructor]
**Institución:** Tec CEM

## 📄 Licencia

Código educativo - Libre para uso en fines educativos

---

**Última actualización:** Diciembre 2024  
**Versión:** 1.0.0
