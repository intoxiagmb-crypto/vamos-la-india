import type { DestinationItem, Locale } from "../types";

export const regionMembers: Record<string, string[]> = {
  rajasthan: ["jaipur", "mandawa", "bikaner", "jaisalmer", "jodhpur", "ranakpur", "udaipur", "ranthambore"],
  nepal: ["kathmandu"],
};
const content: Record<Locale, Record<string, [string, string, string, string, string]>> = {
  es: {
    rajasthan: ["Rajasthan", "Elige entre ciudades reales, lagos y el desierto",
      "Rajasthan ocupa un lugar central en varias rutas del catálogo, pero no todos los circuitos recorren la misma región. Jaipur forma parte del Triángulo Dorado; una ruta más extensa permite conectar las havelis de Mandawa, Bikaner, Jaisalmer, Jodhpur y los lagos de Udaipur. Decide primero si tu prioridad es el desierto, los palacios o una primera visita que también incluya Delhi y Agra.",
      "Las ciudades de Rajasthan conservan distintas expresiones de la historia regional: fortalezas y palacios, casas mercantiles decoradas y templos. Para comprender sus diferencias, reserva tiempo para recorrer cada ciudad y hablar con tu guía sobre los barrios y edificios incluidos. El nombre de una ciudad en la ruta no implica que todas sus atracciones estén contratadas.",
      "Compara Majestuoso Rajasthan con Safari de Camello, de 14 días, con Royal Rajasthan, de 10 días. El primero incluye una ruta por el desierto; el segundo conecta Agra, Jaipur, Jodhpur, Ranakpur y Udaipur. Revisa cada día antes de elegir: añadir ciudades también añade traslados y cambios de hotel. Confirma las actividades opcionales, las entradas y las condiciones de cualquier experiencia con animales. Si viajas con niños o prefieres un ritmo tranquilo, pide pausas y tiempo libre en lugar de intentar abarcar toda la región."],
    nepal: ["Nepal", "Combina el Triángulo Dorado con el valle de Katmandú",
      "La propuesta de India y Nepal del catálogo se centra en el valle de Katmandú junto con Delhi, Jaipur, Fatehpur Sikri y Agra. Es un circuito cultural entre dos países. No equivale a una expedición al Everest ni a un recorrido completo por todos los paisajes de Nepal. Elige esta combinación si buscas contrastar las ciudades del norte de India con los conjuntos históricos y religiosos del valle.",
      "Katmandú, Patan y Bhaktapur permiten observar distintos espacios urbanos y tradiciones del valle. Los lugares de culto siguen siendo espacios de uso cotidiano, por lo que conviene confirmar las normas de acceso y fotografía con el guía. Organiza las visitas con margen para los desplazamientos y para recorrer los lugares a pie.",
      "El circuito Triángulo Dorado con Nepal tiene 10 noches y 11 días. Consulta el programa para Swayambhunath, Boudhanath y Pashupatinath, además de Patan y Bhaktapur. El vuelo panorámico del Himalaya figura como opcional: confirma precio, operación y política por mal tiempo antes de incluirlo. Revisa los requisitos de entrada de India y Nepal por separado, incluyendo el regreso a India, y deja margen entre conexiones internacionales. La propuesta final debe precisar vuelos, equipaje, traslados, entradas y guía."],
  },
  en: {
    rajasthan: ["Rajasthan", "Choose royal cities, lakes and desert routes",
      "Rajasthan features in several catalogue routes, but each covers a different part of the region. Jaipur belongs to the Golden Triangle; a longer circuit can connect Mandawa's havelis, Bikaner, Jaisalmer, Jodhpur and Udaipur's lakes. Decide whether your priority is the desert, palaces or a first visit that also includes Delhi and Agra.",
      "Rajasthan's cities preserve different expressions of regional history: forts and palaces, decorated merchant houses and temples. Allow time to explore each city and ask your guide which neighbourhoods and buildings are included. A city appearing in an itinerary does not mean every attraction there is part of the agreed programme.",
      "Compare the 14-day Majestic Rajasthan with Camel Safari with the 10-day Royal Rajasthan. The first follows a desert route; the second connects Agra, Jaipur, Jodhpur, Ranakpur and Udaipur. Read each day before choosing: more cities also mean more transfers and hotel changes. Confirm optional activities, entry fees and the conditions of any animal experience. Families and travellers who prefer a slower pace can request breaks and free time instead of trying to cover the whole region."],
    nepal: ["Nepal", "Combine the Golden Triangle with the Kathmandu Valley",
      "The catalogue's India and Nepal journey combines the Kathmandu Valley with Delhi, Jaipur, Fatehpur Sikri and Agra. It is a cultural circuit across two countries, rather than an Everest expedition or a complete journey through Nepal's varied landscapes. Choose this combination to contrast northern India's cities with the valley's historic and religious sites.",
      "Kathmandu, Patan and Bhaktapur reveal distinct urban spaces and valley traditions. Places of worship remain part of everyday life; ask your guide about access and photography rules. Leave time for journeys between sites and for exploring on foot.",
      "Golden Triangle with Nepal runs for 10 nights and 11 days. Read the programme for Swayambhunath, Boudhanath and Pashupatinath as well as Patan and Bhaktapur. The Himalayan scenic flight is optional: confirm its cost, operation and weather cancellation terms before adding it. Check India and Nepal entry requirements separately, including re-entry to India, and allow a buffer between international connections. Your final proposal should specify flights, baggage, transfers, entrance fees and guiding."],
  },
  hi: {
    rajasthan: ["राजस्थान", "शाही शहरों, झीलों और रेगिस्तान में अपना मार्ग चुनें",
      "कैटलॉग के कई कार्यक्रम राजस्थान जाते हैं, लेकिन सभी एक ही क्षेत्र नहीं देखते। जयपुर स्वर्ण त्रिभुज का हिस्सा है। लंबी यात्रा में मंडावा की हवेलियाँ, बीकानेर, जैसलमेर, जोधपुर और उदयपुर की झीलें जोड़ी जा सकती हैं। पहले तय करें कि आपकी प्राथमिकता रेगिस्तान, महल या दिल्ली और आगरा सहित पहली यात्रा है।",
      "राजस्थान के शहर क्षेत्रीय इतिहास के अलग रूप दिखाते हैं: किले, महल, सजी हुई व्यापारी हवेलियाँ और मंदिर। हर शहर में घूमने का समय रखें और गाइड से पूछें कि कौन-से मोहल्ले और भवन कार्यक्रम में शामिल हैं। मार्ग में शहर का नाम होने का अर्थ यह नहीं कि वहाँ का हर आकर्षण बुक किया गया है।",
      "14 दिनों के ऊँट सफारी सहित शानदार राजस्थान की तुलना 10 दिनों के रॉयल राजस्थान से करें। पहला मार्ग रेगिस्तान जाता है; दूसरा आगरा, जयपुर, जोधपुर, रणकपुर और उदयपुर जोड़ता है। हर दिन का कार्यक्रम पढ़ें: अधिक शहरों का अर्थ अधिक स्थानांतरण और होटल बदलना भी है। वैकल्पिक गतिविधियों, प्रवेश टिकट और पशुओं से जुड़ी गतिविधियों की परिस्थितियाँ जाँचें। बच्चों के साथ या आराम से यात्रा करने के लिए पूरे क्षेत्र को जल्दी देखने के बजाय विराम और खाली समय माँगें।"],
    nepal: ["नेपाल", "स्वर्ण त्रिभुज के साथ काठमांडू घाटी की यात्रा",
      "कैटलॉग की भारत और नेपाल यात्रा काठमांडू घाटी को दिल्ली, जयपुर, फतेहपुर सीकरी और आगरा से जोड़ती है। यह दो देशों का सांस्कृतिक सर्किट है। यह एवरेस्ट अभियान या नेपाल के सभी प्राकृतिक क्षेत्रों की यात्रा नहीं है। उत्तर भारत के शहरों और घाटी के ऐतिहासिक तथा धार्मिक स्थानों की तुलना के लिए यह संयोजन चुनें।",
      "काठमांडू, पाटन और भक्तपुर घाटी के अलग शहरी स्थान और परंपराएँ दिखाते हैं। धार्मिक स्थल स्थानीय जीवन का हिस्सा हैं; प्रवेश और फोटोग्राफी के नियम गाइड से पूछें। स्थानों के बीच आवागमन और पैदल घूमने के लिए पर्याप्त समय रखें।",
      "नेपाल सहित स्वर्ण त्रिभुज कार्यक्रम 10 रातों और 11 दिनों का है। पाटन और भक्तपुर के साथ स्वयंभूनाथ, बौद्धनाथ और पशुपतिनाथ का दिनवार विवरण देखें। हिमालय का दर्शनीय उड़ान अनुभव वैकल्पिक है; जोड़ने से पहले कीमत, संचालन और मौसम के कारण रद्द होने की शर्तें तय करें। भारत में वापसी सहित दोनों देशों के प्रवेश नियम अलग जाँचें और अंतरराष्ट्रीय उड़ानों के बीच पर्याप्त समय रखें। अंतिम प्रस्ताव में उड़ान, सामान, स्थानांतरण, प्रवेश शुल्क और गाइड स्पष्ट हों।"],
  },
};
export function regionDestinations(locale: Locale): DestinationItem[] {
  return Object.entries(content[locale]).map(([slug, [name, tagline, description, history, attractions_summary]], index) => ({
    id: -index - 1, slug, name, tagline, description, history, attractions_summary,
    country: slug === "nepal" ? "Nepal" : "India", image: slug === "nepal" ? "/images/himalaya.jpg" : "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1400&q=80",
    map_url: "", is_featured: false, display_order: 100 + index, tours_count: 0, available_locales: ["es", "en", "hi"],
  }));
}
