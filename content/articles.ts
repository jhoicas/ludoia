type T = { es: string; en: string };

export type Article = {
  id: string;
  slug: T;
  title: T;
  description: T;
  published: string;
  body: T;
};

/** El cuerpo usa el Markdown reducido de components/Prose.tsx: ##, -, 1., |tabla|, **negrita**, [enlace](url). */
export const ARTICLES: Article[] = [
  {
    id: "cost",
    slug: { es: "cuanto-cuesta-un-software-a-la-medida-en-colombia", en: "custom-software-development-cost-colombia" },
    published: "2026-12-25",
    title: {
      es: "Cuánto cuesta un software a la medida en Colombia",
      en: "What custom software costs when you build it in Colombia",
    },
    description: {
      es: "Rangos reales en pesos y dólares por tipo de proyecto, qué hace subir el precio y qué costos no aparecen en la cotización.",
      en: "Real price ranges by project type, how hourly rates compare, what drives the cost up, and what quotes tend to leave out.",
    },
    body: {
      es: `Un software a la medida en Colombia cuesta, en la mayoría de los casos, entre 18 y 100 millones de pesos. Un sitio informativo cuesta menos, y un sistema crítico para varias sedes puede pasar de 280 millones. La diferencia no está en la cantidad de pantallas, sino en cuántos procesos cubre, con qué se conecta y qué pasa si falla.

## Rangos por tipo de proyecto

Estos son los rangos que usamos en Ludoia para una estimación preliminar. Los pesos están calculados a una tasa de referencia de $4.000 por dólar.

| Tipo de proyecto | Dólares | Pesos | Tiempo |
| Sitio informativo | US$1.500 a 3.500 | $6 a 14 millones | 1 a 3 semanas |
| Primera versión de un sistema | US$4.500 a 10.000 | $18 a 40 millones | 3 a 6 semanas |
| Plataforma con integraciones | US$11.000 a 25.000 | $44 a 100 millones | 6 a 12 semanas |
| Sistema crítico o de varias sedes | Desde US$28.000 | Desde $112 millones | 12 semanas o más |

Compáralos con lo que publican otras empresas del país. [Coltek](https://coltek.com.co/blog/software-a-la-medida-que-es-cuanto-cuesta-y-cuando-conviene/) ubica una primera versión funcional entre 15 y 50 millones, y un sistema empresarial mediano entre 50 y 150 millones. [Think TIC](https://thinktic.co/blog/2026/10/26/cuanto-cuesta-desarrollar-software-a-la-medida-colombia/) calcula entre 28 y 65 millones para una aplicación de gestión en una mediana empresa. Son cifras de proveedores, no estadísticas oficiales, pero coinciden en el orden de magnitud.

## Qué hace subir el precio

- **Integraciones.** Conectar facturación electrónica, bancos o un sistema antiguo suele costar más que las pantallas que las usan, porque dependes de reglas y tiempos de terceros.
- **Roles y permisos.** Que cada persona vea solo lo suyo multiplica los casos que hay que construir y probar.
- **Datos existentes.** Migrar cinco años de hojas de cálculo implica limpiarlos primero.
- **Disponibilidad.** Un sistema que no puede caerse necesita respaldos, monitoreo y pruebas que uno interno quizá no.
- **Alcance sin definir.** Es el factor más caro. Cada cambio a mitad de camino se paga dos veces: al construir y al rehacer.

## Los costos que no aparecen en la cotización

Pregunta por estos antes de comparar precios:

- **Mantenimiento.** Coltek sugiere reservar cada año entre el 15 % y el 20 % de lo que costó el desarrollo.
- **Infraestructura.** Servidores, correos, mapas o mensajes de WhatsApp se pagan por uso. Lo sano es que estén a tu nombre.
- **Tiempo de tu equipo.** Alguien tiene que responder dudas y probar cada entrega. Sin esa persona, el proyecto se retrasa aunque el proveedor cumpla.

## Cómo gastar menos sin comprar algo peor

1. **Empieza por un solo proceso.** El que más duele. Una primera versión en uso enseña más que un documento de cien páginas.
2. **Escribe qué queda por fuera.** Una lista corta de "esto no va en la primera versión" evita la mitad de las discusiones.
3. **Pide entregas que puedas usar.** Si cada etapa funciona por sí sola, puedes parar cuando el valor ya esté cubierto.
4. **Descarta la cotización más baja si no hace preguntas.** Quien no pregunta no sabe qué está cotizando.

## Cuándo no vale la pena

Si un producto del mercado cubre el 80 % de lo que necesitas y el resto no te diferencia, cómpralo. Lo explicamos en [Excel frente a software propio](/es/recursos/excel-o-software-a-la-medida).`,
      en: `Most custom software projects we size in Colombia land between US$4,500 and US$25,000. Informational sites cost less, and critical systems that serve many locations start around US$28,000. What moves the number isn't how many screens there are. It's how many processes the software covers, what it connects to, and what happens if it fails.

## Ranges by project type

These are the ranges Ludoia uses for preliminary estimates.

| Project type | Investment | Timeline |
| Informational site | US$1,500 to 3,500 | 1 to 3 weeks |
| First version of a system | US$4,500 to 10,000 | 3 to 6 weeks |
| Platform with integrations | US$11,000 to 25,000 | 6 to 12 weeks |
| Critical or multi-site system | From US$28,000 | 12 weeks or more |

## How rates compare

Agencies in Medellín listed on [Clutch](https://clutch.co/co/developers/medellin) mostly publish rates of US$25 to 49 or US$50 to 99 per hour. These are self-reported and the final contract depends on seniority and scope, so use them to spot outliers rather than to pick a winner.

An hourly rate on its own tells you little. A senior engineer who asks the right question on day two can save you a month of rework. Compare what gets delivered and accepted, not just the hour.

## What drives the cost up

- **Integrations.** Connecting a payment gateway, an ERP or a legacy system often costs more than the screens that use it, because you depend on someone else's rules and schedule.
- **Roles and permissions.** Making sure each person sees only what they should multiplies the cases to build and test.
- **Existing data.** Migrating five years of spreadsheets means cleaning them first.
- **Availability.** A system that can't go down needs backups, monitoring and testing that an internal tool may not.
- **Undefined scope.** This is the expensive one. You pay for every mid-project change twice: once to build it and once to redo it.

## What quotes tend to leave out

- **Maintenance.** One Colombian vendor, [Coltek](https://coltek.com.co/blog/software-a-la-medida-que-es-cuanto-cuesta-y-cuando-conviene/), suggests setting aside 15% to 20% of the build cost every year.
- **Infrastructure.** Servers, email, maps and messaging are billed by use. Keep those accounts in your name.
- **Your team's time.** Someone has to answer questions and test each delivery. Without that person the project slips, even when the vendor delivers.

## How to spend less without buying something worse

1. **Start with one process.** Pick the one that hurts most. A first version in use teaches you more than a hundred-page document.
2. **Write down what's out.** A short list of what won't be in version one prevents half the arguments.
3. **Ask for deliveries you can use.** If each stage works on its own, you can stop once you have the value you need.
4. **Drop the lowest bid if it came with no questions.** A vendor who doesn't ask doesn't know what they're pricing.

## When it isn't worth it

If an existing product covers 80% of what you need, and the rest doesn't set you apart, buy it. We cover that decision in [Excel or custom software](/en/insights/excel-vs-custom-software).`,
    },
  },
  {
    id: "excel",
    slug: { es: "excel-o-software-a-la-medida", en: "excel-vs-custom-software" },
    published: "2026-12-25",
    title: {
      es: "Excel o software propio: cuándo dar el paso",
      en: "Excel or custom software: when to make the move",
    },
    description: {
      es: "Señales concretas de que tu operación superó a Excel, cuándo conviene quedarse y cómo migrar sin perder datos.",
      en: "Concrete signs that your operation has outgrown Excel, when staying put is smarter, and how to migrate without losing data.",
    },
    body: {
      es: `Excel es la mejor herramienta para empezar casi cualquier proceso. Es barato, todos lo conocen y se cambia en segundos. El problema aparece cuando deja de ser una hoja de cálculo y se convierte, sin que nadie lo decida, en el sistema de la empresa.

## Cinco señales de que ya no cabe

- **Hay más de una versión verdadera.** Si alguien pregunta "¿cuál es el archivo bueno?", ya tienes un problema de datos.
- **Una persona es el sistema.** Solo ella entiende las fórmulas, y sus vacaciones se planean alrededor del cierre de mes.
- **No sabes quién cambió qué.** Un precio aparece distinto y no hay forma de reconstruir cuándo pasó.
- **Copias datos entre archivos.** Cada copia es una oportunidad de error que nadie va a notar a tiempo.
- **Todos ven todo.** Quien necesita consultar una dirección también puede ver los salarios.

Con una sola señal, ordena el archivo. Con tres o más, el costo de seguir igual probablemente supera al de cambiar.

## El límite no es solo teórico

Una hoja de Excel admite [1.048.576 filas](https://support.microsoft.com/en-us/office/excel-specifications-and-limits-1672b34d-7043-467e-8e27-269d656771c3), pero los archivos con el formato antiguo .xls solo llegan a 65.536. En 2020, el sistema de salud pública de Inglaterra [dejó por fuera casi 16.000 casos de covid-19](https://www.bbc.com/news/technology-54423988) porque usó ese formato para pasar datos entre sistemas y las filas sobrantes se perdieron.

Tu empresa quizá nunca llegue a esa cantidad de filas. La lección es otra: la hoja no avisó.

## Cuándo quedarse en Excel

- El proceso cambia cada semana y aún no sabes cómo debería ser.
- Lo usan una o dos personas.
- Es un análisis puntual, no una operación diaria.
- Si se pierde un día de datos, no pasa nada grave.

Construir software para un proceso que todavía no está claro solo sirve para fijar el desorden.

## Las tres salidas

| Opción | Conviene cuando | Cuidado con |
| Producto listo | Tu proceso es igual al de los demás | Terminar adaptándote tú a la herramienta |
| Herramienta sin código | Es interno, simple y de pocos usuarios | Costos por usuario y límites al crecer |
| Software a la medida | El proceso te diferencia o conecta varios sistemas | Empezar sin alcance definido |

## Cómo migrar sin perder datos

1. **Congela la estructura.** Deja de agregar columnas y acuerda qué significa cada una.
2. **Limpia antes de mover.** Duplicados, fechas en texto y clientes escritos de tres formas se corrigen en la hoja, no en el sistema nuevo.
3. **Pasa un solo proceso.** El que tenga más errores o más manos encima.
4. **Trabaja en paralelo un tiempo corto y con fecha final.** Compara totales a diario. Si coinciden, apaga la hoja.
5. **Deja la hoja en solo lectura.** Si se puede editar, alguien la va a seguir usando.

Si quieres una idea de la inversión antes de decidir, mira [cuánto cuesta un software a la medida](/es/recursos/cuanto-cuesta-un-software-a-la-medida-en-colombia).`,
      en: `Excel is the best tool for starting almost any process. It's cheap, everyone knows it, and you can change it in seconds. The trouble starts when it stops being a spreadsheet and becomes, without anyone deciding it, the company's system.

## Five signs it no longer fits

- **There's more than one true version.** If someone asks "which file is the right one?", you already have a data problem.
- **One person is the system.** Only they understand the formulas, and their vacation gets planned around month end.
- **You can't tell who changed what.** A price is different and there's no way to trace when it happened.
- **You copy data between files.** Every copy is a chance for an error nobody will catch in time.
- **Everyone sees everything.** The person who needs to look up an address can also see salaries.

With one sign, tidy up the file. With three or more, staying put probably costs more than moving.

## The limit isn't just theoretical

An Excel sheet holds [1,048,576 rows](https://support.microsoft.com/en-us/office/excel-specifications-and-limits-1672b34d-7043-467e-8e27-269d656771c3), but files in the older .xls format stop at 65,536. In 2020, England's public health agency [left out nearly 16,000 COVID-19 cases](https://www.bbc.com/news/technology-54423988) because it used that format to move data between systems, and the extra rows were dropped.

Your company may never reach that many rows. The lesson is a different one: the sheet didn't warn anybody.

## When to stay in Excel

- The process changes weekly and you don't yet know what it should look like.
- One or two people use it.
- It's a one-off analysis, not a daily operation.
- Losing a day of data wouldn't be serious.

Building software for a process that isn't clear yet only sets the mess in stone.

## Three ways out

| Option | Works when | Watch out for |
| Off-the-shelf product | Your process is like everyone else's | Ending up adapting to the tool |
| No-code tool | It's internal, simple and has few users | Per-user pricing and limits as you grow |
| Custom software | The process sets you apart or ties several systems together | Starting without a defined scope |

## How to migrate without losing data

1. **Freeze the structure.** Stop adding columns and agree on what each one means.
2. **Clean before you move.** Duplicates, dates stored as text and customers spelled three ways get fixed in the sheet, not in the new system.
3. **Move one process.** Choose the one with the most errors or the most hands on it.
4. **Run both in parallel, briefly, with an end date.** Compare totals daily. When they match, retire the sheet.
5. **Make the old sheet read-only.** If people can edit it, someone will keep using it.

For a sense of the investment before you decide, see [what custom software costs](/en/insights/custom-software-development-cost-colombia).`,
    },
  },
  {
    id: "vendor",
    slug: { es: "como-elegir-empresa-de-desarrollo-de-software", en: "how-to-choose-a-software-development-company" },
    published: "2026-12-25",
    title: {
      es: "Cómo elegir una empresa de desarrollo de software",
      en: "How to choose a software development company",
    },
    description: {
      es: "Las preguntas que separan a un buen proveedor de uno riesgoso, qué debe decir el contrato y las señales de alerta.",
      en: "The questions that separate a good vendor from a risky one, what the contract must say, and the red flags to watch for.",
    },
    body: {
      es: `La mayoría de los proyectos de software que salen mal no fallan por la tecnología. Fallan porque nadie acordó qué era "terminado", porque el código quedó en manos del proveedor o porque quien vendió no era quien iba a construir. Todo eso se puede detectar antes de firmar.

## Preguntas para la primera reunión

1. **¿Quién va a escribir el código y puedo hablar con esa persona?** Si solo hablas con ventas, el mensaje se va a deformar en el camino.
2. **¿Qué harían primero y qué dejarían por fuera?** Un buen proveedor recorta. Uno riesgoso dice que sí a todo.
3. **¿Puedo ver algo que tengan funcionando hoy?** Una dirección que puedas abrir vale más que una presentación.
4. **¿Qué salió mal en un proyecto reciente y qué cambiaron?** Quien nunca ha tenido un problema no te lo está contando.
5. **¿En qué cuentas van a quedar el código y los servidores?** La respuesta correcta es "en las tuyas".
6. **¿Qué pasa si quiero irme a mitad de camino?** Debe haber un procedimiento, no un silencio.

## Lo que el contrato debe decir

- **Propiedad del código.** Cesión de los derechos patrimoniales a tu favor, por escrito. En Colombia no basta con haber pagado: la cesión debe quedar expresa.
- **Criterios de aceptación.** Qué debe funcionar para dar cada etapa por recibida y pagarla.
- **Confidencialidad.** Firmada antes de que entregues datos o detalles sensibles.
- **Datos personales.** Si van a tratar datos de tus clientes, con qué finalidad y con qué medidas.
- **Garantía.** Cuánto tiempo corrigen errores sin costo y qué cuenta como error.
- **Salida.** Entrega de accesos, código y documentación si la relación termina.

## Señales de alerta

- Un precio cerrado sin haber hecho preguntas.
- Un pago del 100 % por adelantado.
- "El código es nuestro, pero te damos licencia", mencionado al final.
- Casos de éxito sin nombre, sin enlace y con porcentajes muy redondos.
- Nadie menciona pruebas, respaldos ni qué pasa después de publicar.

## Freelance, firma pequeña o consultora grande

| | A favor | En contra |
| Freelance | Precio y trato directo | Si se enferma o se va, el proyecto se detiene |
| Firma pequeña | Hablas con quien construye y hay respaldo | Capacidad limitada para proyectos muy grandes |
| Consultora grande | Capacidad y procesos formales | Montos mínimos altos y más intermediarios |

Ludoia es una firma pequeña, así que tenemos un interés en esta comparación. Úsala como punto de partida y verifica cada punto con quien estés evaluando, incluidos nosotros.

## Cómo comparar propuestas

Entrega a todos el mismo documento de una página: qué proceso quieres mejorar, quién lo usa, con qué se conecta y qué es indispensable. Luego compara tres cosas: qué entendieron, qué dejaron por fuera y qué preguntaron. El precio se compara al final.

Revisa también reseñas de terceros. En la [encuesta de 2026 de G2](https://company.g2.com/news/buyer-behavior-2026), los sitios de reseñas fueron la fuente que más influyó al armar la lista de proveedores de software.

Si puedes, contrata primero algo pequeño. Un diagnóstico o una primera etapa corta te muestra cómo trabaja el equipo con poco dinero en juego.`,
      en: `Most software projects that go wrong don't fail because of technology. They fail because nobody agreed on what "done" meant, because the vendor kept control of the code, or because the person who sold the project wasn't the one building it. You can catch all of that before you sign.

## Questions for the first meeting

1. **Who will write the code, and can I talk to them?** If you only speak with sales, the message will get distorted on the way.
2. **What would you build first, and what would you leave out?** A good vendor cuts scope. A risky one says yes to everything.
3. **Can I see something you have running today?** A URL you can open is worth more than a deck.
4. **What went wrong on a recent project, and what did you change?** A vendor who has never had a problem isn't telling you about it.
5. **Whose accounts will hold the code and servers?** The right answer is "yours".
6. **What happens if I want to leave halfway through?** There should be a procedure, not a pause.

## What the contract should say

- **Code ownership.** A written assignment of rights to you. "Work for hire" wording has a specific meaning in the US and may not cover a foreign contractor on its own, so ask your lawyer for an explicit assignment.
- **Acceptance criteria.** What has to work for each stage to be accepted and paid.
- **Confidentiality.** Signed before you share data or sensitive details.
- **Personal data.** If they'll process your customers' data, a data processing agreement. GDPR Article 28 requires one when you're the controller.
- **Warranty.** How long bugs are fixed at no cost, and what counts as a bug.
- **Exit.** Handover of access, code and documentation if the relationship ends.

## Red flags

- A fixed price with no questions asked.
- 100% payment up front.
- "The code is ours, but you get a license", mentioned late.
- Success stories with no name, no link and very round percentages.
- Nobody brings up testing, backups or what happens after launch.

## Checks for a nearshore team

- **Real overlap.** Ask for working hours in your time zone, in winter and in summer. Colombia stays on UTC-5 all year, so the difference with the US changes when your clocks do.
- **Written English.** Ask for a sample spec or pull request description. Most of the work happens in writing.
- **Continuity.** Ask who covers when someone is out.

## Freelancer, small firm or large consultancy

| | In favor | Against |
| Freelancer | Price and direct contact | If they get sick or leave, the project stops |
| Small firm | You talk to the people building it, with backup | Limited capacity for very large projects |
| Large consultancy | Capacity and formal processes | High minimums and more layers in between |

Ludoia is a small firm, so we have a stake in this comparison. Treat it as a starting point and check each item with whoever you're evaluating, including us.

## How to compare proposals

Give everyone the same one-page brief: which process you want to improve, who uses it, what it connects to and what's essential. Then compare three things: what they understood, what they left out and what they asked. Look at price last.

Check third-party reviews too. In [G2's 2026 survey](https://company.g2.com/news/buyer-behavior-2026), review sites were the most influential source when buyers built their software shortlist.

If you can, buy something small first. A diagnosis or a short first stage shows you how the team works with little money at stake.`,
    },
  },
];
