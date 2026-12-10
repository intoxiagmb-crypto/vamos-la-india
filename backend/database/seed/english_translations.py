from apps.addons.models import Addon, AddonTranslation
from apps.destinations.models import Destination, DestinationTranslation
from apps.faqs.models import FAQ, FAQTranslation
from apps.itineraries.models import ItineraryDay, ItineraryDayTranslation
from apps.site_settings.models import SEOMetadata
from apps.tours.models import (
    Service,
    ServiceTranslation,
    Tour,
    TourHighlight,
    TourTranslation,
)

DEST_EN = {
    "delhi": ("Delhi", "Where Mughal history meets modern India", "Gateway to India, blending the bustling lanes of Old Delhi—Jama Masjid and Chandni Chowk—with New Delhi's Raj Ghat, India Gate, Rashtrapati Bhavan, Gurudwara Bangla Sahib, and Lotus Temple."),
    "agra": ("Agra", "Home of the incomparable Taj Mahal", "Iconic city on the Yamuna River, world-renowned for the Taj Mahal, one of the Seven Wonders of the World, and the imposing Agra Fort."),
    "jaipur": ("Jaipur", "The Pink City, capital of Rajasthan", "First planned city of India, founded by Maharaja Sawai Jai Singh in 1726 AD, celebrated for Amber Fort, Jal Mahal, Jantar Mantar, and City Palace."),
    "fatehpur-sikri": ("Fatehpur Sikri", "The red sandstone ghost city", "Palatial complex built in red sandstone by Emperor Akbar in 1564 in honor of Sufi saint Sheikh Salim Chishti."),
    "varanasi": ("Varanasi", "Sacred banks of the Ganges River", "Spiritual capital on the Ganges River, famed for dawn boat rides, the evening Ganga Aarti ceremony, yoga sessions, and nearby Sarnath."),
    "orchha": ("Orchha", "Historic town of royal palaces", "Charming heritage town accessible via Jhansi, featuring Orchha Fort, Jahangir Mahal, Raja Mahal, and Raja Mahal Temple."),
    "khajuraho": ("Khajuraho", "Sculpted temples of the Chandela dynasty", "World-famous for its intricately carved temples built between 950 and 1050 AD by the Chandela kings."),
    "mandawa": ("Mandawa", "Painted havelis of the Shekhawati region", "Known for vibrant frescoes and historic merchant mansions (havelis) in the Shekhawati region."),
    "bikaner": ("Bikaner", "Junagarh Fort and camel breeding farms", "Desert city in Rajasthan known for Junagarh Fort, camel farms, and its atmospheric old quarter."),
    "jaisalmer": ("Jaisalmer", "The Golden City in the Thar Desert", "Founded by Rao Jaisal in 1156, Rajasthan's oldest living fortified city in the heart of the Thar Desert."),
    "jodhpur": ("Jodhpur", "The Blue City and Mehrangarh Fort", "Known as the Blue City, dominated by Mehrangarh Fort, Jaswant Thada, Umaid Bhawan Palace Museum, and vibrant Clock Tower markets."),
    "ranakpur": ("Ranakpur", "Intricate Jain temples en route to Udaipur", "Renowned pilgrimage center famous for its finely carved marble Jain temples."),
    "udaipur": ("Udaipur", "The City of Lakes", "Famous for Lake Pichola boat rides, Jagdish Temple, City Palace, Saheliyon ki Bari, and Bagore ki Haveli dance performances."),
    "kathmandu": ("Kathmandu", "Spirituality in the heart of the Himalayas", "Sacred Himalayan valley featuring Patan Durbar Square, Swayambhunath (Monkey Temple), Bhaktapur, Boudhanath Stupa, and Pashupatinath Temple."),
    "amritsar": ("Amritsar", "Sikh spirituality and the Golden Temple", "Spiritual heart of Sikhism in northern India, home to the revered Golden Temple."),
    "haridwar": ("Haridwar", "Sacred Ghats along the Ganges", "Holy pilgrimage city on the banks of the Ganges en route to Rishikesh."),
    "rishikesh": ("Rishikesh", "Yoga, meditation, and evening Ganga Aarti", "Spiritual haven by the Ganges surrounded by foothills, ideal for yoga, meditation, ashram life, and Ganga Aarti."),
    "ranthambore": ("Ranthambore", "National Park and Tiger Safari", "Premier wildlife sanctuary in Rajasthan offering Canter and Jeep safaris to spot wild tigers."),
    "mumbai": ("Mumbai", "Cosmopolitan gateway of western India", "Vibrant coastal metropolis featuring Gateway of India, Elephanta Island, Marine Drive, Victoria Terminus, and Prince of Wales Museum."),
    "aurangabad": ("Aurangabad", "Ajanta and Ellora Caves", "Gateway to the rock-cut Ajanta Caves (closed Mondays) and Ellora Caves (closed Tuesdays) dating from the 7th–13th centuries."),
    "chennai": ("Chennai", "Cultural gateway to South India", "Coastal capital of Tamil Nadu and starting point for South India's Dravidian temples and Kanchipuram."),
    "mahabalipuram": ("Mahabalipuram", "Rock-cut coastal monuments", "Famous for Arjuna's Penance, Ganesha Ratha, Trimurti cave temples, and the Five Rathas."),
    "pondicherry": ("Pondicherry", "French colonial charm by the sea", "Serene coastal town known for its French Quarter, Aurobindo Ashram, Pondicherry Museum, and Promenade Beach."),
    "thanjavur": ("Thanjavur (Tanjore)", "Masterpiece of Dravidian architecture", "Home to the monumental Brihadeshwara Temple, a pinnacle of Chola Dravidian architecture."),
    "madurai": ("Madurai", "Meenakshi Amman Temple & living heritage", "Vibrant temple city famed for Meenakshi Amman Temple, Tirumalai Nayak Palace, and Thiruparangundram Temple."),
    "thekkady": ("Thekkady (Periyar)", "Spice plantations and Periyar National Park", "Lush hill sanctuary in Kerala surrounded by spice plantations and Periyar National Park."),
    "alleppey": ("Alleppey", "Kerala backwaters by traditional Houseboat", "Famed for tranquil cruises and overnight stays aboard traditional houseboats on Vembanad Lake."),
    "marari": ("Marari Beach", "Golden sands on the Arabian Sea", "Peaceful coastal retreat in Kerala along the golden sands of the Arabian Sea."),
    "cochin": ("Cochin (Kochi)", "Maritime history, Chinese fishing nets & Dutch Palace", "Historic port city featuring the Mattancherry Jewish Synagogue, Chinese fishing nets, St. Francis Church, and Dutch Palace."),
}

