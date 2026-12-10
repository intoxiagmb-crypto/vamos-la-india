# Content Audit & Source Mapping — Vamos a La India

This document audits all five source PDFs provided for **Vamos a La India** and establishes the single source of truth for database seeding, bilingual translations (Spanish default + Hindi), and optional add-on mapping.

## 1. Source Documents Inspected
1. `Triangulo_de_Oro_Vamos_a_La_India.pdf` — **Triángulo de Oro** (06 Noches / 07 Días)
2. `Triangulo_de_Oro_con_Varanasi_Vamos_a_La_India.pdf` — **Triángulo de Oro con Varanasi** (07 Noches / 08 Días)
3. `Viaje_Clasico_y_Mistico_Vamos_a_La_India.pdf` — **Viaje Clásico y Místico** (10 Noches / 11 Días)
4. `Majestuoso_Rajasthan_Con_Safari_de_Camello.pdf` — **Majestuoso Rajasthan con Safari de Camello** (13 Noches / 14 Días)
5. `Triangulo_de_Oro_con_Nepal.pdf` — **Triángulo de Oro con Nepal** (10 Noches / 11 Días)

---

## 2. Verified Company Information (From PDFs)
- **Brand Name:** Vamos a La India
- **Headquarters:** Con sede en Delhi, India (based in Delhi, India)
- **Specialization:** Operador turístico especializado en experiencias de viaje inmersivas y culturalmente ricas en toda la India y Nepal.
- **Language Support:** Guías de habla española en todos los destinos asignados.
- **Transport:** Vehículo privado con aire acondicionado (Toyota Etios o similar en Tours 2–5; coche privado en Tour 1).
- **Missing / Unverified Info (Do Not Fabricate):**
  - No physical street address is provided in the PDFs.
  - No phone/WhatsApp number or email is hardcoded in the PDFs (configured via Admin CMS & environment variables).
  - No tour prices, hotel names, flight schedules, or customer reviews are provided in the PDFs.

---

## 3. Destinations Supported by the PDFs
All 14 destinations requested in the specification are directly supported by the five PDFs:
1. **Delhi** (Tours 1, 2, 3, 4, 5)
2. **Jaipur** (Tours 1, 2, 3, 4, 5)
3. **Fatehpur Sikri** (Tours 1, 2, 3, 4, 5)
4. **Agra** (Tours 1, 2, 3, 4, 5)
5. **Varanasi** (Tours 2, 3) — also includes **Sarnath** excursion
6. **Orchha** (Tour 3) — via **Jhansi** railhead
7. **Khajuraho** (Tour 3)
8. **Mandawa** (Tour 4) — Shekhawati region
9. **Bikaner** (Tour 4)
10. **Jaisalmer** (Tour 4) — Thar Desert
11. **Jodhpur** (Tour 4)
12. **Ranakpur** (Tour 4)
13. **Udaipur** (Tour 4)
14. **Katmandú / Kathmandu** (Tour 5) — includes Patan, Swayambhunath, Bhaktapur, Boudhanath, Pashupatinath

---

## 4. Included vs. Optional Experiences Mapping (No Duplicate Charging)
Per strict project rules, any experience included in a tour's itinerary or "Precio Incluye" table must **never** be offered as a paid add-on on that same tour:

- **Paseo en Rickshaw en Chandni Chowk (Delhi Antigua):** Included in Tours 1, 2, 3, 4, 5.
- **Subida en Elefante al Fuerte Amber (Jaipur):** Included in Tours 1, 2, 3, 4, 5.
- **Paseo en Barco por el río Ganges & Ceremonia Aarti (Varanasi):** Included in Tours 2, 3.
- **Sesión de Yoga con maestro local (Varanasi):** Included in Tours 2, 3.
- **Espectáculo de danza tradicional en Bagore ki Haveli (Udaipur):** Included in Tour 4.
- **Safari de camello en el Desierto de Thar (Jaisalmer):** Included in Tour 4.
- **Paseo en barco por el Lago Pichola (Udaipur):** Included in Tour 4.
- **Vuelos internos/regionales:** Delhi–Varanasi–Delhi (Tour 2), Khajuraho–Varanasi & Varanasi–Delhi (Tour 3), Delhi–Katmandú–Delhi (Tour 5).
- **Optional Experiences explicitly noted in PDFs:**
  - **Cena y espectáculo cultural en Chokhi Dhani (Jaipur):** Explicitly marked `(opcional)` in Tours 1, 3, 4, 5 (and available as optional add-on).
  - **Vuelo panorámico sobre el Himalaya (Katmandú):** Explicitly marked `(opcional)` in Tour 5 (Day 06).
  - **Entradas a monumentos:** Explicitly excluded from all 5 tours (`Entradas a los monumentos` in "Precio No Incluye") — can be offered as an optional add-on or noted clearly.

---

## 5. Inconsistencies Flagged for Administrator Review
1. **No Specific Hotel Names:** All 5 PDFs state *"Alojamiento en los hoteles mencionados o similares"*, but no hotel list is included in the PDFs. Preserved verbatim; admin can attach hotel details per tier in CMS if needed.
2. **Vehicle Model Detail:** Tour 1 states *"Coche privado en todos los destinos"*, whereas Tours 2–5 specify *"Toyota Etios o similar"*.
3. **Taj Mahal Timing (Tour 1 & 3):** Highlights mention *"a la salida o a la puesta de sol"*, while the Day 06 itinerary states *"Después del desayuno visitaremos el incomparable Taj Mahal"*.
4. **Jaipur → Varanasi Flight Route (Tour 2, Day 06):** Day title says *"Jaipur a Varanasi (Por vuelo)"*, while the text states *"salida hacia el aeropuerto de Delhi para tomar el vuelo para Varanasi"*, and Inclusions state *"Delhi – Varanasi – Delhi"*. Preserved verbatim for transparency.
5. **Agra → Jhansi Train Ticket (Tour 3, Day 07):** Itinerary states *"tomaremos el tren desde Agra para Jhansi"*, though the "Precio Incluye" table does not explicitly list the train ticket. Flagged for admin confirmation.
6. **Tour 4 Intro Copy:** Intro paragraph reads *"¡Bienvenido a 'Viaje por India Increíble'!"* instead of *"Majestuoso Rajasthan con Safari de Camello"*. Preserved in content audit and cleanly presented.
