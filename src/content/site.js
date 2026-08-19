// ─────────────────────────────────────────────────────────────
// All landing text and data lives here.
// Change prices, zones and schedules in this file — don't touch the components.
// ─────────────────────────────────────────────────────────────

export const brand = {
  nombre: 'Sazón al Paso',
  eslogan: 'Como en casa, pero al paso',
  ciudad: 'Bogotá',
  whatsapp: '573123010242', // international format, no + or spaces
  instagram: 'https://instagram.com/sazonalpaso',
  horario: 'Lunes a viernes · 12:00 p.m. a 2:00 p.m.',
  horarioNota: '¿Necesitas tu almuerzo en un horario específico? ¡Coméntanos y, por supuesto, te ayudamos!',
  pedidosHasta: '10:00 a.m.',
  datosPedido:
    'Para hacer tu pedido cuéntanos a nombre de quién lo hacemos, cuántos almuerzos necesitas y dónde deseas recibir tu entrega.',
}

export const combo = {
  nombre: 'Almuerzo completo',
  precio: 'Desde $16.000',
  nota: 'Precio desde $16.000, según el menú del día.',
  // The tray: one big compartment and three small ones, like the styrofoam one.
  divisiones: [
    {
      titulo: 'El seco',
      grande: true,
      detalle: 'Principio del día, proteína a la plancha o guisada, arroz blanco y tajada.',
      etiqueta: 'plato fuerte',
    },
    {
      titulo: 'La sopa',
      detalle: 'Sopa del día; algunos días la cambiamos por arroz con leche.',
      etiqueta: 'sopa o arroz con leche',
    },
    {
      titulo: 'El jugo',
      detalle: 'Natural del día, en agua. Mora, lulo, maracuyá o guanábana.',
      etiqueta: '350 ml',
    },
    {
      titulo: 'La gelatina',
      detalle: 'Gelatina de la casa para cerrar el almuerzo.',
      etiqueta: 'de la casa',
    },
  ],
  bajoDemanda:
    '¿Quieres un menú especial? Cuéntanos qué necesitas y llegamos a un acuerdo para encontrar la mejor opción y complacerte.',
}

export const armaTuMenu = {
  rotulo: 'Eventos, empresas y grupos',
  titulo: 'Arma el menú para tu evento, nosotros lo cocinamos.',
  texto:
    'Para reuniones, empresas, celebraciones o cualquier pedido grande, cuéntanos qué se te antoja y construimos contigo una propuesta de menú.',
  platos: [
    'Arroz con pollo',
    'Carne asada',
    'Frijoles',
    'Lentejas',
    'Ensaladas',
    'Pechuga gratinada',
    'Arroz paisa',
    'Bandeja paisa',
    'Sudado de pollo',
    'Pollo dorado',
    'Ajiaco',
    'Sancocho',
    'Pasta',
    'Jugo de lulo',
    'Jugo de maracuyá',
    'Jugo de mora',
  ],
  nota:
    'Los pedidos del día dependen del menú disponible esa fecha. Para eventos, empresas o pedidos grandes, escríbenos por WhatsApp y armamos el menú contigo.',
}

// Written as an order ticket: three steps, each a line-item with its own time.
export const howItWorks = {
  eyebrow: 'Cómo pedir',
  titulo: 'Tan fácil como mandar un mensaje.',
  intro:
    'Nada de formularios largos ni menús que llenar: escríbenos y una persona de nuestro equipo te responde de inmediato.',
  steps: [
    {
      label: 'Pedido',
      detail: 'Nos escribes por WhatsApp: a nombre de quién, cuántos almuerzos y a dónde llegan.',
      time: 'Antes de las 10:00 a.m.',
    },
    {
      label: 'Confirmación',
      detail: 'Te confirmamos hora exacta de entrega y punto de encuentro.',
      time: 'En minutos',
    },
    {
      label: 'Entrega',
      detail: 'Llega tu bandeja caliente, sellada, directo a tu puerta.',
      time: '12:00 p.m. – 2:00 p.m.',
    },
  ],
}

