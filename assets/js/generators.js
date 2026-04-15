/**
 * generators.js
 * Text generators for offer proposals, WhatsApp bio, messages, and posts.
 */

const Generators = (() => {

  function offerProposal(data) {
    const { what = '', forWho = '', problem = '', benefit = '', price = '' } = data;
    if (!what.trim()) return 'Completá los campos para ver tu propuesta generada aquí.';
    const priceText = price ? `S/ ${price}` : 'precio a consultar';
    return [
      `Ofrezco: ${what}`,
      forWho   ? `Para: ${forWho}` : null,
      problem  ? `Problema que resuelvo: ${problem}` : null,
      benefit  ? `Beneficio principal: ${benefit}` : null,
      `Precio: ${priceText}`,
    ].filter(Boolean).join('\n');
  }

  /** Full offer card text (for sharing) */
  function offerMessage(data) {
    const { what = '', forWho = '', benefit = '', price = '' } = data;
    const priceText = price ? `S/ ${price}` : 'precio especial';
    return `✅ ${what}\n\n${forWho ? `Ideal para: ${forWho}\n\n` : ''}${benefit ? `${benefit}\n\n` : ''}Precio: ${priceText}\n\n¿Te interesa? ¡Escribime!`;
  }

  function whatsappBio(data) {
    const { businessName = 'Mi Negocio', what = '', benefit = '', emoji = '🛒' } = data;
    return `${businessName} ${emoji}\n${what || 'Productos y servicios'} ✨\n${benefit || 'Calidad garantizada'} ✅\n👇 Escribime y te atiendo al instante`;
  }

  function autoMessage(data) {
    const { businessName = 'nuestro negocio', what = 'productos y servicios de calidad' } = data;
    return `¡Hola! Gracias por escribir a ${businessName} 👋\n\nOfrecemos ${what}.\n\nEn breve te atendemos. ¿En qué podemos ayudarte? 😊`;
  }

  function postText(data) {
    const { what = 'PRODUCTO', benefit = 'El beneficio que cambia todo', price = '', emoji = '🔥', channel = '' } = data;
    const priceLine = price ? `💰 Precio: S/ ${price}` : '💰 Precio especial de lanzamiento';
    let text = `${emoji} ${what.toUpperCase()}\n\n✅ ${benefit}\n${priceLine}`;
    if (channel === 'marketplace') {
      text += `\n\n📍 Zona: Lima / Envíos a todo el Perú\n💬 Consultá por mensaje directo`;
    } else {
      text += `\n\n👇 ¿Te interesa? ¡Escribime ahora!`;
    }
    return text;
  }

  return { offerProposal, offerMessage, whatsappBio, autoMessage, postText };
})();