SERVICES_EN = {
    "airport_meet_briefing": "Airport welcome and informational briefing.",
    "airport_transfers": "Airport welcome and transfer to the international airport for your departure flight.",
    "private_car": "Private car in all destinations.",
    "toyota_etios_ac": "All transfers in an air-conditioned Toyota Etios or similar.",
    "rep_taxes": "All taxes and airport welcome by our representative.",
    "hotel_accommodation": "Accommodation in the mentioned or similar hotels.",
    "daily_breakfast": "Daily breakfast at the hotel.",
    "spanish_guide": "Spanish-speaking guide in all assigned destinations.",
    "amber_elephant_ride": "Elephant ride ascent at Amber Fort in Jaipur.",
    "chandni_chowk_rickshaw": "Rickshaw ride in Old Delhi to explore the streets of Chandni Chowk.",
    "ganges_boat_ride": "Boat ride on the Ganges River in Varanasi.",
    "ganges_aarti": "Evening Aarti ceremony dedicated to the Ganges River in Varanasi.",
    "bagore_ki_haveli_dance": "Traditional dance show at Bagore ki Haveli (Udaipur).",
    "thar_camel_safari": "Camel safari in the Thar Desert in Jaisalmer.",
    "pichola_boat_ride": "Boat ride on Lake Pichola in Udaipur.",
    "flights_del_vns_del": "Domestic flights fare (Delhi – Varanasi – Delhi).",
    "flights_hjr_vns_del": "Domestic flights fare (Khajuraho – Varanasi) and (Varanasi – Delhi).",
    "flights_del_ktm_del": "Regional flights fare (Delhi – Kathmandu – Delhi).",
    "flights_del_atq_del": "Domestic flights fare (Delhi – Amritsar – Delhi).",
    "flights_bom_ixu_del": "Domestic flights fare (Mumbai – Aurangabad and Aurangabad – Delhi).",
    "flights_udr_del": "Domestic flight fare (Udaipur – Delhi).",
    "flights_bom_maa_cok_bom": "Domestic flights fare included in the itinerary (Mumbai – Chennai and Cochin – Mumbai).",
    "rishikesh_aarti": "Evening Aarti ceremony dedicated to the Ganges River in Rishikesh.",
    "rishikesh_yoga_meditation": "Yoga and Meditation classes in Rishikesh.",
    "hotel_with_houseboat": "Accommodation in mentioned or similar hotels (includes 1 night on a houseboat in Alleppey).",
    "fuel_tolls_driver": "Fuel, road taxes, parking, tolls, and driver expenses.",
    "govt_taxes": "Applicable government taxes.",
    "intl_airfare_visa": "International airfare, airport taxes, and visa fees.",
    "intl_airfare_visa_india_nepal": "International airfare, airport taxes, and visa fees (India and Nepal).",
    "monument_tickets": "Entrance tickets to monuments and tourist sites.",
    "monument_and_safari_tickets": "Entrance tickets to monuments and safaris (unless specified otherwise).",
    "monument_and_park_tickets": "Entrance tickets to monuments and national parks.",
    "tips_personal": "Tips and personal expenses.",
    "medical_travel_insurance": "Medical and travel insurance.",
    "other_unmentioned": "Any other service not expressly mentioned in the inclusions.",
}

