# WhatsApp Click

Extensión de Chrome que permite abrir cualquier número de teléfono en WhatsApp directamente desde el navegador con un clic derecho.

## Cómo funciona

1. Selecciona un número de teléfono en cualquier página web.
2. Haz clic derecho y selecciona **"Hablar por WhatsApp"**.
3. Se abrirá una nueva pestaña con una conversación de WhatsApp lista para enviar un mensaje a ese número.

La extensión limpia automáticamente el texto seleccionado, eliminando espacios, guiones, paréntesis y otros caracteres para extraer el número de teléfono. Acepta números con o sin código de país (por ejemplo, `+56 9 1234 5678` o `912345678`).

## Instalación en Chrome

Como esta extensión no está publicada en la Chrome Web Store, debes instalarla manualmente en modo desarrollador:

1. **Descarga el código fuente**

   ```bash
   git clone https://github.com/sebastianparracom/extension-whatsapp.git
   ```

   O descarga el ZIP desde GitHub y descomprímelo.

2. **Abre la página de extensiones de Chrome**

   Navega a `chrome://extensions/` o ve a **Menú (⋮) > Extensiones > Administrar extensiones**.

3. **Activa el modo desarrollador**

   Activa el interruptor **"Modo de desarrollador"** en la esquina superior derecha.

4. **Carga la extensión**

   Haz clic en **"Cargar extensión sin empaquetar"** y selecciona la carpeta del proyecto (`extension-whatsapp`).

5. **Listo**

   La extensión aparecerá en la lista y el icono se mostrará en la barra de herramientas de Chrome. Ya puedes seleccionar cualquier número de teléfono, hacer clic derecho y elegir **"Hablar por WhatsApp"**.
