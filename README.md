# Ethos · Kit ético para videojuegos

Sitio estático (HTML + CSS + JS, sin dependencias ni build) que implementa las 4 fases del Kit Ético:

1. **Valores del juego**: baraja de 8 cartas sorpresa, valores detectados en tiempo real y ranking.
2. **Usuarios no previstos**: radar de fugas (9 dimensiones), cartas "¿Y si…?" y personajes desbloqueados.
3. **Tensiones éticas**: burbujas de valores donde se arrastran los actores, mapa Valor → Usuario → Consecuencia, matriz de impacto y balanza ética.
4. **Respuestas éticas**: items clave, cartas de mitigación, checkpoint ético y matriz de acción.
5. **Resultado**: síntesis imprimible (PDF), descargable y compartible.

## Cómo se guarda (sin backend)

| Mecanismo | Para qué |
|---|---|
| `localStorage` | Autoguardado de cada cambio. Varios proyectos por navegador (botón *Proyectos*). |
| Enlace `#/abrir/…` | El proyecto completo va comprimido dentro del enlace. Abrirlo en otro dispositivo lo importa. El fragmento `#` nunca se envía al servidor. |
| Archivo `.json` | Respaldo descargable que se vuelve a cargar desde *Retomar un proyecto*. |

El enlace es una **copia** del momento en que se generó: si siguen editando, hay que generar uno nuevo.

## Estructura

```
index.html        Punto de entrada
css/styles.css    Estética Ethos (tokens en :root)
js/data.js        Contenido de la metodología: valores, cartas, dimensiones, mitigaciones…
js/storage.js     Persistencia (localStorage, enlace comprimido, exportar/importar)
js/app.js         Lógica y vistas
assets/hero.jpg   Imagen de portada
```

Para cambiar textos, preguntas o valores basta con editar `js/data.js`.
Tras modificar CSS/JS, sube el número `?v=` en `index.html` para que los navegadores no usen la versión en caché.

## Probar en local

```powershell
python -m http.server 5178 --directory Etica/ethos-web
```

Luego abrir http://localhost:5178

## Publicar en GitHub Pages

1. Crear un repositorio en GitHub. Pages gratis requiere repositorio público.
2. Subir el contenido de esta carpeta a la raíz del repositorio:

```powershell
cd Etica/ethos-web
git init
git add .
git commit -m "Ethos: kit ético para videojuegos"
git branch -M main
git remote add origin https://github.com/<usuario>/<repositorio>.git
git push -u origin main
```

3. En GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save**.
4. En uno o dos minutos queda en `https://<usuario>.github.io/<repositorio>/`.

El archivo `.nojekyll` evita que GitHub procese el sitio con Jekyll.

## Si más adelante necesitan cuentas reales

Toda la persistencia vive en `js/storage.js`. Para sincronizar entre dispositivos con login
(sin mantener un servidor propio) se puede conectar Supabase o Firebase ahí, manteniendo el sitio en GitHub Pages.

> Esta copia (demo en `etica-isi`) lleva `noindex` y `robots.txt` para no aparecer en buscadores. En la versión oficial, borrar la línea `<meta name="robots" …>` de `index.html` y el archivo `robots.txt`.