ADDONS_EN = {
    "chokhi_dhani_dinner": ("Chokhi Dhani Dinner & Cultural Experience (Jaipur)", "Optional evening visit mentioned in the Jaipur itinerary to enjoy traditional Rajasthani cuisine and folk performances."),
    "himalaya_scenic_flight": ("Himalayan Scenic Mountain Flight (Kathmandu)", "Optional scenic flight from Kathmandu to admire the majesty of the Himalayan peaks from the air."),
    "monument_entry_package": ("Monument Entrance Tickets Arrangement", "Monument entrance fees are not included in the base package; request to include them in your customized quote."),
    "hotel_category_upgrade": ("Hotel Category / Heritage Palace Upgrade", "Request boutique hotel or heritage palace accommodation options subject to availability in each destination."),
    "indian_cooking_experience": ("Traditional Indian Cooking Experience", "Discover the secrets of Indian spices and traditional recipes with local hosts in Delhi or Jaipur."),
    "photography_session": ("Private Photography Session", "Local photographer to capture unforgettable memories in Jaipur, Agra, or Udaipur."),
    "ranthambore_safari_tickets": ("Ranthambore Canter or Jeep Safari Permits", "Safari permits are not included in the base package; request to add them to your customized quote."),
}

FAQS_EN = [
    ("What is included in the base tour price?", "All packages include airport welcome, private air-conditioned vehicle transfers, hotel accommodation with daily breakfast, Spanish-speaking guides in assigned destinations (where specified), fuel, tolls, government taxes, and the experiences listed in each itinerary."),
    ("Are monument entrance tickets included?", "No. Across all published packages, monument entrance tickets appear under 'Not Included'. You can request to add them to your custom quote via WhatsApp."),
    ("Can I customize my tour or add extra days?", "Yes. Our itineraries can be tailored to your dates, group size, and interests. Click any WhatsApp button to plan your custom trip."),
    ("Are Spanish-speaking guides available?", "Yes, Spanish-speaking guides are included in all assigned destinations across our main cultural circuits."),
    ("How do I request a personalized quote?", "Select your preferred circuit and optional add-ons, then click 'Inquire on WhatsApp'. WhatsApp will open with your pre-filled message ready to send to our team in Delhi."),
    ("What type of transportation is provided?", "We provide a private air-conditioned vehicle (Toyota Etios or similar depending on the program), including fuel, tolls, parking, and driver expenses."),
    ("Are international flights and visas included?", "No. International airfare, airport taxes, visas (India and Nepal), and medical/travel insurance are not included."),
]

