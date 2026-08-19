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
  horario: 'Lunes a viernes · 11:30 a 2:00 p.m.',
  pedidosHasta: '10:00 a.m.',
}

export const combo = {
  nombre: 'Almuerzo completo',
  precio: 'Desde $16.000',
  nota: 'Precio desde $16.000, según el menú del día.',
  // Big centered caption shown at the peak of the hero's scroll-in moment.
  momento: 'El almuerzo completo.',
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
      detalle: 'Natural del día, en agua o leche. Mora, lulo, maracuyá o guanábana.',
      etiqueta: '350 ml',
    },
    {
      titulo: 'La gelatina',
      detalle: 'Gelatina de la casa para cerrar el almuerzo.',
      etiqueta: 'de la casa',
    },
  ],
  bajoDemanda:
    'Contamos con menús bajo demanda para gustos o dietas especiales. Escríbenos por WhatsApp y lo cotizamos.',
}

export const armaTuMenu = {
  rotulo: 'A tu gusto',
  titulo: 'Arma tu menú, nosotros lo cocinamos.',
  texto: 'Manejamos cualquier menú colombiano. Dinos qué se te antoja y lo preparamos como en casa.',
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
  nota: 'Escríbenos por WhatsApp con lo que se te antoje y armamos el menú contigo, para ti o para todo tu equipo.',
}

// Written as an order ticket: three steps, each a line-item with its own time.
export const howItWorks = {
  eyebrow: 'Cómo pedir',
  titulo: 'Tan fácil como mandar un mensaje.',
  steps: [
    {
      label: 'Pedido',
      detail: 'Nos escribes por WhatsApp: cuántos almuerzos y a dónde llegan.',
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
      time: '11:30 a.m. – 2:00 p.m.',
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
    'Llevamos el almuerzo a oficinas, obras, eventos y academias de baile: si en tu equipo o actividad almuerzan varios, no tienen que salir a buscar. Cotizamos por cantidad, llegamos a una sola hora acordada y facturamos al cierre del mes.',
  puntos: [
    'Desde 10 almuerzos diarios',
    'Oficinas, obras, eventos y academias de baile',
    'Hora fija de entrega, acordada contigo',
    'Menú de la semana por anticipado',
    'Cuenta de cobro mensual',
  ],
}

// Kept in sync by hand with the FAQPage JSON-LD in index.html — if you edit the
// questions or answers here, update that block too.
export const faq = [
  {
    pregunta: '¿Cómo hago un pedido?',
    respuesta:
      'Nos escribes por WhatsApp con cuántos almuerzos quieres y a dónde llegan. Te confirmamos hora exacta de entrega y punto de encuentro en minutos.',
  },
  {
    pregunta: '¿Hasta qué hora puedo pedir?',
    respuesta:
      'Hasta las 10:00 a.m. para el almuerzo del día. Entregamos de lunes a viernes entre 11:30 a.m. y 2:00 p.m. Para contrataciones y pedidos en cantidad no aplica esta hora: se coordinan solo con anticipación.',
  },
  {
    pregunta: '¿Cuánto cuesta el almuerzo y qué incluye?',
    respuesta:
      'Desde $16.000, según el menú del día. Incluye plato fuerte, sopa o arroz con leche, jugo natural y gelatina.',
  },
  {
    pregunta: '¿Hacen pedidos para empresas, eventos o academias?',
    respuesta:
      'Sí, llevamos el almuerzo a oficinas, obras, eventos y academias de baile, desde 10 almuerzos diarios, con hora fija de entrega acordada contigo y cuenta de cobro mensual. Escríbenos por WhatsApp para cotizar.',
  },
  {
    pregunta: '¿Necesito descargar una app o crear una cuenta?',
    respuesta: 'No. Pides por WhatsApp y listo, sin apps ni registros.',
  },
]
