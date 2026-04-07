// ============================================
// EJEMPLOS PRÁCTICOS: CÓMO AGREGAR PRODUCTOS
// ============================================
// Copia estos ejemplos y customiza según necesites

// EJEMPLO 1: Agregar un producto a TECNOLOGIA
/*
   Busca en script.js la sección "tecnologia: [" 
   Antes del cierre "]", agrega esto:

   { img: 'imagenes/smartband.jpg', title: 'SmartBand', desc: 'Pulsera inteligente.', price: '$79.99', benefits: 'Monitoreo de pasos, calorías, resistente al agua.' },
*/

// EJEMPLO 2: Agregar un producto a ALIMENTOS
/*
   Busca en script.js la sección "alimentos: ["
   Antes del cierre "]", agrega esto:

   { img: 'imagenes/chocolate.jpg', title: 'Chocolate Puro', desc: 'Delicioso y saludable.', price: '$8.99', benefits: 'Producto 100% cacao, energía rápida, sabor intenso.' },
*/

// EJEMPLO 3: Agregar producto con URL externa
/*
   Si tienes foto en internet, usa:

   { img: 'https://example.com/foto-producto.jpg', title: 'Mi Producto', desc: 'Descripción.', price: '$29.99', benefits: 'Beneficio 1, Beneficio 2.' },
*/

// EJEMPLO 4: Quitar un producto
/*
   Simplemente encuentra la línea y elimina:

   { img: 'https://...', title: 'Producto del cual me quiero deshacer', ... },
   
   ↓ ELIMINA TODA ESTA LÍNEA ↓
*/

// EJEMPLO 5: Cambiar foto a producto existente
/*
   Abre script.js, busca el producto y reemplaza "img":

   ANTES: { img: 'https://via.placeholder.com/300x200?text=Teléfono', title: 'Teléfono Inteligente', ...
   DESPUÉS: { img: 'imagenes/mi-telefono.jpg', title: 'Teléfono Inteligente', ...
*/

// ============================================
// LISTA DE CATEGORÍAS
// ============================================
/*
Puedes agregar productos a:

1. tecnologia
   Teléfonos, laptops, tablets, etc.

2. accesorios
   Ropa, bolsas, cinturones, etc.

3. cuidado-personal (requiere comillas por guion)
   Jabones, shampoos, cremas, etc.

4. alimentos
   Frutas, verduras, granos, etc.

5. cosmetico-belleza (requiere comillas por guion)
   Maquillaje, perfumes, cremas faciales, etc.
*/

// ============================================
// PLANTILLA LISTA PARA COPIAR
// ============================================
/*
{ img: 'imagenes/NOMBRE-ARCHIVO.jpg', title: 'NOMBRE VISIBLE', desc: 'DESCRIPCIÓN CORTA.', price: '$XX.XX', benefits: 'BENEFICIO 1, BENEFICIO 2.' },
*/