TOURS_EN = {
    "VAI-01": ("Golden Triangle", "An unforgettable cultural journey through the heart of India", "06 Nights / 07 Days", "Delhi – Jaipur – Fatehpur Sikri – Agra – Delhi", "Discover India's historic essence across Delhi, the Pink City of Jaipur, Fatehpur Sikri, and the incomparable Taj Mahal in Agra."),
    "VAI-02": ("Golden Triangle with Varanasi", "Imperial culture and sacred spirituality on the banks of the Ganges", "07 Nights / 08 Days", "Delhi – Agra – Fatehpur Sikri – Jaipur – Varanasi – Delhi", "Combine the Golden Triangle—Delhi, Agra, Fatehpur Sikri, and Jaipur—with spiritual Varanasi, Ganges boat ride, Aarti, yoga, and Sarnath."),
    "VAI-03": ("Classic & Mystical Journey", "Historic grandeur and deep spirituality from Delhi to Varanasi", "10 Nights / 11 Days", "Delhi – Jaipur – Fatehpur Sikri – Agra – Jhansi – Orchha – Khajuraho – Varanasi – Delhi", "Experience India's magic from bustling Delhi, Jaipur, and Agra to Orchha, Khajuraho's sculpted temples, and sacred Varanasi."),
    "VAI-04": ("Majestic Rajasthan with Camel Safari", "Painted havelis, desert forts, royal lakes, and the Taj Mahal", "13 Nights / 14 Days", "Delhi – Mandawa – Bikaner – Jaisalmer – Jodhpur – Ranakpur – Udaipur – Jaipur – Fatehpur Sikri – Agra – Delhi", "A grand 14-day journey through Rajasthan's painted havelis, Thar Desert camel safari, Jodhpur, Ranakpur, Udaipur, Jaipur, and Agra."),
    "VAI-05": ("Golden Triangle with Nepal", "Imperial history, Mughal architecture, and spirituality in the Himalayas", "10 Nights / 11 Days", "Delhi – Kathmandu – Delhi – Jaipur – Fatehpur Sikri – Agra – Delhi", "Pair India's classic Golden Triangle with the spiritual heritage of the Kathmandu Valley in Nepal."),
    "VAI-06": ("Golden Triangle with Amritsar", "Imperial history, Mughal architecture, and Sikh spirituality in northern India", "08 Nights / 09 Days", "Delhi – Jaipur – Fatehpur Sikri – Agra – Delhi – Amritsar – Delhi", "Combine the Golden Triangle with Amritsar's sacred Golden Temple, including domestic flights Delhi – Amritsar – Delhi."),
    "VAI-07": ("Golden Triangle with Yoga & Meditation", "Cultural and spiritual journey through India's treasures and the sacred Ganges", "10 Nights / 11 Days", "Delhi – Jaipur – Fatehpur Sikri – Agra – Delhi – Haridwar – Rishikesh – Delhi", "Combine Delhi, Jaipur, Fatehpur Sikri, and Agra with Haridwar and Rishikesh for Ganges Aarti and Yoga & Meditation classes."),
    "VAI-08": ("Tiger Safari", "Cultural adventure and wildlife in the Golden Triangle and Ranthambore", "07 Nights / 08 Days", "Delhi – Jaipur – Ranthambore – Fatehpur Sikri – Agra – Delhi", "Combine the Golden Triangle with Canter or Jeep safaris in Ranthambore National Park to spot wild tigers."),
    "VAI-09": ("Incredible India Journey", "Mumbai, Ajanta & Ellora Caves, and the classic Golden Triangle", "09 Nights / 10 Days", "Mumbai – Aurangabad – Delhi – Jaipur – Fatehpur Sikri – Agra – Delhi", "Explore Mumbai, the rock-cut Ajanta and Ellora Caves in Aurangabad, and the complete Golden Triangle."),
    "VAI-10": ("North & Central India with Varanasi", "Cultural, historical, and spiritual itinerary through Rajasthan, Agra, Khajuraho, and the Ganges", "17 Nights / 18 Days", "Delhi – Mandawa – Bikaner – Jaisalmer – Jodhpur – Ranakpur – Udaipur – Jaipur – Fatehpur Sikri – Agra – Jhansi – Orchha – Khajuraho – Varanasi – Delhi", "An 18-day odyssey uniting all of Rajasthan, Agra, Orchha, Khajuraho, and sacred Varanasi."),
    "VAI-11": ("Discover the Essence of India", "Fascinating journey through the culture, history, and architecture of northern India", "08 Nights / 09 Days", "Delhi – Mandawa – Bikaner – Jaipur – Fatehpur Sikri – Agra – Delhi", "Explore Delhi, Mandawa's painted havelis, Bikaner's Junagarh Fort and camel farms, Jaipur, Fatehpur Sikri, and Agra."),
    "VAI-12": ("Royal Rajasthan", "Royal palaces, colorful cities, and the incomparable Taj Mahal", "09 Nights / 10 Days", "Delhi – Agra – Fatehpur Sikri – Jaipur – Jodhpur – Ranakpur – Udaipur – Delhi", "Travel across Delhi, Agra, Fatehpur Sikri, Jaipur, Jodhpur, Ranakpur, and Udaipur with domestic flight Udaipur – Delhi."),
    "VAI-13": ("Great Temples & Beaches of South India", "Ancient Dravidian temples, South Indian culture, wildlife, and Kerala beaches", "13 Nights / 14 Days", "Mumbai – Chennai – Mahabalipuram – Pondicherry – Thanjavur – Madurai – Thekkady (Periyar) – Alleppey – Marari – Cochin – Mumbai", "Discover Mumbai, Tamil Nadu's Dravidian temples, Pondicherry, Periyar National Park, Alleppey houseboat, Marari Beach, and Cochin."),
}


