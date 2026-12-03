# Ethos · Kit ético para videojuegos

Sitio estático (HTML + CSS + JS, sin dependencias ni build) que implementa el checkpoint ético en 4 etapas:

1. **Intencionalidad**: pilares del diseño, métodos de monetización y mecánicas; se revelan las consecuencias una a una y se clasifican como intencionadas y centrales, intencionadas no centrales o no intencionadas.
2. **Situaciones**: ficha del jugador ideal y **radar de entorno** (02B): un radar chart con 7 vínculos que pueden rodear al jugador ideal, donde el equipo marca cuán presente está cada uno (ocasional, frecuente o constante). Cada vínculo activado (mínimo 3) se convierte en una carta de situación con su escenario de fricción; luego se descartan los actores similares al ideal y se analiza cada uno hasta escribir su vulnerabilidad en una frase.
3. **Prioridad**: matriz de probabilidad × gravedad (3×3) y orden de prioridad resultante.
4. **Estrategia**: ficha de estrategia por vulnerabilidad (propuesta, consideraciones, efectos comerciales, responsable) y candidatura al sello.
5. **Resultado**: síntesis imprimible (PDF), descargable y compartible.

Cada etapa se desbloquea al completar la anterior. Los colores por etapa (azul, violeta, amarillo, turquesa) vienen del diseño en Figma.

### Candidatura al sello (sin backend)

La página no sube archivos. Al preparar la candidatura genera un código de referencia, registra los nombres de los archivos de prueba y abre un correo con el resumen y el enlace del proyecto para adjuntar las pruebas. El destinatario se configura en `ETHOS_CONFIG.sealEmail` (al inicio de `js/data.js`); si queda vacío, el correo se abre sin destinatario.

## Cómo se guarda (sin backend)

| Mecanismo | Para qué |
|---|---|
| `localStorage` | Autoguardado de cada cambio. Varios proyectos por navegador (botón *Proyectos*). |
| Enlace `#/a/…` | El proyecto completo va comprimido dentro del enlace. Abrirlo en otro dispositivo lo importa. El fragmento `#` nunca se envía al servidor. |
| Archivo `.json` | Respaldo descargable que se vuelve a cargar desde *Retomar un proyecto*. |

El enlace es una **copia** del momento en que se generó: si siguen editando, hay que generar uno nuevo. Los enlaces y archivos de la versión anterior del kit (4 fases) ya no se pueden abrir: la página avisa con un mensaje.

## Estructura

```
index.html        Punto de entrada
css/styles.css    Estética Ethos (tokens en :root)
js/data.js        Contenido de la metodología: pilares, mecánicas, consecuencias, situaciones, preguntas
js/storage.js     Persistencia (localStorage, enlace comprimido, exportar/importar)
js/app.js         Lógica y vistas
assets/hero.jpg   Imagen de portada
```

Para cambiar textos, preguntas o pilares basta con editar `js/data.js`. En cada lista, agregar elementos solo al final: los enlaces compartidos guardan posiciones, así que reordenar o borrar rompe los enlaces ya enviados.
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
