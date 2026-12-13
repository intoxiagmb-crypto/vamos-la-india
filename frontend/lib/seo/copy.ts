import type { Locale } from "../types";
import type { PageKey } from "../routes";

type Copy = Record<PageKey, readonly [string, string]>;
export const pageCopy: Record<Locale, Copy> = {
  es: {
    blog: ["Blog de viajes a India: agencias, Rajastán y Agra", "Guías para comparar agencias de viajes a India, preparar un circuito por Rajastán y visitar Agra. Consejos, fuentes y preguntas antes de reservar."],
    home: ["Viajes a India en español | Vamos a La India", "Operador turístico en Delhi para viajes por India y Nepal. Compara rutas, itinerarios y servicios y solicita una propuesta para tu viaje en español."],
    tours: ["Circuitos por India y Nepal", "Compara circuitos por el Tríangulo Dorado, Rajastán, Varanasi, Kerala, el Himalaya y Nepal. Consulta días, rutas y servicios de cada paquete."],
    destinations: ["Destinos para viajar por India y Nepal", "Explora Delhi, Agra, Jaipur, Varanasi, Rajastán, Kerala y Nepal. Descubre sus lugares de interés y los circuitos que visitan cada destino."],
    experiences: ["Experiencias culturales en India y Nepal", "Consulta experiencias y actividades para completar tu circuito por India y Nepal. Revisa qué está incluido y qué se puede añadir a cada viaje."],
    about: ["Operador turístico en Delhi: quiénes somos", "Conoce Vamos a La India, operador turístico con sede en Delhi y circuitos culturales por India y Nepal. Descubre nuestra forma de planificar tu viaje."],
    gallery: ["Galería de destinos de India y Nepal", "Explora imágenes de los destinos de nuestros circuitos por India y Nepal y encuentra las rutas relacionadas para planificar tu viaje."],
    contact: ["Contacta con Vamos a La India en Delhi", "Solicita una propuesta de viaje por India y Nepal. Comparte fechas, número de viajeros, destinos y preferencias con el equipo de Vamos a La India."],
    guide: ["Cómo elegir tu circuito por India y Nepal", "Compara itinerarios de 7, 8, 11 y 14 días, revisa servicios y prepara tu consulta. Respuestas claras para organizar tu viaje a India en español."],
    privacy: ["Privacidad", "Información sobre las consultas y el uso de datos en el sitio web de Vamos a La India."],
    terms: ["Condiciones de los viajes", "Información sobre itinerarios, presupuestos personalizados, disponibilidad y confirmación de servicios con Vamos a La India."],
  },
  en: {
    blog: ["India Travel Blog: Companies, Rajasthan & Agra", "Compare India travel companies, choose a tour operator and plan Rajasthan and Agra trips with practical guides, official sources and booking checklists."],
    home: ["India & Nepal Tour Operator | Vamos a La India", "Delhi-based tour operator for cultural journeys in India and Nepal. Compare itineraries, destinations and included services, then request a travel proposal."],
    tours: ["India & Nepal Tour Packages", "Compare Golden Triangle, Rajasthan, Varanasi, Kerala, Himalayan and Nepal tour packages. Explore day-by-day routes, duration and included services."],
    destinations: ["India & Nepal Travel Destinations", "Explore Delhi, Agra, Jaipur, Varanasi, Rajasthan, Kerala and Nepal. Discover attractions and find itineraries visiting each destination."],
    experiences: ["Cultural Experiences in India & Nepal", "Explore activities and experiences for your India and Nepal itinerary. Check which services are included and which can be added to your chosen tour."],
    about: ["About Our Delhi-Based Tour Company", "Meet Vamos a La India, a Delhi-based tour operator offering cultural itineraries across India and Nepal. Learn how to plan your trip with our team."],
    gallery: ["India & Nepal Destination Gallery", "Explore destination images from our India and Nepal travel catalogue and follow the related itineraries to plan your journey."],
    contact: ["Contact Vamos a La India in Delhi", "Request an India or Nepal travel proposal. Share your dates, number of travellers, preferred destinations and trip requirements with our team."],
    guide: ["How to Choose an India & Nepal Tour", "Compare 7, 8, 11 and 14-day itineraries, understand included services and prepare your travel enquiry. Practical answers based on our tour catalogue."],
    privacy: ["Privacy", "Information about enquiries and data use on the Vamos a La India website."],
    terms: ["Tour Terms", "Information about itineraries, tailored quotations, availability and service confirmation with Vamos a La India."],
  },
  hi: {
    blog: ["भारत यात्रा ब्लॉग: ट्रैवल कंपनियाँ, राजस्थान और आगरा", "भारत की ट्रैवल कंपनियों की तुलना, एजेंसी चुनने के सवाल और राजस्थान व आगरा की यात्रा के उपयोगी लेख पढ़ें। स्रोत और संबंधित टूर भी देखें।"],
    home: ["भारत और नेपाल टूर ऑपरेटर | Vamos a La India", "दिल्ली स्थित टूर ऑपरेटर के साथ भारत और नेपाल की सांस्कृतिक यात्राएँ। यात्रा कार्यक्रम, गंतव्य और शामिल सेवाएँ देखें और अपनी यात्रा का प्रस्ताव माँगें।"],
    tours: ["भारत और नेपाल के टूर पैकेज", "स्वर्ण त्रिभुज, राजस्थान, वाराणसी, केरल, हिमालय और नेपाल के टूर पैकेज की तुलना करें। हर यात्रा की अवधि, दिनवार कार्यक्रम और सेवाएँ देखें।"],
    destinations: ["भारत और नेपाल के पर्यटन स्थल", "दिल्ली, आगरा, जयपुर, वाराणसी, राजस्थान, केरल और नेपाल के पर्यटन स्थल जानें। हर गंतव्य से जुड़े यात्रा कार्यक्रम देखें।"],
    experiences: ["भारत और नेपाल के सांस्कृतिक अनुभव", "अपनी भारत और नेपाल यात्रा के लिए गतिविधियाँ और सांस्कृतिक अनुभव देखें। पैकेज में शामिल सेवाओं और वैकल्पिक अनुभवों की जानकारी लें।"],
    about: ["दिल्ली स्थित हमारी टूर कंपनी के बारे में", "Vamos a La India के बारे में जानें। दिल्ली स्थित हमारी टीम भारत और नेपाल की सांस्कृतिक यात्राओं के कार्यक्रम तैयार करती है।"],
    gallery: ["भारत और नेपाल के पर्यटन स्थलों की गैलरी", "भारत और नेपाल के पर्यटन स्थलों की तस्वीरें देखें और उनसे जुड़े यात्रा कार्यक्रमों के माध्यम से अपना सफर चुनें।"],
    contact: ["Vamos a La India से संपर्क करें", "भारत और नेपाल यात्रा के प्रस्ताव के लिए अपनी तारीखें, यात्रियों की संख्या, पसंदीदा गंतव्य और आवश्यकताएँ हमारी टीम को बताएँ।"],
    guide: ["भारत और नेपाल का टूर कैसे चुनें", "7, 8, 11 और 14 दिनों की यात्राओं की तुलना करें। शामिल सेवाएँ समझें और यात्रा संबंधी पूछताछ तैयार करें। हमारे पैकेज पर आधारित उपयोगी जानकारी।"],
    privacy: ["गोपनीयता", "Vamos a La India वेबसाइट पर पूछताछ और डेटा के उपयोग से जुड़ी जानकारी।"],
    terms: ["यात्रा की शर्तें", "Vamos a La India के यात्रा कार्यक्रम, व्यक्तिगत कोटेशन, उपलब्धता और सेवाओं की पुष्टि से जुड़ी जानकारी।"],
  },
};
