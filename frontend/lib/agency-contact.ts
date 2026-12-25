// Public agency contact, bundled with the frontend so deployments work without
// a CMS connection or an additional environment variable.
export const WHATSAPP_CONTACT = {
  whatsapp_country_code: "91",
  whatsapp_number: "7579921702",
  whatsapp_full_number: "917579921702",
  general_message_es:
    "¡Hola, Vamos a La India! 👋 ¡Felicidades por sus increíbles viajes! 🎉\n\nMe gustaría recibir información sobre sus circuitos por India y Nepal y un presupuesto personalizado.\n\n¡Gracias!",
  whatsapp_template_es:
    "¡Hola, Vamos a La India! 👋 ¡Felicidades por sus increíbles viajes! 🎉\n\nEstoy interesado/a en este circuito:\n\nPaquete: [TOUR_NAME]\nDuración: [DURATION]\nFecha de viaje: [TRAVEL_DATE]\nNúmero de viajeros: [TRAVELERS]\nExperiencias adicionales: [SELECTED_ADDONS]\n\nMe gustaría conocer la disponibilidad y recibir un presupuesto personalizado.\n\n¡Gracias!",
} as const;
