# Generador de Machacados

Una aplicación web intuitiva para combinar páginas de múltiples archivos PDF en un único documento. Sube tus PDFs, selecciona los rangos de páginas que necesitas de cada uno y crea un "machacado" personalizado listo para descargar.

## Características Principales

- **Carga Múltiple de Archivos:** Sube varios archivos PDF a la vez.
- **Selección de Páginas Flexibles:** Especifica rangos de páginas complejos (ej. `1-3, 5, 8-10`) para cada documento.
- **Área de Preparación (Staging):** Visualiza y organiza el orden de las partes que conformarán tu documento final.
- **Generación Instantánea:** Combina las páginas seleccionadas en un nuevo archivo PDF con un solo clic.
- **Modo Oscuro:** Interfaz cómoda para trabajar en condiciones de poca luz.
- **Responsivo:** Funciona perfectamente en computadoras de escritorio y dispositivos móviles.
- **Sin Dependencias del Lado del Servidor:** Todo el procesamiento se realiza en tu navegador, garantizando la privacidad de tus documentos.

## Instalación

Esta aplicación está diseñada para funcionar directamente en el navegador sin necesidad de un proceso de compilación o instalación de paquetes complejo.

1.  **Descarga los Archivos:** Asegúrate de tener todos los archivos del proyecto en una misma carpeta.
2.  **Abre `index.html`:** Abre el archivo `index.html` directamente en un navegador web moderno (como Chrome, Firefox, o Edge).

¡Eso es todo! La aplicación se cargará y estará lista para ser utilizada. Las dependencias como React y pdf-lib se cargan dinámicamente a través del `importmap` definido en el `index.html`.

## ¿Cómo Usar la Aplicación?

1.  **Sube tus PDFs:**
    -   Haz clic en el área de carga que dice "1. Sube tus PDFs".
    -   O simplemente arrastra y suelta tus archivos PDF sobre esa área.

2.  **Selecciona las Páginas:**
    -   Por cada PDF subido, verás una tarjeta con su nombre y número de páginas.
    -   En el campo de texto, introduce las páginas o rangos que deseas incluir. Por ejemplo:
        -   Para una sola página: `5`
        -   Para un rango continuo: `2-7`
        -   Para una combinación: `1-3, 5, 9-11`

3.  **Añade al Área de Preparación:**
    -   Después de introducir el rango, haz clic en el botón **"Añadir"**.
    -   Las páginas seleccionadas aparecerán como un bloque en el "Área de Preparación" a la derecha.
    -   Puedes añadir múltiples bloques de diferentes PDFs.

4.  **Genera tu Machacado:**
    -   Una vez que hayas añadido todas las páginas que necesitas en el orden deseado, haz clic en el botón verde **"Generar y Descargar PDF"**.
    -   La aplicación procesará los archivos y la descarga de tu nuevo PDF combinado comenzará automáticamente.

5.  **¡Disfruta!**
    -   Ya tienes tu "machacado" listo. Puedes limpiar la lista de PDFs subidos o el área de preparación para comenzar de nuevo.
