# Portafolio de Productos

Este es un portafolio de 50 productos creado dinámicamente con HTML, CSS y JavaScript. Incluye filtros por categorías, vistas de detalles con beneficios y opciones de compra/contacto por WhatsApp.

## 🚀 Cómo Usar

1. Abre `index.html` en tu navegador.
2. Usa los botones de filtro para organizar por categorías.
3. Haz clic en cualquier producto para ver detalles y beneficios en la misma página.
4. Usa "Comprar por WhatsApp" para contactar sobre compra.
5. Usa "Volver" para regresar a la lista.

## ✏️ EDITAR PRODUCTOS Y FOTOS (Muy Fácil)

### Cambiar Número de WhatsApp
En `script.js` línea 8, reemplaza:
```javascript
const WHATSAPP_NUMBER = '1234567890'; // Cambiar por tu número
```

### Agregar Fotos Locales
1. Crea una carpeta llamada `imagenes/` en la misma carpeta que `index.html`.
2. Coloca tus fotos (.jpg, .png) en esa carpeta.
3. En `script.js`, reemplaza las URLs con: `'imagenes/nombre-foto.jpg'`

**Ejemplo:**
```javascript
accesorios: [
    { img: 'imagenes/camisa.jpg', title: 'Camisa Casual', ... }
]
```

### Agregar Producto
En `script.js`, encuentra la categoría deseada y agrega un objeto nuevo:

**Ejemplo (agregar a tecnologia):**
```javascript
tecnologia: [
    // ... productos existentes ...
    { img: 'imagenes/mouse.jpg', title: 'Mouse Gamer', desc: 'Muy rápido.', price: '$34.99', benefits: 'Precisión exacta, RGB LED, cómodo.' },
]
```

### Quitar Producto
Simplemente **elimina la línea** del producto que no quieras.

### Ver Productos por Categoría
```
- tecnologia: 10 productos
- accesorios: 10 productos
- cuidado-personal: 10 productos
- alimentos: 10 productos
- cosmetico-belleza: 10 productos
```

## 📋 Estructura de Cada Producto
```javascript
{
    img: 'https://... o imagenes/foto.jpg',  // Foto del producto
    title: 'Nombre del Producto',             // Nombre visible
    desc: 'Descripción corta.',               // Descripción general
    price: '$49.99',                          // Precio
    benefits: 'Beneficio 1, Beneficio 2...'   // Beneficios (aparece en detalles)
}
```

## 🎨 Personalización

- **Colores**: Edita `styles.css` (colores verde, blanco, naranja, azul).
- **Fuentes**: Cambia en `styles.css` la familia de fuentes.
- **Funcionalidad**: Agrega JavaScript en `script.js`.

## 📱 Responsive

La página es 100% compatible con móviles y tablets.

## 💬 Botones de Contacto

- **Comprar por WhatsApp**: En detalles del producto, envía mensaje personalizado.
- **Contactar por WhatsApp**: En el footer, contacto general.
- **Conocer el Negocio**: En el footer, para oportunidades de negocio.

---

Para más ayuda, consulta los comentarios en los archivos .html, .css y .js.