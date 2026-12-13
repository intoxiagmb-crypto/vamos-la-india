import type { Locale } from "../types";

export const guideCopy: Record<Locale, {
  heading: string; intro: string; identity: string; compare: string;
  columns: [string, string, string]; questionsTitle: string;
  questions: { question: string; answer: string }[];
  checklistTitle: string; checklist: string[]; contact: string; allTours: string; link: string;
}> = {
  es: {
    heading: "Cómo elegir tu viaje a India y Nepal",
    intro: "Empieza por los días disponibles y los lugares que quieres conocer. Esta guía compara rutas del catálogo de Vamos a La India y explica qué revisar antes de solicitar un presupuesto.",
    identity: "Vamos a La India es un operador turístico con sede en Delhi, India, que ofrece circuitos culturales por India y Nepal. En cada paquete puedes consultar el itinerario diario, los destinos y los servicios indicados antes de contactar con el equipo.",
    compare: "Compara rutas y duración", columns: ["Circuito", "Duración", "Ruta"],
    questionsTitle: "Respuestas para preparar tu viaje",
    questions: [
      { question: "¿Qué recorrido permite conocer Delhi, Agra y Jaipur?", answer: "El circuito Tríangulo Dorado del catálogo tiene 6 noches y 7 días. Incluye Delhi, Jaipur, Fatehpur Sikri y Agra, con regreso a Delhi. Consulta el programa completo para ver el orden de las visitas y los servicios de cada día." },
      { question: "¿Puedo combinar el Tríangulo Dorado con Varanasi o Nepal?", answer: "Sí. El catálogo incluye una ruta con Varanasi de 7 noches y 8 días y otra con Nepal de 10 noches y 11 días. Son itinerarios distintos: compara los traslados y las visitas antes de elegir." },
      { question: "¿Cómo se calcula el precio del viaje?", answer: "Solicita una propuesta indicando las fechas, el número de viajeros, el circuito elegido y tus preferencias de alojamiento. El equipo debe confirmar el presupuesto, la disponibilidad y los servicios antes de la reserva; el itinerario publicado no es una confirmación de plaza." },
      { question: "¿Todos los paquetes incluyen los mismos servicios?", answer: "No. Revisa las secciones de servicios incluidos y no incluidos de cada circuito. No presupongas que vuelos, entradas, comidas o actividades opcionales estén incluidos por aparecer mencionados en una ruta; confirma el desglose en tu propuesta." },
      { question: "¿Cómo elijo una agencia para viajar a India?", answer: "Compara un itinerario detallado, datos de contacto verificables y un presupuesto por escrito. Pide confirmación de los hoteles, el idioma del guía, los traslados, las condiciones de pago y cancelación y las reseñas de clientes reales. Una lista de «mejores agencias» no sustituye estas comprobaciones." },
      { question: "¿Qué debo confirmar para una excursión a Rohtang?", answer: "En el circuito Chandigarh–Shimla–Manali la visita a Rohtang está sujeta a la apertura estacional y a las condiciones de acceso. Confirma con el equipo la disponibilidad para tus fechas y la alternativa prevista si el paso no está accesible." },
    ],
    checklistTitle: "Qué enviar para recibir una propuesta", checklist: ["Fechas aproximadas de llegada y salida.", "Número de viajeros y distribución de habitaciones.", "Nombre o código del circuito y destinos prioritarios.", "Preferencias de alojamiento, idioma del guía y actividades.", "Confirmación por escrito de servicios, pago y cancelación antes de reservar."],
    contact: "Solicitar una propuesta", allTours: "Ver todos los circuitos", link: "Guía para elegir tu viaje",
  },
  en: {
    heading: "How to choose your India and Nepal tour",
    intro: "Start with the time you have and the places you want to see. This guide compares routes from the Vamos a La India catalogue and explains what to check before requesting a quote.",
    identity: "Vamos a La India is a tour operator based in Delhi, India, offering cultural journeys across India and Nepal. Each package lists its day-by-day itinerary, destinations and stated services so you can review the details before contacting the team.",
    compare: "Compare routes and duration", columns: ["Tour", "Duration", "Route"],
    questionsTitle: "Answers for planning your trip",
    questions: [
      { question: "Which tour covers Delhi, Agra and Jaipur?", answer: "The Golden Triangle package in our catalogue runs for 6 nights and 7 days. Its route visits Delhi, Jaipur, Fatehpur Sikri and Agra before returning to Delhi. Check the full programme for the order of visits and each day's services." },
      { question: "Can I combine the Golden Triangle with Varanasi or Nepal?", answer: "Yes. The catalogue includes a Varanasi itinerary of 7 nights and 8 days and a Nepal itinerary of 10 nights and 11 days. These are separate routes; compare their transfers and visits before choosing." },
      { question: "How is the trip price confirmed?", answer: "Request a proposal with your travel dates, number of travellers, chosen itinerary and accommodation preferences. The team must confirm the quotation, availability and services before booking; a published itinerary is not a confirmed reservation." },
      { question: "Do all packages include the same services?", answer: "No. Read the included and excluded services for each tour. A flight, entrance ticket, meal or optional activity mentioned in an itinerary should not automatically be treated as included in the price. Confirm the itemised proposal with the team." },
      { question: "How should I choose a tour company in India?", answer: "Compare a detailed itinerary, verifiable contact details and a written quotation. Ask about hotels, guide language, transfers, payment and cancellation terms, and reviews from real customers. A 'top tour companies' list cannot replace these checks." },
      { question: "What should I confirm before a Rohtang excursion?", answer: "The Rohtang visit in the Chandigarh–Shimla–Manali itinerary depends on seasonal opening and access conditions. Confirm availability for your dates and the proposed alternative if the pass is inaccessible." },
    ],
    checklistTitle: "What to include in your enquiry", checklist: ["Approximate arrival and departure dates.", "Number of travellers and room arrangements.", "Tour name or code and the destinations you most want to visit.", "Accommodation preferences, guide language and activities.", "Written confirmation of services, payment and cancellation terms before booking."],
    contact: "Request a travel proposal", allTours: "View all tours", link: "Guide to choosing your trip",
  },
  hi: {
    heading: "भारत और नेपाल की यात्रा कैसे चुनें",
    intro: "पहले तय करें कि आपके पास कितने दिन हैं और आप कौन-सी जगहें देखना चाहते हैं। इस गाइड में Vamos a La India के पैकेज की तुलना और कोटेशन माँगने से पहले जाँचने योग्य बातें दी गई हैं।",
    identity: "Vamos a La India दिल्ली, भारत स्थित टूर ऑपरेटर है, जो भारत और नेपाल की सांस्कृतिक यात्राएँ उपलब्ध कराता है। टीम से संपर्क करने से पहले हर पैकेज में दिनवार कार्यक्रम, गंतव्य और बताई गई सेवाएँ देख सकते हैं।",
    compare: "यात्रा के मार्ग और अवधि की तुलना", columns: ["पैकेज", "अवधि", "मार्ग"],
    questionsTitle: "यात्रा की तैयारी से जुड़े सवाल",
    questions: [
      { question: "दिल्ली, आगरा और जयपुर के लिए कौन-सा पैकेज है?", answer: "हमारे कैटलॉग में स्वर्ण त्रिभुज यात्रा 6 रातों और 7 दिनों की है। इसमें दिल्ली, जयपुर, फतेहपुर सीकरी और आगरा के बाद दिल्ली वापसी शामिल है। भ्रमण का क्रम और हर दिन की सेवाएँ पूरे कार्यक्रम में देखें।" },
      { question: "क्या स्वर्ण त्रिभुज के साथ वाराणसी या नेपाल जा सकते हैं?", answer: "हाँ। कैटलॉग में वाराणसी सहित 7 रातों और 8 दिनों की यात्रा और नेपाल सहित 10 रातों और 11 दिनों की यात्रा है। ये अलग-अलग मार्ग हैं; चुनने से पहले उनके स्थानांतरण और भ्रमण की तुलना करें।" },
      { question: "यात्रा का मूल्य कैसे तय होगा?", answer: "अपनी तारीखें, यात्रियों की संख्या, चुना हुआ पैकेज और होटल की पसंद बताकर प्रस्ताव माँगें। बुकिंग से पहले टीम को कोटेशन, उपलब्धता और सेवाओं की पुष्टि करनी होगी। वेबसाइट पर कार्यक्रम दिखने का अर्थ बुकिंग की पुष्टि नहीं है।" },
      { question: "क्या सभी पैकेज में एक जैसी सेवाएँ शामिल हैं?", answer: "नहीं। हर पैकेज में शामिल और शामिल न की गई सेवाएँ अलग से देखें। कार्यक्रम में किसी उड़ान, प्रवेश टिकट, भोजन या वैकल्पिक गतिविधि का उल्लेख होने भर से उसे मूल्य में शामिल न मानें। प्रस्ताव में उसका विवरण पक्का करें।" },
      { question: "भारत यात्रा के लिए टूर कंपनी कैसे चुनें?", answer: "विस्तृत कार्यक्रम, सत्यापित संपर्क जानकारी और लिखित कोटेशन की तुलना करें। होटल, गाइड की भाषा, स्थानांतरण, भुगतान व रद्द करने की शर्तें और वास्तविक ग्राहकों की समीक्षाएँ जाँचें। केवल 'टॉप टूर कंपनी' की सूची पर निर्भर न रहें।" },
      { question: "रोहतांग भ्रमण से पहले क्या पुष्टि करनी चाहिए?", answer: "चंडीगढ़–शिमला–मनाली पैकेज में रोहतांग भ्रमण मौसमी खुलने और मार्ग की स्थिति पर निर्भर है। अपनी तारीखों के लिए उपलब्धता और दर्रा बंद होने पर वैकल्पिक कार्यक्रम टीम से पूछें।" },
    ],
    checklistTitle: "पूछताछ में क्या जानकारी दें", checklist: ["आगमन और प्रस्थान की संभावित तारीखें।", "यात्रियों की संख्या और कमरों की आवश्यकता।", "पैकेज का नाम या कोड और पसंदीदा गंतव्य।", "होटल की पसंद, गाइड की भाषा और गतिविधियाँ।", "बुकिंग से पहले सेवाओं, भुगतान और रद्द करने की शर्तों की लिखित पुष्टि।"],
    contact: "यात्रा का प्रस्ताव माँगें", allTours: "सभी पैकेज देखें", link: "यात्रा चुनने की गाइड",
  },
};