export const trust = [
  {
    titulo: 'Cocinado, no calentado',
    detalle: 'Todo sale de nuestra cocina la misma mañana, no de una bodega.',
  },
  {
    titulo: 'El mismo sazón cada día',
    detalle: 'Una sola cocina, una sola receta, así pidas hoy o el viernes.',
  },
  {
    titulo: 'Sin apps ni registros',
    detalle: 'Pides por WhatsApp y listo. Nada de crear cuenta ni bajar nada.',
  },
]

export const companies = {
  titulo: 'Almuerzos para tu equipo o evento',
  texto:
    'Llevamos el almuerzo a oficinas, obras, eventos y academias de baile: si en tu equipo o actividad almuerzan varios, no tienen que salir a buscar. Cotizamos por cantidad y llegamos a una sola hora acordada.',
  puntos: [
    'Desde 10 almuerzos diarios',
    'Oficinas, obras, eventos y academias de baile',
    'Hora fija de entrega, acordada contigo',
    'Menú de la semana por anticipado',
  ],
  pago:
    'En pedidos con cuenta de cobro te pedimos un abono previo o el pago total antes de la entrega: así garantizamos tu almuerzo y el de todo tu equipo.',
}

// Kept in sync by hand with the FAQPage JSON-LD in index.html — if you edit the
// questions or answers here, update that block too.
export const faq = [
  {
    pregunta: '¿Cómo hago un pedido?',
    respuesta:
      'Nos escribes por WhatsApp contándonos a nombre de quién es el pedido, cuántos almuerzos necesitas y dónde deseas recibir tu entrega. Te confirmamos hora exacta y punto de encuentro en minutos.',
  },
  {
    pregunta: '¿Hasta qué hora puedo pedir y cuál es el horario de entrega?',
    respuesta:
      'Pides hasta las 10:00 a.m. para el almuerzo del día. Entregamos de lunes a viernes, de 12:00 p.m. a 2:00 p.m. ¿Necesitas tu almuerzo en un horario específico? ¡Coméntanos y, por supuesto, te ayudamos! Para contrataciones y pedidos en cantidad esta hora no aplica: se coordinan con anticipación.',
  },
  {
    pregunta: '¿Cuánto cuesta el almuerzo y qué incluye?',
    respuesta:
      'Desde $16.000, según el menú del día. Incluye plato fuerte, sopa o arroz con leche, jugo natural y gelatina. Todo se cocina la misma mañana, nada de comida recalentada.',
  },
  {
    pregunta: '¿Puedo pedir un menú especial o armar mi propio almuerzo?',
    respuesta:
      'El almuerzo del día depende del menú disponible esa fecha. Si quieres un menú especial o una preparación distinta, cuéntanos qué necesitas y llegamos a un acuerdo para complacerte. Para eventos, empresas o pedidos grandes sí armamos contigo una propuesta de menú completa.',
  },
  {
    pregunta: '¿Hacen pedidos para empresas, eventos o academias?',
    respuesta:
      'Sí, llevamos el almuerzo a oficinas, obras, eventos y academias de baile, desde 10 almuerzos diarios, con hora fija de entrega acordada contigo. Escríbenos por WhatsApp para cotizar.',
  },
  {
    pregunta: '¿Cómo funciona el pago en pedidos empresariales con cuenta de cobro?',
    respuesta:
      'En pedidos empresariales con cuenta de cobro es necesario un abono previo o el pago total antes de la entrega. Esto nos permite garantizar tu almuerzo y el de todo tu equipo.',
  },
  {
    pregunta: '¿Necesito descargar una app o crear una cuenta?',
    respuesta: 'No. Pides por WhatsApp y listo, sin apps ni registros.',
  },
]
