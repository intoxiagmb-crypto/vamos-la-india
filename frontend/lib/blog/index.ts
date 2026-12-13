import en from "./en.json";
import es from "./es.json";
import hi from "./hi.json";
import type { BlogPost, BlogTranslations } from "./types";
import type { Locale } from "@/lib/types";

const translations = { en, es, hi } as BlogTranslations;
export const blogPublished = "2026-12-14";
export const blogSlugs = en.map((post) => post.slug);
export function getBlogPosts(locale: Locale): BlogPost[] {
  return translations[locale].map((post) => {
    const original = en.find((entry) => entry.slug === post.slug)!;
    return { ...post, items: post.items.map((item, index) => ({ ...item, source: original.items[index].source })) };
  });
}
export function getBlogPost(locale: Locale, slug: string) {
  return getBlogPosts(locale).find((post) => post.slug === slug);
}
export function readingMinutes(post: BlogPost) {
  const text = [post.title, ...post.intro, post.takeaway, post.methodology, ...post.items.flatMap((item) => [item.title, item.body]), post.planning.title, post.planning.body, ...post.questions.flatMap((item) => [item.question, item.answer])].join(" ");
  return Math.max(1, Math.ceil(text.split(/\s+/).length / 180));
}
export const blogCopy = {
  en: {
    nav: "Blog", eyebrow: "The travel journal", title: "A little reading. A better journey.", intro: "Practical ideas for India, considered comparisons and routes worth taking your time over. Start with the question that brought you here.",
    categories: { companies: "Travel companies", planning: "Before you book", rajasthan: "Rajasthan", agra: "Agra & the Taj" },
    featured: "Start here", articles: "Explore the journal", read: "Read the guide", minutes: "min read", byline: "Vamos a La India editorial team", published: "Published", contents: "In this guide", takeaway: "The short answer", method: "About this guide", questions: "Your questions, answered", source: "Official source", sources: "Sources & further reading", destinationSource: "Rajasthan Tourism: destination directory", related: "Keep exploring", tours: "Related tours", allTours: "Browse our tours", destination: "Explore the destination", guide: "Compare India & Nepal itineraries", ctaTitle: "Make it your journey.", ctaBody: "Tell us your dates, the places you have in mind and how you like to travel. Ask for a proposal with the route and services set out clearly.", contact: "Plan my trip", back: "All articles", home: "Home", note: "Routes, ideas and questions to help you choose. Written by a Delhi-based tour company; our services are offered separately below.",
  },
  es: {
    nav: "Blog", eyebrow: "Cuaderno de viaje", title: "Lee, imagina y prepara tu próximo viaje.", intro: "Ideas prácticas para India, comparaciones útiles y rutas para disfrutar sin prisas. Empieza por la pregunta que te ha traído hasta aquí.",
    categories: { companies: "Agencias de viajes", planning: "Antes de reservar", rajasthan: "Rajastán", agra: "Agra y el Taj" },
    featured: "Empieza aquí", articles: "Explora el cuaderno", read: "Leer la guía", minutes: "min de lectura", byline: "Equipo editorial de Vamos a La India", published: "Publicado", contents: "En esta guía", takeaway: "La respuesta breve", method: "Sobre esta guía", questions: "Respuestas a tus preguntas", source: "Fuente oficial", sources: "Fuentes y más información", destinationSource: "Rajasthan Tourism: directorio de destinos", related: "Sigue explorando", tours: "Circuitos relacionados", allTours: "Ver nuestros circuitos", destination: "Explorar el destino", guide: "Comparar itinerarios por India y Nepal", ctaTitle: "Tu viaje empieza con una idea.", ctaBody: "Cuéntanos tus fechas, los lugares que te interesan y tu forma de viajar. Pide una propuesta con la ruta y los servicios claramente detallados.", contact: "Planear mi viaje", back: "Todos los artículos", home: "Inicio", note: "Rutas, ideas y preguntas para elegir tu viaje. Escrito por una empresa turística de Delhi; nuestros servicios se presentan por separado al final.",
  },
  hi: {
    nav: "ब्लॉग", eyebrow: "यात्रा की डायरी", title: "थोड़ा पढ़ें। बेहतर सफर चुनें।", intro: "भारत यात्रा के उपयोगी सुझाव, स्पष्ट तुलना और आराम से घूमने के रास्ते। अपनी यात्रा से जुड़े सवाल से शुरुआत करें।",
    categories: { companies: "ट्रैवल कंपनियाँ", planning: "बुकिंग से पहले", rajasthan: "राजस्थान", agra: "आगरा और ताजमहल" },
    featured: "यहाँ से शुरू करें", articles: "यात्रा के लेख देखें", read: "पूरा लेख पढ़ें", minutes: "मिनट में पढ़ें", byline: "Vamos a La India की संपादकीय टीम", published: "प्रकाशित", contents: "इस लेख में", takeaway: "संक्षिप्त जवाब", method: "इस लेख के बारे में", questions: "आपके सवालों के जवाब", source: "आधिकारिक स्रोत", sources: "स्रोत और अधिक जानकारी", destinationSource: "Rajasthan Tourism: गंतव्य डायरेक्टरी", related: "आगे पढ़ें", tours: "संबंधित टूर", allTours: "हमारे टूर देखें", destination: "गंतव्य की जानकारी देखें", guide: "भारत और नेपाल के कार्यक्रम की तुलना करें", ctaTitle: "अपने सफर की योजना बनाएँ।", ctaBody: "तारीखें, पसंदीदा जगहें और यात्रा का तरीका बताएँ। रास्ते और शामिल सेवाओं के स्पष्ट विवरण के साथ प्रस्ताव माँगें।", contact: "यात्रा की जानकारी माँगें", back: "सभी लेख", home: "होम", note: "यात्रा चुनने के लिए रास्ते, सुझाव और सवाल। दिल्ली की टूर कंपनी द्वारा प्रकाशित; हमारी सेवाओं की जानकारी नीचे अलग दी गई है।",
  },
} as const;
