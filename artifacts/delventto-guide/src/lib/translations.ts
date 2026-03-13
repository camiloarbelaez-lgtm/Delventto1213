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
            "Después de usar la estufa, asegúrese de que quede completamente apagada para evitar fugas de gas.",
            "El TV cuenta con servicio de cable y aplicaciones de streaming. Recuerde cerrar sus sesiones antes de retirarse."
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
          image: "https://images.unsplash.com/photo-1596423735880-5c6fa7cc132a?q=80&w=800&auto=format&fit=crop"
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
          image: "https://images.unsplash.com/photo-1549487920-5cfa2c3f81ff?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "beaches",
          name: "Cabo San Juan – Parque Tayrona",
          desc: "La playa más icónica del Parque Tayrona. Palmeras inclinadas, hamacas y paisajes de postal entre la selva y el Caribe. Imprescindible.",
          distance: "50 km",
          image: "https://images.unsplash.com/photo-1598971639058-c94fe7b76dc0?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Parque Nacional Tayrona",
          desc: "Reserva natural de clase mundial. Selva tropical que se funde con el Caribe. Senderismo, fauna exótica, playas vírgenes y sitios arqueológicos Tayrona. El parque más visitado de Colombia.",
          distance: "40 km",
          image: "https://images.unsplash.com/photo-1582294154146-55a2ee21bc11?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Minca – Cascadas y Café",
          desc: "Pueblo de montaña a 650 m sobre el nivel del mar. Cascadas (Pozo Azul, Marinka), fincas de café de especialidad, aves exóticas y fresco clima de sierra. El retiro perfecto a 45 min de Santa Marta.",
          distance: "45 min",
          image: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Centro Histórico de Santa Marta",
          desc: "La ciudad colonial más antigua de Suramérica. Plaza de Bolívar, Catedral de Santa Marta (1766), Casa de la Aduana, bares de la calle del Parque de los Novios y el vibrante Mercado Público.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1558642891-54be180ea339?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Ouzo",
          desc: "El mejor restaurante mediterráneo de Santa Marta. Pastas artesanales, mariscos frescos y carnes premium con vista al Parque de los Novios. Reserva recomendada.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Donde Chucho",
          desc: "Un ícono de la gastronomía samaria. Ceviches, cazuelas de mariscos, pescado frito y el mejor arroz de coco de Santa Marta. Ambiente local y auténtico.",
          distance: "5 km",
          image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Burukuka",
          desc: "Gastronomía colombiana contemporánea con ingredientes locales y técnicas modernas. Cocina de autor en el corazón del centro histórico. Uno de los más reconocidos de la ciudad.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "cafes",
          name: "Cafés de Especialidad – Centro Histórico",
          desc: "El centro histórico alberga varias cafeterías de especialidad con granos de la Sierra Nevada y Minca. Perfectas para un desayuno o tarde entre libros y arquitectura colonial.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=800&auto=format&fit=crop"
        }
      ]
    },
    services: {
      title: "Servicios Cercanos",
      subtitle: "Contactos útiles para tu estadía",
      taxis: {
        title: "Taxis Seguros 24/7",
        subtitle: "Disponibles las 24 horas, los 7 días de la semana",
        items: [
          { name: "Taxicom", phone: "311 423 2323" },
          { name: "Taxis 1A", phone: "(605) 422 7255" }
        ]
      },
      supermarkets: {
        title: "Supermercados",
        items: [
          { name: "Carulla – CC Zazué Plaza", desc: "El centro comercial más completo de la zona. A solo 5 minutos en taxi. Supermercado Carulla con amplia variedad de productos frescos, importados y todo lo que necesitas para tu estadía." },
          { name: "Olímpica Pozos Colorados", desc: "Supermercado completo muy cerca de la zona, perfecto para compras rápidas del día a día." }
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
          title: "Kitchen & Entertainment",
          content: [
            "The apartment has a gas stove and fully equipped kitchen utensils.",
            "After using the gas stove, make sure the knobs are completely off to prevent leaks.",
            "Cable TV and streaming apps are available. Remember to log out of your accounts (Netflix, Prime, etc.) before leaving."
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
          image: "https://images.unsplash.com/photo-1596423735880-5c6fa7cc132a?q=80&w=800&auto=format&fit=crop"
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
          image: "https://images.unsplash.com/photo-1549487920-5cfa2c3f81ff?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "beaches",
          name: "Cabo San Juan – Tayrona Park",
          desc: "Tayrona's most iconic beach. Leaning palms, hammocks and postcard scenery where the jungle meets the Caribbean. A must-see.",
          distance: "50 km",
          image: "https://images.unsplash.com/photo-1598971639058-c94fe7b76dc0?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Tayrona National Park",
          desc: "A world-class nature reserve where tropical rainforest meets the Caribbean. Hiking, exotic wildlife, pristine beaches, and ancient Tayrona archaeological sites. Colombia's most visited national park.",
          distance: "40 km",
          image: "https://images.unsplash.com/photo-1582294154146-55a2ee21bc11?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Minca – Waterfalls & Coffee",
          desc: "Mountain village at 650m altitude with stunning waterfalls (Pozo Azul, Marinka), specialty coffee farms, exotic bird watching, and cool mountain air. The perfect escape 45 min from Santa Marta.",
          distance: "45 min",
          image: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Santa Marta Historic Center",
          desc: "The oldest colonial city in South America. Plaza de Bolívar, the 1766 Cathedral, Casa de la Aduana, vibrant bar scene at Parque de los Novios, and the lively Public Market.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1558642891-54be180ea339?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Ouzo",
          desc: "Santa Marta's finest Mediterranean restaurant. Handmade pasta, fresh seafood, and premium meats overlooking Parque de los Novios. Reservations recommended.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Donde Chucho",
          desc: "A Santa Marta icon. Famous for its ceviches, seafood stews, fried fish, and the best coconut rice in the city. Authentic local atmosphere.",
          distance: "5 km",
          image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Burukuka",
          desc: "Contemporary Colombian cuisine with local ingredients and modern techniques. Chef-driven cooking in the heart of the historic center. One of the city's most acclaimed restaurants.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "cafes",
          name: "Specialty Coffee – Historic Center",
          desc: "The historic center is home to several specialty coffee shops featuring beans from the Sierra Nevada and Minca. Perfect for breakfast or an afternoon among books and colonial architecture.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=800&auto=format&fit=crop"
        }
      ]
    },
    services: {
      title: "Nearby Services",
      subtitle: "Useful contacts for your stay",
      taxis: {
        title: "Safe Taxis 24/7",
        subtitle: "Available 24 hours a day, 7 days a week",
        items: [
          { name: "Taxicom", phone: "311 423 2323" },
          { name: "Taxis 1A", phone: "(605) 422 7255" }
        ]
      },
      supermarkets: {
        title: "Supermarkets",
        items: [
          { name: "Carulla – CC Zazué Plaza", desc: "The most complete shopping center in the area, just 5 minutes by taxi. Carulla supermarket with a wide variety of fresh and imported products — everything you need for your stay." },
          { name: "Olímpica Pozos Colorados", desc: "Full supermarket very close to the area, perfect for quick everyday purchases." }
        ]
      },
      airport: "Int. Simón Bolívar Airport — just 5 minutes away"
    }
  }
};
