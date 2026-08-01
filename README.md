# Photoshop Artboard Renamer
![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![Adobe Photoshop](https://img.shields.io/badge/Adobe%20Photoshop-2026%20%7C%20CC-ff007f.svg)
![Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20macOS-informational.svg)

Script de ejecución rápida para **Adobe Photoshop** que clasifica y renombra mesas de trabajo para diseño de contenido, según su relación de aspecto, jerarquía de capas y fecha.

Lo desarrollé para mi entorno de trabajo de diseño de contenido para redes sociales, y lo comparto por si también te puede servir!

---

## Funcionamiento

* **Detección inteligente de proporciones**:
  * `P` **(Post)**: Formatos `1:1`, `3:4`, `4:5` (o publicaciones cuadradas/verticales).
  * `S` **(Story / Reel)**: Formato `9:16` vertical.
  * `H` **(Horizontal)**: Formato apaisado / horizontal (`ancho > alto`).
* **Numeración ascendente por orden de capas**: Recorre las mesas de trabajo de abajo hacia arriba en capas.
* **Contadores independientes por tipo**: Organiza secuencias automáticas por formato (`0801-P_1`, `0801-P_2`, `0801-S_1`, `0801-S_2`).
* **Prefijo de fecha `[MMDD]` automático**: Toma la fecha del sistema.
* **Ejecución rápida**: Está diseñado sin popups/diálogos para que pueda ejecutarse en una sola acción.
---

## Instalación rápida vía Terminal
Puedes instalar `RenameArtboards.jsx` directamente en la carpeta de secuencias de comandos de Photoshop ejecutando una sola línea en tu terminal.

> [!NOTE]
> *Asegúrate de cambiar `Adobe Photoshop 2026` en la ruta si estás utilizando una versión diferente de Photoshop (ej. `Adobe Photoshop 2025` o `CC`).*

### Windows (PowerShell)
Abre PowerShell como Administrador y ejecuta:

```powershell
Invoke-WebRequest -Uri "https://raw.githubusercontent.com/ciroleguia/ps-artboard-renamer/main/RenameArtboards.jsx" -OutFile "C:\Program Files\Adobe\Adobe Photoshop 2026\Presets\Scripts\RenameArtboards.jsx"
```

### macOS (Terminal)
Abre Terminal y ejecuta:

```bash
sudo curl -o "/Applications/Adobe Photoshop 2026/Presets/Scripts/RenameArtboards.jsx" "https://raw.githubusercontent.com/ciroleguia/ps-artboard-renamer/main/RenameArtboards.jsx"
```

---

## Instalación manual

1. Descarga el archivo `RenameArtboards.jsx` desde este repositorio.
2. Copia el archivo en la carpeta de secuencias de comandos de Photoshop:
   * **Windows**: `C:\Program Files\Adobe\Adobe Photoshop [Versión]\Presets\Scripts\`
   * **macOS**: `/Applications/Adobe Photoshop [Versión]/Presets/Scripts/`
3. Reinicia Photoshop. El script aparecerá disponible en **Archivo > Secuencias de comandos > RenameArtboards**.

---

## Modo de uso

1. Abre tu archivo `.psd` con tus mesas de trabajo creadas.
2. En Photoshop, ve a **Archivo > Secuencias de comandos > RenameArtboards**.
3. ¡Listo! Todas las mesas de trabajo serán clasificadas y renombradas al instante según su formato.

---

## Reporte de errores y contribuciones

¡Las contribuciones, sugerencias e ideas son bienvenidas! Si bien lo desarrollé inicialmente como un script personal, puedo incorporar ideas para incluir otros flujos de trabajo.

* **¿Encontraste un error o bug?** Abre un [Issue](https://github.com/ciroleguia/ps-artboard-renamer/issues) detallando tu versión de Photoshop y sistema operativo.
* **¿Tienes una idea para mejorar el script?** Proponla en las [Discussions](https://github.com/ciroleguia/ps-artboard-renamer/discussions) o abre una Pull Request.
* **Pull Requests**: Si quieres agregar nuevas características o optimizaciones al código, realiza un fork del proyecto y envía tu propuesta.

---

## 💖 Apoyo

* Si este script te sirvió,
  * ⭐ **Dale una `Star`** a este repo y compartilo con otros colegas!
  * Seguime en mi GitHub para ver más herramientas y utilidades creativas [@ciroleguia](https://github.com/ciroleguia).
  * **Contacto profesional / Trabajos**: [ciroaleguia@gmail.com](mailto:ciroaleguia@gmail.com)

---

## Licencia
Este proyecto está bajo la Licencia **MIT**.
