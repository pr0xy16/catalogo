// ============================================
// EJEMPLOS: CÓMO AGREGAR VIDEOS A PRODUCTOS
// ============================================

// VIDEO DE YOUTUBE - OPCIÓN 1 (RECOMENDADA)
/*
   Paso 1: Ve a YouTube y busca un video
   Paso 2: Presiona Compartir → Insertar
   Paso 3: Copia el URL que verás en el iframe src
   Paso 4: Agrégalo al producto con el campo 'video'
*/

// EJEMPLO: Agregar video de YouTube

const ejemploConVideo = {
    img: 'imagenes/mi-producto.jpg',
    title: 'Mi Producto Increíble',
    desc: 'Descripción del producto.',
    price: '$49.99',
    benefits: 'Beneficio 1, Beneficio 2, Beneficio 3.',
    video: 'https://www.youtube.com/embed/dQw4w9WgXcQ' // ← AQUÍ VA EL VIDEO
};

// EJEMPLO: Producto sin video

const ejemploSinVideo = {
    img: 'imagenes/otro-producto.jpg',
    title: 'Otro Producto',
    desc: 'Descripción del producto.',
    price: '$29.99',
    benefits: 'Beneficio 1, Beneficio 2.',
    // Sin campo 'video' = sin botón Testimonio
};

// ============================================
// VIDEOS POPULARES GRATIS PARA PRUEBAS
// ============================================

// Si necesitas videos de ejemplo para probar, puedes usar estos embeds:

const videoEjemplos = {
    videoTutorial1: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    videoTutorial2: 'https://www.youtube.com/embed/9bZkp7q19f0',
    videoTutorial3: 'https://www.youtube.com/embed/Uj5eFzMvXlQ',
    // Reemplaza con los IDs de tus propios videos
};

// ============================================
// CÓMO OBTENER EL VIDEO ID DE YOUTUBE
// ============================================

/*
   URL de YouTube normal:  https://www.youtube.com/watch?v=dQw4w9WgXcQ
                                                             ^^^^^^^^^^
                                                          Este es el ID
   
   URL de inserción:       https://www.youtube.com/embed/dQw4w9WgXcQ
                                                      ^^^^^^^^^^
                                                   Es el mismo ID
*/

// ============================================
// ESTRUCTURA COMPLETA DE UN PRODUCTO CON VIDEO
// ============================================

const productoCompleto = {
    // REQUERIDO: Imagen
    img: 'imagenes/foto.jpg',                    // O URL externa
    
    // REQUERIDO: Título
    title: 'Nombre del Producto',               
    
    // REQUERIDO: Descripción corta
    desc: 'Una frase corta del producto.',
    
    // REQUERIDO: Precio
    price: '$99.99',
    
    // REQUERIDO: Beneficios
    benefits: 'Beneficio 1, Beneficio 2, Beneficio 3.',
    
    // OPCIONAL: Video (si no lo incluyes, no habrá botón Testimonio)
    video: 'https://www.youtube.com/embed/VIDEO_ID'
};

// ============================================
// PASOS PARA AGREGAR VIDEO A UN PRODUCTO
// ============================================

/*
   1. ABRE script.js
   
   2. BUSCA la categoría:
      tecnologia: [
      
   3. BUSCA el producto dentro de esa categoría
   
   4. SI EL PRODUCTO YA TIENE VIDEO:
      Solo copia-pega y personaliza
      
   5. SI EL PRODUCTO NO TIENE VIDEO:
      Agrega una coma al final (si no la tiene):
      { ..., benefits: '...' },  ← Agregar coma si falta
      
      Luego reemplaza con:
      { ..., benefits: '...', video: 'https://www.youtube.com/embed/ID' },
      
   6. GUARDA (Ctrl+S)
   
   7. RECARGA EL NAVEGADOR (F5)
*/

// ============================================
// ESTRUCTURA ACTUAL DE TUS 50 PRODUCTOS
// ============================================

/*
   Las 5 categorías tienen esta estructura en script.js:
   
   productsConfig = {
       tecnologia:         // 10 productos
       accesorios:         // 10 productos
       'cuidado-personal': // 10 productos
       alimentos:          // 10 productos
       'cosmetico-belleza':// 10 productos
   }
   
   Total = 50 productos
*/
