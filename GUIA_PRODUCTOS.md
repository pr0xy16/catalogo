# 📦 GUÍA RÁPIDA: EDITAR PRODUCTOS

## 🔧 CAMBIAR NÚMERO DE WHATSAPP

Abre `script.js` y en la línea 8, cambia:
```javascript
const WHATSAPP_NUMBER = '1234567890'; // ← Reemplaza con tu número
```

---

## 📸 AGREGAR FOTOS LOCALES (Sin Internet)

Si tienes fotos propias, sigue estos pasos:

1. **Crea una carpeta** llamada `imagenes` en la misma carpeta que `index.html`
2. **Coloca tus fotos** (.jpg o .png) dentro de esa carpeta
3. **En script.js**, reemplaza las URLs internas:

**ANTES:**
```javascript
img: 'https://via.placeholder.com/300x200?text=Teléfono'
```

**DESPUÉS:**
```javascript
img: 'imagenes/telefono.jpg'
```

---

## ➕ AGREGAR UN PRODUCTO NUEVO

### Ejemplo: Agregar un producto a TECNOLOGIA

1. Abre `script.js`
2. Busca la sección `tecnologia: [`
3. Encuentra el último producto de esa categoría (antes del cierre `]`)
4. Agrega una coma al final del último producto
5. Pega esto:

```javascript
{ img: 'imagenes/mi-foto.jpg', title: 'Mi Producto', desc: 'Descripción corta del producto.', price: '$49.99', benefits: 'Beneficio 1, Beneficio 2, Beneficio 3.' },
```

6. Guarda el archivo

**Ejemplo completo:**
```javascript
tecnologia: [
    // Productos existentes...
    { img: 'https://via.placeholder.com/300x200?text=Consola', title: 'Consola de Juegos', desc: 'Diversión garantizada.', price: '$499.99', benefits: 'Gráficos avanzados, juegos variados, multijugador.' },
    
    // NUEVO PRODUCTO AGREGADO
    { img: 'imagenes/mouse.jpg', title: 'Mouse Gamer RGB', desc: 'Control total en tus juegos.', price: '$34.99', benefits: 'Precisión exacta, 8000 DPI, iluminación RGB personalizable.' },
]
```

---

## ❌ ELIMINAR UN PRODUCTO

1. Abre `script.js`
2. Busca el producto que quieres eliminar
3. **Selecciona toda la línea** (incluyendo la coma)
4. **Presiona Delete** o **Borra la línea**

**Ejemplo:**
```javascript
// ELIMINA ESTA LÍNEA COMPLETA:
{ img: 'imagenes/mouse.jpg', title: 'Mouse', desc: '...', price: '$34.99', benefits: '...' },
```

---

## 📂 ESTRUCTURA DE CATEGORÍAS

En `script.js`, tienes 5 categorías:

```
productsConfig = {
    tecnologia:         [ 10 productos ]
    accesorios:         [ 10 productos ]
    'cuidado-personal': [ 10 productos ]
    alimentos:          [ 10 productos ]
    'cosmetico-belleza':[ 10 productos ]
}
```

---

## 🎯 PLANTILLA PARA COPIAR/PEGAR

Si quieres agregar producto fácilmente, copia esto y personaliza:

```javascript
{ img: 'imagenes/FOTO.jpg', title: 'NOMBRE PRODUCTO', desc: 'DESCRIPCIÓN CORTA.', price: '$XX.XX', benefits: 'BENEFICIO 1, BENEFICIO 2, BENEFICIO 3.' },
```

**Reemplaza:**
- `FOTO` → nombre de tu imagen
- `NOMBRE PRODUCTO` → nombre visible
- `DESCRIPCIÓN CORTA` → frase corta del producto
- `XX.XX` → precio
- `BENEFICIO 1, ...` → ventajas del producto

---

## 📱 VISTA PREVIA

Después de hacer cambios:
1. Guarda el archivo (Ctrl+S)
2. Actualiza el navegador (F5)
3. Verifica que tu producto aparezca

---

## ⚠️ NOTAS IMPORTANTES

- **Comas**: Asegúrate de que entre cada producto haya una coma `,`
- **Comillas**: Usa comillas simples `'` o dobles `"` siempre
- **Folding**: Los navegadores no cargan archivos locales por seguridad. Usa un servidor local o placeholders en línea.

---

## 🆘 AYUDA RÁPIDA

| Problema | Solución |
|----------|----------|
| Producto no aparece | Verifica comas y comillas en script.js |
| Foto no se ve | Coloca archivo en carpeta `imagenes/` |
| Filtros no funcionan | Asegúrate de que `category` es correcto |
| WhatsApp no abre | Usa número sin espacios, ej: 573001234567 |

---

**¡Listo!** Ahora puedes personalizar tu catálogo fácilmente. 🎉
