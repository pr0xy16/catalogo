# 🎬 CÓMO AGREGAR VIDEOS A LOS PRODUCTOS

## ¿Dónde Agregar el Video?

Cada producto ahora tiene un campo **`video`** que puedes usar para agregar testimonios o demostraciones.

## 📹 Tipos de Videos Soportados

### Opción 1: Videos de YouTube (Recomendado)
Si quieres usar un video de YouTube:

1. Ve a YouTube y encuentra el video que quieres usar
2. Abre el video y presiona **Compartir** → **Insertar**
3. Copia el **URL de inserción** que verás
4. Se verá algo como: `https://www.youtube.com/embed/dQw4w9WgXcQ`

### Opción 2: Videos Locales
Si tienes videos en tu computadora:

1. Crea una carpeta llamada `videos/` en la misma carpeta que `index.html`
2. Coloca tu archivo de video (.mp4, .webm) en esa carpeta
3. Usa la ruta: `videos/mi-video.mp4`

## 📝 Cómo Agregar el Video a un Producto

### Paso 1: Abre script.js

### Paso 2: Busca la categoría del producto

Ejemplo: si quieres agregar un video al producto "Laptop" en la categoría "tecnologia":

```javascript
tecnologia: [
    { ..., video: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { img: '...', title: 'Laptop', ..., },
```

### Paso 3: Agrega el campo `video`

Reemplaza:
```javascript
{ img: '...', title: 'Laptop', desc: '...', price: '$599.99', benefits: '...' }
```

Con:
```javascript
{ img: '...', title: 'Laptop', desc: '...', price: '$599.99', benefits: '...', video: 'https://www.youtube.com/embed/VIDEO_ID' }
```

### Paso 4: Guarda y recarga

1. Presiona **Ctrl+S** para guardar
2. Recarga el navegador (**F5**)
3. Debería verse el botón "📹 Testimonio" en el producto

## 🎯 Ejemplos Prácticos

### Ejemplo 1: Agregar video de YouTube

```javascript
accesorios: [
    { 
        img: 'imagenes/camisa.jpg', 
        title: 'Camisa Casual', 
        desc: 'Cómoda y elegante.', 
        price: '$29.99', 
        benefits: 'Tela transpirable, diseño moderno, fácil de lavar.',
        video: 'https://www.youtube.com/embed/dQw4w9WgXcQ'  // ← Agregado aquí
    },
]
```

### Ejemplo 2: Agregar video local

```javascript
alimentos: [
    { 
        img: 'imagenes/frutas.jpg', 
        title: 'Frutas Frescas', 
        desc: 'Saludables y deliciosas.', 
        price: '$14.99', 
        benefits: '...',
        video: 'videos/demo-frutas.mp4'  // ← Video local
    },
]
```

### Ejemplo 3: Producto sin video

Si un producto no tiene video, simplemente NO incluyas el campo `video`:

```javascript
cosmetico-belleza: [
    { 
        img: '...', 
        title: 'Maquillaje', 
        desc: '...', 
        price: '$24.99', 
        benefits: '...'
        // Sin video = sin botón Testimonio
    },
]
```

## 🔗 Cómo Obtener el Embed ID de YouTube

1. Entra en el video de YouTube
2. Presiona **Compartir** → **Insertar**
3. Verás el código HTML similar a:
```html
<iframe width="560" height="315" src="https://www.youtube.com/embed/dQw4w9WgXcQ" ...></iframe>
```
4. Copia el URL: `https://www.youtube.com/embed/dQw4w9WgXcQ`

## ⚠️ Notas Importantes

- **Sin video**: Si no agregas `video`, el botón "Testimonio" NO aparecerá
- **Con video**: El botón aparecerá automáticamente
- **Modal**: Al hacer clic, abre un modal elegante SIN salir de la página
- **Cerrar**: Presiona la **X** o haz clic fuera del modal para cerrar

## 📱 Funciona en Móviles

El modal de video es completamente responsive y se adapta a cualquier tamaño de pantalla.

## 🎨 Color del Botón

El botón de Testimonio es **morado** (#9C27B0) para diferenciarse del botón de Compra (naranja).

---

¡Listo! Ahora tus clientes pueden ver testimonios sin salir de la página. 🎉
