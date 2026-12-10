# Alma Arcana 🃏💎

PWA educativa de Tarot Rider-Waite y Oráculo de Piedras.

## Estructura
```
alma-arcana/
├── index.html
├── style.css
├── app.js
├── manifest.json
├── sw.js
├── data-tarot.js (2 cartas de prueba)
├── data-oraculo.js (2 piedras de prueba)
├── img/
│   ├── tarot/ (poné acá las imágenes: 00.jpg, 01.jpg, ...)
│   ├── oraculo/ (poné acá: 01.jpg, 02.jpg, ...)
│   ├── icon-192.png
│   └── icon-512.png
└── README.md
```

## Deploy en Vercel
1. Subí esta carpeta a un repo de GitHub
2. En Vercel → Importar repo → Deploy (es estático, no necesita configuración)

## Agregar imágenes
- Poné las imágenes del Tarot en `img/tarot/` con el nombre del número (00.jpg, 01.jpg, etc.)
- Poné las imágenes del Oráculo en `img/oraculo/` (01.jpg, 02.jpg, etc.)
- Editá `data-tarot.js` y `data-oraculo.js` para agregar más cartas
