export type Language = 'es' | 'en';

export const translations = {
  es: {
    nav: {
      manual: "Manual",
      guide: "Guía Turística",
      services: "Servicios"
    },
    hero: {
      building: "Edificio Delventto",
      apt: "Torre 1, Apto 1213",
      floor: "Piso 12 · Pozos Colorados",
      location: "Santa Marta, Colombia • Sector Pozos Colorados",
      welcome: "Bienvenidos a su hogar frente al mar",
      qrLabel: "Escanea para compartir esta guía",
      highlights: [
        "🏊 Piscina piso 16 con vista panorámica",
        "✈️ 5 min del Aeropuerto",
        "🏖️ 200m de Playa Cabo Tortuga"
      ]
    },
    manual: {
      title: "Manual de Casa",
      subtitle: "Todo lo que necesitas saber para una estadía perfecta",
      sections: [
        {
          id: "checkin",
          icon: "Key",
          title: "Check-in & Check-out",
          content: [
            "Check-in: 3:00 PM",
            "Check-out: 11:00 AM",
            "Es obligatorio registrarse en la recepción de la Torre 1 con documento de identidad.",
            "El edificio Delventto cuenta con estrictos protocolos de seguridad para su tranquilidad.",
            "Al salir: apague luces, electrodomésticos y aire acondicionado."
          ]
        },
        {
          id: "energy",
          icon: "Zap",
          title: "Sistema de Energía",
          content: [
            "Al ingresar, presione el botón ubicado a la derecha de la puerta para activar la energía del apartamento.",
            "Por favor espere unos minutos antes de encender los electrodomésticos (TV, Aire Acondicionado) que están conectados al regulador de voltaje."
          ]
        },
        {
          id: "wifi",
          icon: "Wifi",
          title: "Conexión WiFi",
          content: [
            "Red: CPE-4F99",
            "Contraseña: 1234567890",
            "Si experimenta problemas de conexión, desconecte el router de la corriente por 20 segundos y vuelva a conectarlo."
          ]
        },
        {
          id: "ac",
          icon: "Wind",
          title: "Aire Acondicionado",
          content: [
            "Mantenga puertas y ventanas completamente CERRADAS mientras el aire acondicionado esté encendido.",
            "La temperatura ideal recomendada es de 24°C.",
            "Por favor apague el aire acondicionado al salir del apartamento."
          ]
        },
        {
          id: "rules",
          icon: "ShieldCheck",
          title: "Reglas del Apartamento",
          content: [
            "El agua del grifo NO es potable. Por favor no la beba.",
            "Estrictamente prohibido fumar dentro del apartamento.",
            "No se permiten fiestas ni música a alto volumen (silencio después de las 10:00 PM).",
            "Basura: cierre bien las bolsas y deposítelas en el shut ubicado cerca a los ascensores.",
            "No sentarse en las camas o muebles con ropa mojada.",
            "Uso adecuado de lencería: evite manchar sábanas y toallas con bloqueador solar, bronceadores o tintes de cabello.",
            "Por favor sacuda la arena de la playa antes de ingresar al apartamento.",
            "Después de usar la estufa a gas, asegúrese de que las perillas estén completamente cerradas.",
            "Cualquier daño o pérdida de elementos resultará en cargos adicionales."
          ]
        },
        {
          id: "amenities",
          icon: "Waves",
          title: "Zonas Comunes del Edificio",
          content: [
            "🏊 Piscina panorámica en el Piso 16 (Abierta de 9:00 AM a 8:00 PM) — el mejor atardecer de Pozos Colorados.",
            "🌊 Parque acuático para niños.",
            "🛁 Jacuzzis relajantes.",
            "💪 Gimnasio completamente equipado.",
            "🔥 Zona de BBQ (requiere reserva previa en recepción).",
            "🎮 Salón de juegos y Sauna."
          ]
        },
        {
          id: "bathroom",
          icon: "Droplets",
          title: "Baño y Ducha",
          content: [
            "El edificio cuenta con sistema de presión constante para una ducha perfecta.",
            "Por favor NO arroje papel higiénico, toallas sanitarias u objetos extraños en el inodoro para evitar obstrucciones."
          ]
        },
        {
          id: "kitchen",
          icon: "Utensils",
          title: "Cocina",
          content: [
            "El apartamento cuenta con estufa a gas y utensilios de cocina completos.",
            "Después de usar la estufa, asegúrese de que quede completamente apagada para evitar fugas de gas."
          ]
        }
      ]
    },
    guide: {
      title: "Guía Turística",
      subtitle: "Descubre los mejores lugares de Santa Marta y alrededores",
      categories: {
        beaches: "Playas",
        restaurants: "Gastronomía",
        attractions: "Sitios",
        cafes: "Cafés"
      },
      places: [
        {
          type: "beaches",
          name: "Playa Cabo Tortuga",
          desc: "¡A solo 200 metros del apartamento! Una hermosa bahía privada de arena blanca y aguas cristalinas. El rincón más tranquilo de Pozos Colorados.",
          distance: "200 m",
          image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "beaches",
          name: "Bello Horizonte",
          desc: "Extensa playa de aguas calmadas, ideal para deportes acuáticos, caminatas al atardecer y restaurantes frente al mar.",
          distance: "2 km",
          image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "beaches",
          name: "Bahía Concha – Parque Tayrona",
          desc: "Bahía de aguas turquesa rodeada de selva tropical dentro del Parque Tayrona. Una de las playas más hermosas de Colombia, perfecta para snorkel.",
          distance: "45 km",
          image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "beaches",
          name: "Cabo San Juan – Parque Tayrona",
          desc: "La playa más icónica del Parque Tayrona. Palmeras inclinadas, hamacas y paisajes de postal entre la selva y el Caribe. Imprescindible.",
          distance: "50 km",
          image: "https://images.unsplash.com/photo-1566438480900-0609be27a4be?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "beaches",
          name: "Playa Blanca",
          desc: "Aguas cristalinas color esmeralda y arena fina cerca de Taganga. Una joya escondida a pocos minutos de Santa Marta, ideal para snorkel y buceo en un entorno natural casi virgen.",
          distance: "15 km",
          image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Parque Nacional Tayrona",
          desc: "Reserva natural de clase mundial. Selva tropical que se funde con el Caribe. Senderismo, fauna exótica, playas vírgenes y sitios arqueológicos Tayrona. El parque más visitado de Colombia.",
          distance: "40 km",
          image: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Minca – Cascadas y Café",
          desc: "Pueblo de montaña a 650 m sobre el nivel del mar. Cascadas (Pozo Azul, Marinka), fincas de café de especialidad, aves exóticas y fresco clima de sierra. El retiro perfecto a 45 min de Santa Marta.",
          distance: "45 min",
          image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Centro Histórico de Santa Marta",
          desc: "La ciudad colonial más antigua de Suramérica. Plaza de Bolívar, Catedral de Santa Marta (1766), Casa de la Aduana, bares de la calle del Parque de los Novios y el vibrante Mercado Público.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Parque de los Novios",
          desc: "La plaza principal del centro histórico, rodeada de bares, restaurantes y una vibrante vida nocturna. El corazón social y cultural de Santa Marta de noche.",
          distance: "13 km",
          image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Bahía de Santa Marta",
          desc: "El malecón de la ciudad, ideal para caminar al atardecer y disfrutar de la brisa marina, veleros y la vista al Morro de Santa Marta.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Acuario Mundo Marino",
          desc: "Acuario en El Rodadero que exhibe la riqueza de la vida marina local. Ideal para visitar en familia con delfines, tiburones y especies tropicales.",
          distance: "4 km",
          image: "https://images.unsplash.com/photo-1544551763-77ef2d0ca2e1?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Taganga",
          desc: "Colorido pueblo de pescadores y meca del buceo. Playas de aguas tranquilas, miradores espectaculares y cursos de buceo certificados entre corales de colores.",
          distance: "16 km",
          image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Quinta de San Pedro Alejandrino",
          desc: "Histórica hacienda colonial y jardín botánico donde pasó sus últimos días el Libertador Simón Bolívar. Museo, arte y arquitectura del siglo XVII.",
          distance: "15 km",
          image: "https://images.unsplash.com/photo-1587502537745-84b19f586dc4?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Museo del Oro Tairona",
          desc: "Ubicado en la Casa de la Aduana, exhibe fascinantes piezas de orfebrería y cultura de las tribus precolombinas Tayrona. Entrada gratuita.",
          distance: "13 km",
          image: "https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Guasimo",
          desc: "Cocina tradicional del Caribe colombiano con técnicas modernas. Sabores auténticos en un ambiente acogedor en el centro de Santa Marta.",
          distance: "14 km",
          image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Donde Chucho Gourmet",
          desc: "Versión exclusiva del clásico restaurante de mariscos. Alta cocina y los mejores frutos del mar en una propuesta gourmet inigualable.",
          distance: "13 km",
          image: "https://images.unsplash.com/photo-1619855544858-54d9dd0de8ea?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Serena Tropical Bistro",
          desc: "Bistró de ambiente tropical con platillos frescos e innovadores. Perfecto para disfrutar de una cena relajada con ingredientes locales.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Shio Asian Kitchen",
          desc: "Exquisita fusión de cocina asiática y sabores locales. Sushis, baos y platos orientales de alta calidad en un ambiente moderno.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1617196034183-421b4040d20d?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Siete Mares",
          desc: "Especialistas en pescados y mariscos frescos del Caribe. Una experiencia gastronómica que rinde homenaje a los océanos del mundo.",
          distance: "13 km",
          image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Buffalo Grill Santa Marta",
          desc: "Cortes de carne premium a la parrilla. El lugar ideal para los amantes de la buena carne en un ambiente familiar y acogedor.",
          distance: "14 km",
          image: "https://images.unsplash.com/photo-1544025162-d76538b95749?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Mompox Café & Bistro",
          desc: "Encantador café y bistró en el centro histórico, inspirado en la arquitectura colonial. Excelente café de origen, repostería artesanal y almuerzos.",
          distance: "13 km",
          image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Agua de Rio Cafe Bistro",
          desc: "Un oasis de naturaleza y tranquilidad. Ofrece comida saludable, postres deliciosos y cafés de origen en un ambiente bohemio único.",
          distance: "13 km",
          image: "https://images.unsplash.com/photo-1445116572327-3f0f26d0e5c4?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "La Muzzería",
          desc: "Auténtica pizza al estilo italiano con masa fina y crujiente. Ingredientes frescos y recetas tradicionales en el corazón de la ciudad.",
          distance: "13 km",
          image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Cinto cocina de playa",
          desc: "Cocina de playa con un toque sofisticado. Mariscos frescos, ceviches y cocteles frente al atardecer samario en ambiente relajado.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "cafes",
          name: "Massimo Caffe",
          desc: "Auténtico café al estilo italiano. Expresos perfectos, cappuccinos y una exquisita selección de pastelería artesanal importada.",
          distance: "13 km",
          image: "https://images.unsplash.com/photo-1445116518145-8ceac4f53589?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "cafes",
          name: "Origen Cafe al paso",
          desc: "Café de especialidad para llevar. La mejor opción para disfrutar de granos locales de la Sierra Nevada de Santa Marta.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1521017432531-fbd9da25d436?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "cafes",
          name: "Ikaro Cafe",
          desc: "Cafetería y restaurante con propuesta vegetariana y saludable. Espacio bohemio con café de origen, jugos naturales y delicias nutritivas.",
          distance: "13 km",
          image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "cafes",
          name: "Vivolo Cafe",
          desc: "Acogedor café reconocido por su excelente servicio y su completa barra de cafés especiales. Ambiente tranquilo ideal para trabajar o descansar.",
          distance: "14 km",
          image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "cafes",
          name: "Gnam Dolce",
          desc: "Pastelería y café de inspiración italiana. Postres artesanales irresistibles, croissants y bebidas calientes de primer nivel.",
          distance: "13 km",
          image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "cafes",
          name: "Lulo Café Bar",
          desc: "La combinación perfecta entre cafetería de día y bar animado de noche. Excelente ambiente en el Parque de los Novios del centro histórico.",
          distance: "13 km",
          image: "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "cafes",
          name: "MATTA Café Santa Marta",
          desc: "Café de especialidad enfocado en resaltar los mejores sabores de la región caribe. Diseño moderno, minimalista y muy instagrameable.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1525648199074-bea69168f121?q=80&w=800&auto=format&fit=crop"
        }
      ]
    },
    services: {
      title: "Servicios Cercanos",
      subtitle: "Información útil para tu estadía",
      transport: {
        title: "Transporte",
        text: "Puedes usar plataformas como Uber o solicitar servicio de taxi en la recepción del edificio."
      },
      supermarkets: {
        title: "Supermercados",
        items: [
          { name: "Carulla – CC Zazué Plaza", desc: "El centro comercial más completo de la zona. A solo 5 minutos en taxi. Supermercado Carulla con amplia variedad de productos frescos, importados y todo lo que necesitas para tu estadía." },
          { name: "Olímpica Pozos Colorados", desc: "Supermercado completo muy cerca de la zona, perfecto para compras rápidas del día a día." },
          { name: "Tienda D1", desc: "Tienda de descuento con productos básicos y artículos del hogar. Calle 114 # 4-3, Santa Marta." },
          { name: "Tienda ARA", desc: "Supermercado de precios bajos con amplia variedad de productos frescos. Calle 115 # 11-148, Santa Marta." }
        ]
      },
      malls: {
        title: "Centros Comerciales",
        items: [
          { name: "Zazué Plaza", desc: "El centro comercial más moderno de la zona. Carulla, tiendas de moda, restaurantes y cine. A 5 minutos del apartamento." },
          { name: "Centro Comercial Buenavista", desc: "Gran centro comercial con más de 200 locales, cine, patio de comidas y supermercado. El más completo de Santa Marta." },
          { name: "Centro Comercial Ocean Mall", desc: "Moderno mall frente al mar con tiendas, restaurantes y entretenimiento en Pozos Colorados." },
          { name: "Aluna Plaza Mall", desc: "Centro comercial familiar con supermercado, restaurantes, banco y locales de conveniencia." }
        ]
      },
      airport: "Aeropuerto Int. Simón Bolívar a solo 5 minutos"
    }
  },
  en: {
    nav: {
      manual: "Manual",
      guide: "Tourist Guide",
      services: "Services"
    },
    hero: {
      building: "Edificio Delventto",
      apt: "Tower 1, Apt 1213",
      floor: "Floor 12 · Pozos Colorados",
      location: "Santa Marta, Colombia • Pozos Colorados",
      welcome: "Welcome to your oceanfront home",
      qrLabel: "Scan to share this guide",
      highlights: [
        "🏊 Rooftop pool on floor 16",
        "✈️ 5 min from Airport",
        "🏖️ 200m from Cabo Tortuga Beach"
      ]
    },
    manual: {
      title: "House Manual",
      subtitle: "Everything you need to know for a perfect stay",
      sections: [
        {
          id: "checkin",
          icon: "Key",
          title: "Check-in & Check-out",
          content: [
            "Check-in: 3:00 PM",
            "Check-out: 11:00 AM",
            "Registration at Tower 1 reception is mandatory. Please bring a valid ID or passport.",
            "The building has strict security protocols for your peace of mind.",
            "When leaving: please turn off all lights, appliances, and air conditioning."
          ]
        },
        {
          id: "energy",
          icon: "Zap",
          title: "Energy System",
          content: [
            "Upon entering, press the button located to the right of the door to activate the apartment's electricity.",
            "Please wait a few minutes before turning on appliances (TV, AC) that are connected to the voltage regulator."
          ]
        },
        {
          id: "wifi",
          icon: "Wifi",
          title: "WiFi Connection",
          content: [
            "Network: CPE-4F99",
            "Password: 1234567890",
            "If you experience connection issues, unplug the router for 20 seconds and plug it back in."
          ]
        },
        {
          id: "ac",
          icon: "Wind",
          title: "Air Conditioning",
          content: [
            "Keep all doors and windows completely CLOSED while the AC is running.",
            "The recommended ideal temperature is 24°C (75°F).",
            "Please turn off the AC when leaving the apartment."
          ]
        },
        {
          id: "rules",
          icon: "ShieldCheck",
          title: "Apartment Rules",
          content: [
            "Tap water is NOT drinkable. Please use bottled water.",
            "Strictly NO smoking inside the apartment.",
            "No parties or loud music allowed (quiet hours after 10:00 PM).",
            "Trash: tie bags tightly and place them in the chute near the elevators.",
            "Do not sit on beds or furniture with wet clothing.",
            "Proper use of linens: avoid staining sheets and towels with sunscreen, oils, or hair dye.",
            "Please shake off beach sand before entering the apartment.",
            "After using the gas stove, ensure the knobs are completely turned off.",
            "Any damage or loss of items will result in additional charges."
          ]
        },
        {
          id: "amenities",
          icon: "Waves",
          title: "Building Amenities",
          content: [
            "🏊 Panoramic pool on the 16th Floor (Open 9:00 AM – 8:00 PM) — the best sunset spot in Pozos Colorados.",
            "🌊 Children's water park.",
            "🛁 Relaxing jacuzzis.",
            "💪 Fully equipped gym.",
            "🔥 BBQ zone (prior reservation required at reception).",
            "🎮 Game room and Sauna."
          ]
        },
        {
          id: "bathroom",
          icon: "Droplets",
          title: "Bathroom & Shower",
          content: [
            "The building has a constant pressure system for a great shower experience.",
            "Please DO NOT flush toilet paper, sanitary products, or foreign objects down the toilet."
          ]
        },
        {
          id: "kitchen",
          icon: "Utensils",
          title: "Kitchen",
          content: [
            "The apartment has a gas stove and fully equipped kitchen utensils.",
            "After using the gas stove, make sure the knobs are completely off to prevent leaks."
          ]
        }
      ]
    },
    guide: {
      title: "Tourist Guide",
      subtitle: "Discover the best of Santa Marta and its surroundings",
      categories: {
        beaches: "Beaches",
        restaurants: "Restaurants",
        attractions: "Attractions",
        cafes: "Cafés"
      },
      places: [
        {
          type: "beaches",
          name: "Cabo Tortuga Beach",
          desc: "Just 200 meters from the apartment! A beautiful private white-sand bay with crystal-clear waters. The most peaceful spot in Pozos Colorados.",
          distance: "200 m",
          image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "beaches",
          name: "Bello Horizonte",
          desc: "Expansive beach with calm waters, ideal for water sports, sunset walks and beachfront restaurants.",
          distance: "2 km",
          image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "beaches",
          name: "Bahía Concha – Tayrona Park",
          desc: "Turquoise bay surrounded by tropical jungle inside Tayrona National Park. One of Colombia's most beautiful beaches, perfect for snorkeling.",
          distance: "45 km",
          image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "beaches",
          name: "Cabo San Juan – Tayrona Park",
          desc: "Tayrona's most iconic beach. Leaning palms, hammocks and postcard scenery where the jungle meets the Caribbean. A must-see.",
          distance: "50 km",
          image: "https://images.unsplash.com/photo-1566438480900-0609be27a4be?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "beaches",
          name: "Playa Blanca",
          desc: "Emerald crystal-clear waters and fine sand near Taganga. A hidden gem just minutes from Santa Marta, ideal for snorkeling and diving in an almost untouched natural setting.",
          distance: "15 km",
          image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Tayrona National Park",
          desc: "A world-class nature reserve where tropical rainforest meets the Caribbean. Hiking, exotic wildlife, pristine beaches, and ancient Tayrona archaeological sites. Colombia's most visited national park.",
          distance: "40 km",
          image: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Minca – Waterfalls & Coffee",
          desc: "Mountain village at 650m altitude with stunning waterfalls (Pozo Azul, Marinka), specialty coffee farms, exotic bird watching, and cool mountain air. The perfect escape 45 min from Santa Marta.",
          distance: "45 min",
          image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Santa Marta Historic Center",
          desc: "The oldest colonial city in South America. Plaza de Bolívar, the 1766 Cathedral, Casa de la Aduana, vibrant bar scene at Parque de los Novios, and the lively Public Market.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Parque de los Novios",
          desc: "Santa Marta's main social square, surrounded by bars, restaurants and a vibrant nightlife. The heart of the city's social and cultural scene after sunset.",
          distance: "13 km",
          image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Bahía de Santa Marta",
          desc: "The city's scenic waterfront, perfect for sunset walks enjoying the sea breeze, sailboats and views of the iconic Morro de Santa Marta.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Mundo Marino Aquarium",
          desc: "Family-friendly aquarium in El Rodadero showcasing the rich marine life of the Colombian Caribbean, including dolphins, sharks, and tropical species.",
          distance: "4 km",
          image: "https://images.unsplash.com/photo-1544551763-77ef2d0ca2e1?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Taganga",
          desc: "Colorful fishing village and diving mecca. Calm beaches, spectacular viewpoints, and certified scuba diving courses among colorful coral reefs.",
          distance: "16 km",
          image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Quinta de San Pedro Alejandrino",
          desc: "Historic colonial hacienda and botanical garden where Simón Bolívar spent his final days. Museum, art, and 17th-century architecture surrounded by lush gardens.",
          distance: "15 km",
          image: "https://images.unsplash.com/photo-1587502537745-84b19f586dc4?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Tairona Gold Museum",
          desc: "Located in the Casa de la Aduana, it showcases fascinating gold pieces and pre-Columbian Tairona culture. Free admission.",
          distance: "13 km",
          image: "https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Guasimo",
          desc: "Traditional Colombian Caribbean cuisine with modern techniques. Authentic flavors in a cozy setting in the heart of Santa Marta.",
          distance: "14 km",
          image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Donde Chucho Gourmet",
          desc: "The upscale version of the classic seafood institution. Fine dining with the best fruits of the sea in an unmatched gourmet experience.",
          distance: "13 km",
          image: "https://images.unsplash.com/photo-1619855544858-54d9dd0de8ea?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Serena Tropical Bistro",
          desc: "Tropical-atmosphere bistro with fresh, innovative dishes. Perfect for a relaxed dinner with local ingredients and creative presentations.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Shio Asian Kitchen",
          desc: "Exquisite fusion of Asian cuisine and local flavors. High-quality sushi, baos, and oriental dishes in a modern, stylish setting.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1617196034183-421b4040d20d?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Siete Mares",
          desc: "Specialists in fresh Caribbean fish and seafood. A gastronomic experience that pays homage to the seven seas in every bite.",
          distance: "13 km",
          image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Buffalo Grill Santa Marta",
          desc: "Premium grilled cuts of meat cooked to perfection. The ideal spot for meat lovers in a warm, family-friendly atmosphere.",
          distance: "14 km",
          image: "https://images.unsplash.com/photo-1544025162-d76538b95749?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Mompox Café & Bistro",
          desc: "Charming café and bistro in the historic center inspired by colonial architecture. Excellent origin coffee, artisan pastries, and hearty lunches.",
          distance: "13 km",
          image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Agua de Rio Cafe Bistro",
          desc: "A nature-inspired oasis of calm. Healthy food, delicious desserts, and origin coffees in a one-of-a-kind bohemian setting.",
          distance: "13 km",
          image: "https://images.unsplash.com/photo-1445116572327-3f0f26d0e5c4?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "La Muzzería",
          desc: "Authentic Italian-style thin-crust pizza with fresh ingredients and traditional recipes in the heart of the city.",
          distance: "13 km",
          image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Cinto cocina de playa",
          desc: "Sophisticated beach cooking. Fresh ceviche, seafood, and cocktails with a front-row view of the Santa Marta sunset.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "cafes",
          name: "Massimo Caffe",
          desc: "Authentic Italian-style coffee bar. Perfect espressos, cappuccinos, and an exquisite selection of imported artisan pastries.",
          distance: "13 km",
          image: "https://images.unsplash.com/photo-1445116518145-8ceac4f53589?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "cafes",
          name: "Origen Cafe al paso",
          desc: "Specialty coffee to go. The best option to enjoy single-origin beans from the Sierra Nevada de Santa Marta.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1521017432531-fbd9da25d436?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "cafes",
          name: "Ikaro Cafe",
          desc: "Café and vegetarian restaurant with a healthy, wholesome menu. Bohemian space with origin coffee, fresh juices, and nutritious delights.",
          distance: "13 km",
          image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "cafes",
          name: "Vivolo Cafe",
          desc: "Cozy café known for its excellent service and complete specialty coffee bar. A quiet atmosphere ideal for working or unwinding.",
          distance: "14 km",
          image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "cafes",
          name: "Gnam Dolce",
          desc: "Italian-inspired pastry café. Irresistible artisan desserts, freshly baked croissants, and premium hot beverages to start your day right.",
          distance: "13 km",
          image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "cafes",
          name: "Lulo Café Bar",
          desc: "The perfect blend of daytime café and lively evening bar. Great atmosphere at Parque de los Novios in the historic center.",
          distance: "13 km",
          image: "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "cafes",
          name: "MATTA Café Santa Marta",
          desc: "Specialty café focused on highlighting the best flavors of the Caribbean region. Modern, minimalist design in a very photogenic setting.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1525648199074-bea69168f121?q=80&w=800&auto=format&fit=crop"
        }
      ]
    },
    services: {
      title: "Nearby Services",
      subtitle: "Useful information for your stay",
      transport: {
        title: "Transportation",
        text: "You can use platforms like Uber or request a taxi service at the building's reception desk."
      },
      supermarkets: {
        title: "Supermarkets",
        items: [
          { name: "Carulla – CC Zazué Plaza", desc: "The most complete shopping center in the area, just 5 minutes by taxi. Carulla supermarket with a wide variety of fresh and imported products — everything you need for your stay." },
          { name: "Olímpica Pozos Colorados", desc: "Full supermarket very close to the area, perfect for quick everyday purchases." },
          { name: "Tienda D1", desc: "Discount store with basic groceries and household items. Calle 114 # 4-3, Santa Marta." },
          { name: "Tienda ARA", desc: "Budget supermarket with a wide variety of fresh products. Calle 115 # 11-148, Santa Marta." }
        ]
      },
      malls: {
        title: "Shopping Centers",
        items: [
          { name: "Zazué Plaza", desc: "The most modern shopping center in the area. Carulla, fashion stores, restaurants and cinema. 5 minutes from the apartment." },
          { name: "Centro Comercial Buenavista", desc: "Large shopping center with over 200 stores, cinema, food court and supermarket. The most complete in Santa Marta." },
          { name: "Centro Comercial Ocean Mall", desc: "Modern seaside mall with stores, restaurants and entertainment in Pozos Colorados." },
          { name: "Aluna Plaza Mall", desc: "Family shopping center with supermarket, restaurants, bank, and convenience stores." }
        ]
      },
      airport: "Int. Simón Bolívar Airport — just 5 minutes away"
    }
  }
};
