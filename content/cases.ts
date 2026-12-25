type T = { es: string; en: string };
type L = { es: string[]; en: string[] };

export type Case = {
  id: string;
  slug: T;
  name: string;
  status: "production" | "demo";
  url: string;
  sector: T;
  title: T;
  summary: T;
  challenge: L;
  solution: L;
  modules: { name: T; text: T }[];
  operation: T;
  images: { src: string; width: number; height: number; alt: T; caption: T }[];
};

/**
 * Solo hechos comprobables. SystemTravels: tomado de systemtravels.app (diciembre de 2026).
 * Agendador y StockIA: de la descripción que ya publicaba ludoia.com; ampliar cuando haya más datos.
 */
export const CASES: Case[] = [
  {
    id: "systemtravels",
    slug: { es: "systemtravels", en: "systemtravels" },
    name: "SystemTravels",
    status: "production",
    url: "https://systemtravels.app",
    sector: { es: "Agencias de viajes", en: "Travel agencies" },
    title: { es: "SystemTravels: una agencia de viajes en un solo sistema", en: "SystemTravels: a travel agency in one system" },
    summary: {
      es: "Clientes, reservas, pagos, funcionarios y reportes de una agencia de viajes, en una sola plataforma.",
      en: "A travel agency's clients, bookings, payments, staff and reports, in one platform.",
    },
    challenge: {
      es: [
        "Una agencia de viajes cotiza, reserva, cobra y liquida proveedores al mismo tiempo. Cuando cada paso vive en una herramienta distinta, el asesor sabe en qué va su cliente, pero la dirección no sabe en qué va la agencia.",
        "Además no todos deben ver lo mismo: un asesor, un contador y un administrador necesitan permisos diferentes sobre la misma información.",
      ],
      en: [
        "A travel agency quotes, books, collects and settles with suppliers all at once. When each step lives in a different tool, the agent knows where their client stands, but management can't see where the agency stands.",
        "And not everyone should see the same things: an agent, an accountant and an administrator need different permissions over the same information.",
      ],
    },
    solution: {
      es: [
        "Una plataforma multiempresa: cada agencia entra a su propio entorno, con su marca, sus sedes y sus políticas comerciales, sobre una misma base de software que se mantiene una sola vez.",
        "Los permisos se definen por rol, y los reportes se alimentan de la operación diaria en lugar de armarse a mano al cierre del mes.",
      ],
      en: [
        "A multi-tenant platform: each agency works in its own environment, with its own brand, branches and commercial policies, on a single codebase that's maintained once.",
        "Permissions are set by role, and reports draw on daily operations instead of being assembled by hand at month end.",
      ],
    },
    modules: [
      { name: { es: "Reservas y cotizaciones", en: "Bookings and quotes" }, text: { es: "El recorrido del cliente, desde la cotización hasta la reserva y el pago.", en: "The client's path from quote to booking and payment." } },
      { name: { es: "Roles por funcionario", en: "Staff roles" }, text: { es: "Administradores, asesores, contabilidad y perfiles operativos con permisos propios.", en: "Administrators, agents, accounting and operations, each with their own permissions." } },
      { name: { es: "Configuración de agencia", en: "Agency setup" }, text: { es: "Datos corporativos, marca, sedes y políticas que se aplican a cada documento.", en: "Company details, brand, branches and policies applied to every document." } },
      { name: { es: "Reportes interactivos", en: "Interactive reports" }, text: { es: "Ventas por asesor, rentabilidad y ocupación para la dirección.", en: "Sales by agent, profitability and occupancy for management." } },
      { name: { es: "Asesor con IA", en: "AI advisor" }, text: { es: "Un asistente que responde dudas sobre el sistema, conectado a Claude.", en: "An assistant that answers questions about the system, connected to Claude." } },
    ],
    operation: {
      es: "SystemTravels está en producción y lo usan clientes reales. Cualquier agencia puede crear su cuenta y probarlo durante 7 días sin registrar una tarjeta.",
      en: "SystemTravels is in production with real customers. Any agency can create an account and try it for 7 days without a credit card.",
    },
    images: [
      {
        src: "/cases/systemtravels-panel.webp", width: 1032, height: 656,
        alt: { es: "Panel de SystemTravels con reservas, ventas y cotizaciones del mes", en: "SystemTravels dashboard with the month's bookings, sales and quotes" },
        caption: { es: "Vista del panel publicada en systemtravels.app. Las cifras son datos de demostración.", en: "Dashboard view published on systemtravels.app (in Spanish). The figures are demo data." },
      },
    ],
  },
  {
    id: "agendador",
    slug: { es: "agendador", en: "agendador" },
    name: "Agendador",
    status: "production",
    url: "https://agendador.ludoia.com",
    sector: { es: "Negocios que atienden con cita", en: "Appointment-based businesses" },
    title: { es: "Agendador: citas y reservas sin cruces", en: "Agendador: bookings without clashes" },
    summary: {
      es: "Reservas, recordatorios automáticos y varios calendarios sincronizados, para negocios que atienden con cita.",
      en: "Bookings, automatic reminders and several calendars in sync, for businesses that run on appointments.",
    },
    challenge: {
      es: [
        "Agendar por mensajes funciona hasta que dos personas quedan a la misma hora, alguien olvida su cita o el calendario del profesional no coincide con el de la recepción.",
        "El problema no es tener un calendario, sino que haya varios y ninguno sea el definitivo.",
      ],
      en: [
        "Scheduling over messages works until two people get the same slot, someone forgets their appointment, or the professional's calendar doesn't match the front desk's.",
        "The problem isn't lacking a calendar. It's having several, none of which is the final word.",
      ],
    },
    solution: {
      es: [
        "Agendador concentra la disponibilidad en un solo lugar y la sincroniza con los calendarios que cada persona ya usa.",
        "Los recordatorios salen solos, sin que alguien tenga que escribir uno por uno.",
      ],
      en: [
        "Agendador keeps availability in one place and syncs it with the calendars each person already uses.",
        "Reminders go out by themselves, without anyone writing them one at a time.",
      ],
    },
    modules: [
      { name: { es: "Gestión de reservas", en: "Booking management" }, text: { es: "Crear, mover y cancelar citas sobre la disponibilidad real.", en: "Create, move and cancel appointments against real availability." } },
      { name: { es: "Agendamiento inteligente", en: "Smart scheduling" }, text: { es: "Propone horarios según la disponibilidad de cada agenda.", en: "Suggests times based on each calendar's availability." } },
      { name: { es: "Recordatorios automáticos", en: "Automatic reminders" }, text: { es: "Avisos previos a la cita, sin trabajo manual.", en: "Notices before the appointment, with no manual work." } },
      { name: { es: "Varios calendarios", en: "Multiple calendars" }, text: { es: "Sincronización entre las agendas de distintas personas.", en: "Sync across different people's calendars." } },
    ],
    operation: {
      es: "Agendador está en producción y lo usan clientes reales para manejar sus citas.",
      en: "Agendador is in production, and real customers use it to run their appointments.",
    },
    images: [],
  },
  {
    id: "stockia",
    slug: { es: "stockia", en: "stockia" },
    name: "StockIA",
    status: "demo",
    url: "https://stock.ludoia.com",
    sector: { es: "Inventario en varias bodegas", en: "Multi-warehouse inventory" },
    title: { es: "StockIA: demo de inventario con IA", en: "StockIA: an AI inventory demo" },
    summary: {
      es: "Producto propio de Ludoia. Una demo que puedes explorar para ver cómo abordamos inventario y predicción.",
      en: "Ludoia's own product. A demo you can explore to see how we approach inventory and forecasting.",
    },
    challenge: {
      es: ["Con varias bodegas, saber cuánto hay es fácil; saber cuándo se va a acabar y dónde sobra es lo difícil. Lo construimos para explorar ese problema."],
      en: ["With several warehouses, knowing how much you have is easy. Knowing when it will run out, and where there's too much, is the hard part. We built this to explore that problem."],
    },
    solution: {
      es: ["StockIA junta las existencias de todas las bodegas, analiza su comportamiento y avisa antes de que un producto falte."],
      en: ["StockIA brings together stock from every warehouse, analyzes how it moves, and warns you before a product runs out."],
    },
    modules: [
      { name: { es: "Varias bodegas", en: "Multiple warehouses" }, text: { es: "Existencias por ubicación en una sola vista.", en: "Stock by location in a single view." } },
      { name: { es: "Análisis predictivo", en: "Predictive analytics" }, text: { es: "Estimación de cuándo se agotará cada producto.", en: "An estimate of when each product will run out." } },
      { name: { es: "Alertas automáticas", en: "Automatic alerts" }, text: { es: "Avisos cuando el inventario necesita atención.", en: "Notices when stock needs attention." } },
    ],
    operation: {
      es: "StockIA no es un proyecto de cliente: es un producto nuestro en etapa de demostración. Lo mostramos para que veas cómo trabajamos, no como caso de éxito.",
      en: "StockIA is not client work. It's our own product, at the demo stage. We show it so you can see how we work, not as a success story.",
    },
    images: [],
  },
];
