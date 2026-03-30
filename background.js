// Crear el menú contextual cuando se instala la extensión
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "whatsapp-click",
    title: "Hablar por WhatsApp",
    contexts: ["selection"]
  });
});

// Manejar el clic en el menú contextual
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "whatsapp-click") {
    const selectedText = info.selectionText;
    const phoneNumber = cleanPhoneNumber(selectedText);

    if (phoneNumber) {
      // Abrir WhatsApp con el número
      const whatsappUrl = `https://wa.me/${phoneNumber}`;
      chrome.tabs.create({ url: whatsappUrl });
    } else {
      // Si no es un número válido, mostrar alerta
      chrome.tabs.sendMessage(tab.id, {
        action: "showAlert",
        message: "El texto seleccionado no parece ser un número de teléfono válido."
      });
    }
  }
});

/**
 * Limpia y extrae el número de teléfono del texto seleccionado
 * @param {string} text - Texto seleccionado por el usuario
 * @returns {string|null} - Número limpio o null si no es válido
 */
function cleanPhoneNumber(text) {
  if (!text) return null;

  // Eliminar todos los caracteres que no sean dígitos o el signo +
  let cleaned = text.replace(/[^\d+]/g, '');

  // Si empieza con +, mantenerlo; si no, solo dejar dígitos
  if (cleaned.startsWith('+')) {
    cleaned = '+' + cleaned.substring(1).replace(/\D/g, '');
  } else {
    cleaned = cleaned.replace(/\D/g, '');
  }

  // Verificar que tenga al menos 7 dígitos (número mínimo razonable)
  const digitsOnly = cleaned.replace(/\D/g, '');
  if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    return null;
  }

  // Eliminar el + inicial para wa.me (no lo necesita)
  return cleaned.replace(/^\+/, '');
}
