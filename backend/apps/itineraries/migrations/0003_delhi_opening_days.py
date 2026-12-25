from django.db import migrations


TOUR_SLUGS = ['triangulo-de-oro',
 'triangulo-de-oro-varanasi',
 'viaje-clasico-mistico',
 'majestuoso-rajasthan',
 'triangulo-de-oro-nepal',
 'triangulo-de-oro-amritsar',
 'triangulo-de-oro-yoga-meditacion',
 'safari-de-los-tigres',
 'viaje-por-india-increible',
 'viaje-norte-centro-varanasi',
 'descubrir-esencia-de-la-india',
 'real-rajasthan',
 'grandes-templos-con-playas',
 'chandigarh-shimla-manali']

OPENING_DAYS = {'es': [{'title': 'Delhi – Llegada al aeropuerto',
         'description': 'A su llegada al aeropuerto, nuestro representante le estará esperando para darle la '
                        'bienvenida y trasladarle a su hotel. Asimismo, le ayudará con el proceso de '
                        'registro (check-in).\n'
                        '\n'
                        'Una vez en el hotel, podrá descansar hasta el día siguiente. Alojamiento en su '
                        'hotel de Delhi.',
         'activities': 'Bienvenida en el aeropuerto, traslado al hotel, asistencia con el check-in y '
                       'descanso.',
         'transportation': 'Traslado del aeropuerto al hotel',
         'accommodation': 'Hotel en Delhi'},
        {'title': 'Delhi – Visitas por la ciudad',
         'description': 'Después del desayuno, comenzaremos nuestro recorrido visitando la impresionante '
                        'Mezquita Jama Masjid, una de las mezquitas más grandes de la India.\n'
                        '\n'
                        'A continuación, nuestro guía organizará un recorrido en rickshaw tradicional por '
                        'las estrechas y animadas calles de Chandni Chowk, donde podrá descubrir el '
                        'auténtico ambiente de la Vieja Delhi.\n'
                        '\n'
                        'Posteriormente, nos dirigiremos a Raj Ghat, donde visitaremos el memorial de '
                        'Mahatma Gandhi. Más tarde, visitaremos el hermoso Gurudwara Bangla Sahib, uno de '
                        'los templos sij más importantes de Delhi.\n'
                        '\n'
                        'Continuaremos nuestro recorrido en vehículo para admirar las majestuosas avenidas y '
                        'edificios emblemáticos de Nueva Delhi, como Rashtrapati Bhavan (Residencia '
                        'Presidencial), antigua residencia de los virreyes británicos, y la famosa Puerta de '
                        'la India (India Gate).\n'
                        '\n'
                        'Finalmente, visitaremos el impresionante Templo del Loto, conocido por su '
                        'extraordinaria arquitectura en forma de flor.\n'
                        '\n'
                        'Regreso al hotel y alojamiento en Delhi.',
         'activities': 'Jama Masjid, recorrido en rickshaw por Chandni Chowk, Raj Ghat, Gurudwara Bangla '
                       'Sahib, Rashtrapati Bhavan, Puerta de la India y Templo del Loto.',
         'transportation': 'Vehículo y rickshaw',
         'accommodation': 'Hotel en Delhi'}],
 'en': [{'title': 'Delhi – Airport arrival',
         'description': 'Upon your arrival at the airport, our representative will be waiting to welcome you '
                        'and transfer you to your hotel. They will also assist you with the check-in '
                        'process.\n'
                        '\n'
                        'Once at the hotel, you can rest until the following day. Overnight at your hotel in '
                        'Delhi.',
         'activities': 'Airport welcome, hotel transfer, check-in assistance and rest.',
         'transportation': 'Airport-to-hotel transfer',
         'accommodation': 'Hotel in Delhi'},
        {'title': 'Delhi – City sightseeing',
         'description': 'After breakfast, we will begin our tour with a visit to the impressive Jama Masjid, '
                        'one of the largest mosques in India.\n'
                        '\n'
                        'Next, our guide will arrange a traditional rickshaw ride through the narrow, lively '
                        'streets of Chandni Chowk, where you can discover the authentic atmosphere of Old '
                        'Delhi.\n'
                        '\n'
                        'We will then head to Raj Ghat to visit the memorial to Mahatma Gandhi. Later, we '
                        'will visit the beautiful Gurudwara Bangla Sahib, one of the most important Sikh '
                        'temples in Delhi.\n'
                        '\n'
                        'We will continue our tour by vehicle to admire the majestic avenues and iconic '
                        'buildings of New Delhi, including Rashtrapati Bhavan (the Presidential Residence), '
                        'the former residence of the British viceroys, and the famous India Gate.\n'
                        '\n'
                        'Finally, we will visit the impressive Lotus Temple, known for its extraordinary '
                        'flower-shaped architecture.\n'
                        '\n'
                        'Return to the hotel and overnight in Delhi.',
         'activities': 'Jama Masjid, rickshaw ride through Chandni Chowk, Raj Ghat, Gurudwara Bangla Sahib, '
                       'Rashtrapati Bhavan, India Gate and Lotus Temple.',
         'transportation': 'Vehicle and rickshaw',
         'accommodation': 'Hotel in Delhi'}],
 'hi': [{'title': 'दिल्ली – हवाई अड्डे पर आगमन',
         'description': 'हवाई अड्डे पर आपके आगमन पर हमारा प्रतिनिधि आपका स्वागत करने और आपको होटल तक '
                        'पहुँचाने के लिए प्रतीक्षा कर रहा होगा। वह होटल में चेक-इन की प्रक्रिया में भी आपकी '
                        'सहायता करेगा।\n'
                        '\n'
                        'होटल पहुँचने के बाद आप अगले दिन तक आराम कर सकते हैं। रात्रि विश्राम दिल्ली में आपके '
                        'होटल में होगा।',
         'activities': 'हवाई अड्डे पर स्वागत, होटल तक स्थानांतरण, चेक-इन में सहायता और विश्राम।',
         'transportation': 'हवाई अड्डे से होटल तक स्थानांतरण',
         'accommodation': 'दिल्ली में होटल'},
        {'title': 'दिल्ली – शहर का भ्रमण',
         'description': 'नाश्ते के बाद हम भारत की सबसे बड़ी मस्जिदों में से एक, भव्य जामा मस्जिद के दर्शन से '
                        'अपने भ्रमण की शुरुआत करेंगे।\n'
                        '\n'
                        'इसके बाद हमारे गाइड चांदनी चौक की सँकरी और चहल-पहल वाली गलियों में पारंपरिक रिक्शा '
                        'सवारी की व्यवस्था करेंगे, जहाँ आप पुरानी दिल्ली के असली माहौल का अनुभव कर सकेंगे।\n'
                        '\n'
                        'फिर हम राजघाट जाकर महात्मा गांधी के स्मारक का दर्शन करेंगे। इसके बाद दिल्ली के सबसे '
                        'महत्वपूर्ण सिख धार्मिक स्थलों में से एक, सुंदर गुरुद्वारा बंगला साहिब जाएँगे।\n'
                        '\n'
                        'हम वाहन से नई दिल्ली की भव्य सड़कों और प्रसिद्ध इमारतों को देखने के लिए आगे '
                        'बढ़ेंगे। इनमें राष्ट्रपति भवन, जो पहले ब्रिटिश वायसरायों का निवास था, और प्रसिद्ध '
                        'इंडिया गेट शामिल हैं।\n'
                        '\n'
                        'अंत में हम भव्य कमल मंदिर जाएँगे, जो फूल के आकार की अपनी अद्भुत वास्तुकला के लिए '
                        'प्रसिद्ध है।\n'
                        '\n'
                        'होटल वापसी और रात्रि विश्राम दिल्ली में होगा।',
         'activities': 'जामा मस्जिद, चांदनी चौक में रिक्शा सवारी, राजघाट, गुरुद्वारा बंगला साहिब, राष्ट्रपति '
                       'भवन, इंडिया गेट और कमल मंदिर।',
         'transportation': 'वाहन और रिक्शा',
         'accommodation': 'दिल्ली में होटल'}]}


def update_opening_days(apps, schema_editor):
    alias = schema_editor.connection.alias
    Destination = apps.get_model("destinations", "Destination")
    ItineraryDay = apps.get_model("itineraries", "ItineraryDay")
    Translation = apps.get_model("itineraries", "ItineraryDayTranslation")
    days = ItineraryDay.objects.using(alias).filter(
        tour__slug__in=TOUR_SLUGS, day_number__in=(1, 2)
    )
    if not days.exists():
        return
    delhi = Destination.objects.using(alias).get(slug="delhi")
    days.update(start_destination_id=delhi.pk, end_destination_id=delhi.pk)
    for day in days.iterator():
        for locale, content in OPENING_DAYS.items():
            Translation.objects.using(alias).update_or_create(
                itinerary_id=day.pk,
                language=locale,
                defaults=content[day.day_number - 1],
            )


class Migration(migrations.Migration):
    dependencies = [
        ("itineraries", "0002_alter_itinerarydaytranslation_language"),
        ("destinations", "0002_alter_destinationtranslation_language"),
    ]

    operations = [migrations.RunPython(update_opening_days)]