def seed_english_content():
    for slug, (name, tagline, desc) in DEST_EN.items():
        dest = Destination.objects.filter(slug=slug).first()
        if dest:
            es_tr = dest.translations.filter(language="es").first()
            DestinationTranslation.objects.update_or_create(
                destination=dest,
                language="en",
                defaults={
                    "name": name,
                    "tagline": tagline,
                    "description": desc,
                    "history": es_tr.history if es_tr else "",
                    "attractions_summary": es_tr.attractions_summary if es_tr else "",
                },
            )

    for code, text in SERVICES_EN.items():
        svc = Service.objects.filter(code=code).first()
        if svc:
            ServiceTranslation.objects.update_or_create(
                service=svc,
                language="en",
                defaults={"name": text, "description": ""},
            )

    for code, (name, desc) in ADDONS_EN.items():
        addon = Addon.objects.filter(code=code).first()
        if addon:
            AddonTranslation.objects.update_or_create(
                addon=addon,
                language="en",
                defaults={"name": name, "description": desc},
            )

    for idx, (q, a) in enumerate(FAQS_EN, start=1):
        faq = FAQ.objects.filter(tour=None, display_order=idx).first()
        if faq:
            FAQTranslation.objects.update_or_create(
                faq=faq,
                language="en",
                defaults={"question": q, "answer": a},
            )

    for tour in Tour.objects.all():
        if tour.code in TOURS_EN:
            title, subtitle, dur, dests, short_desc = TOURS_EN[tour.code]
            es_tr = tour.translations.filter(language="es").first()
            TourTranslation.objects.update_or_create(
                tour=tour,
                language="en",
                defaults={
                    "title": title,
                    "subtitle": subtitle,
                    "duration_label": dur,
                    "destinations_summary": dests,
                    "short_description": short_desc,
                    "full_description": short_desc,
                    "transport_info": es_tr.transport_info if es_tr else "",
                    "accommodation_info": es_tr.accommodation_info if es_tr else "",
                    "content_notes": es_tr.content_notes if es_tr else "",
                },
            )
            TourHighlight.objects.filter(tour=tour, language="en").delete()
            for hl in tour.highlights.filter(language="es"):
                TourHighlight.objects.create(
                    tour=tour,
                    language="en",
                    text=hl.text,
                    display_order=hl.display_order,
                )
            for day in tour.itinerary_days.all():
                if not day.translations.filter(language="en").exists():
                    es_day = day.translations.filter(language="es").first()
                    if es_day:
                        start_name = ""
                        end_name = ""
                        if day.start_destination:
                            st = day.start_destination.translations.filter(language="en").first()
                            start_name = st.name if st else day.start_destination.slug.title()
                        if day.end_destination:
                            et = day.end_destination.translations.filter(language="en").first()
                            end_name = et.name if et else day.end_destination.slug.title()
                        day_title = (
                            f"{start_name} to {end_name}"
                            if start_name and end_name and start_name != end_name
                            else (start_name or es_day.title)
                        )
                        ItineraryDayTranslation.objects.create(
                            itinerary=day,
                            language="en",
                            title=day_title,
                            description=es_day.description,
                            activities=es_day.activities,
                            transportation=es_day.transportation,
                            accommodation=es_day.accommodation,
                        )

    SEOMetadata.objects.update_or_create(
        page_key="home",
        language="en",
        defaults={
            "meta_title": "Vamos a La India | Cultural Tours in India & Nepal",
            "meta_description": "Delhi-based tour operator offering curated cultural journeys across the Golden Triangle, Varanasi, Rajasthan, South India, and Nepal.",
            "canonical_path": "/en",
        },
    )
