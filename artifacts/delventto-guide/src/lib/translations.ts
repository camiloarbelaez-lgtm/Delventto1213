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
      location: "Santa Marta, Colombia • Pozos Colorados",
      welcome: "Bienvenidos a su hogar frente al mar",
      qrLabel: "Escanea para compartir esta guía"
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
            "Es obligatorio registrarse en la recepción de la Torre 1 presentando documento de identidad.",
            "El edificio cuenta con estrictos protocolos de seguridad para su tranquilidad."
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
          icon: "Thermostat",
          title: "Aire Acondicionado",
          content: [
            "Mantenga puertas y ventanas completamente CERRADAS mientras el aire acondicionado esté encendido.",
            "La temperatura ideal recomendada es de 24°C.",
            "Por favor apague todas las unidades al salir del apartamento para conservar energía."
          ]
        },
        {
          id: "rules",
          icon: "ShieldCheck",
          title: "Reglas del Apartamento",
          content: [
            "El agua del grifo NO es potable. Por favor no la beba.",
            "Estrictamente prohibido fumar dentro del apartamento.",
            "No se permiten fiestas ni música a alto volumen (Horario de silencio después de las 10:00 PM).",
            "Basura: Cierre bien las bolsas y deposítelas en el 'shut' (depósito) ubicado cerca a los ascensores.",
            "No sentarse en las camas o muebles con ropa mojada.",
            "Uso adecuado de lencería: evite manchar sábanas y toallas con bloqueador solar, bronceadores o tintes de cabello.",
            "Por favor sacuda la arena de la playa de su ropa y zapatos antes de ingresar.",
            "Después de usar la estufa a gas, asegúrese de que las perillas estén completamente cerradas.",
            "Cualquier daño o pérdida de elementos resultará en cargos adicionales."
          ]
        },
        {
          id: "amenities",
          icon: "Waves",
          title: "Zonas Comunes del Edificio",
          content: [
            "Piscina panorámica en el piso 16 (Abierta de 9:00 AM a 8:00 PM).",
            "Parque acuático para niños.",
            "Jacuzzis relajantes.",
            "Gimnasio completamente equipado.",
            "Zona de BBQ (requiere reserva previa).",
            "Salón de juegos y Sauna."
          ]
        },
        {
          id: "bathroom",
          icon: "Droplets",
          title: "Baño y Ducha",
          content: [
            "Por favor NO arroje papel higiénico, toallas sanitarias u otros objetos extraños en el inodoro para evitar obstrucciones."
          ]
        },
        {
          id: "kitchen",
          icon: "Utensils",
          title: "Cocina",
          content: [
            "El apartamento cuenta con estufa y utensilios de cocina completos.",
            "Por cortesía, le solicitamos dejar limpios los utensilios y la vajilla antes de su salida."
          ]
        },
        {
          id: "entertainment",
          icon: "Tv",
          title: "TV y Entretenimiento",
          content: [
            "Disponemos de TV por cable y aplicaciones de streaming en los televisores.",
            "Recuerde cerrar todas sus sesiones personales (Netflix, Prime, etc.) antes de retirarse."
          ]
        }
      ]
    },
    guide: {
      title: "Guía Turística",
      subtitle: "Descubre los mejores lugares alrededor",
      categories: {
        beaches: "Playas",
        restaurants: "Restaurantes",
        attractions: "Atracciones"
      },
      places: [
        {
          type: "beaches",
          name: "Playa Cabo Tortuga",
          desc: "¡A solo 200 metros del apartamento! Una hermosa y tranquila bahía de arena blanca.",
          distance: "200m",
          image: "https://images.unsplash.com/photo-1596423735880-5c6fa7cc132a?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "beaches",
          name: "Bello Horizonte",
          desc: "Extensa playa ideal para caminatas al atardecer y deportes acuáticos.",
          distance: "2 km",
          image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Ouzo",
          desc: "Comida mediterránea exquisita con vista al Parque de los Novios en el centro.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Donde Chucho",
          desc: "Un clásico de Santa Marta para disfrutar de los mejores mariscos y pescados frescos.",
          distance: "5 km",
          image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Centro Histórico",
          desc: "Calles coloniales, plazas vibrantes, bares y la Catedral más antigua de Colombia.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1582294154146-55a2ee21bc11?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Parque Tayrona",
          desc: "Reserva natural con selva tropical y algunas de las playas más hermosas del mundo.",
          distance: "40 km",
          image: "https://images.unsplash.com/photo-1549487920-5cfa2c3f81ff?q=80&w=800&auto=format&fit=crop"
        }
      ]
    },
    services: {
      title: "Servicios Cercanos",
      subtitle: "Contactos útiles para tu estadía",
      taxis: {
        title: "Taxis Seguros",
        items: [
          { name: "Taxicom", phone: "311 423 2323" },
          { name: "Taxis 1A", phone: "(605) 422 7255" }
        ]
      },
      supermarkets: {
        title: "Supermercados",
        items: [
          { name: "Carulla Zazué Plaza", desc: "A 5 minutos en taxi. Gran variedad de productos importados y frescos." },
          { name: "Olímpica Pozos Colorados", desc: "Supermercado completo muy cerca de la zona." }
        ]
      },
      airport: "Aeropuerto Int. Simón Bolívar a 5 minutos"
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
      location: "Santa Marta, Colombia • Pozos Colorados",
      welcome: "Welcome to your oceanfront home",
      qrLabel: "Scan to share this guide"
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
            "Registration at Tower 1 reception is mandatory. Please present a valid ID/Passport.",
            "The building has strict security protocols for your peace of mind."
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
          icon: "Thermostat",
          title: "Air Conditioning",
          content: [
            "Keep all doors and windows completely CLOSED while the AC is running.",
            "The recommended ideal temperature is 24°C (75°F).",
            "Please turn off all AC units when leaving the apartment to conserve energy."
          ]
        },
        {
          id: "rules",
          icon: "ShieldCheck",
          title: "Apartment Rules",
          content: [
            "Tap water is NOT drinkable. Please use bottled water for drinking.",
            "Strictly NO smoking inside the apartment.",
            "No parties or loud music allowed (Quiet hours after 10:00 PM).",
            "Trash: Tie bags securely and place them in the trash chute ('shut') near the elevators.",
            "Do not sit on beds or indoor furniture with wet clothing.",
            "Proper use of linens: avoid staining sheets and towels with sunscreen, tanning oils, or hair dye.",
            "Please shake off beach sand from clothing and shoes before entering.",
            "After using the gas stove, ensure the knobs are completely turned off.",
            "Any damage or loss of items will result in additional charges."
          ]
        },
        {
          id: "amenities",
          icon: "Waves",
          title: "Building Amenities",
          content: [
            "Panoramic pool on the 16th floor (Open 9:00 AM to 8:00 PM).",
            "Children's water park.",
            "Relaxing Jacuzzis.",
            "Fully equipped gym.",
            "BBQ zone (requires prior reservation).",
            "Game room and Sauna."
          ]
        },
        {
          id: "bathroom",
          icon: "Droplets",
          title: "Bathroom & Shower",
          content: [
            "Please DO NOT flush toilet paper, sanitary products, or other foreign objects down the toilet to prevent clogging."
          ]
        },
        {
          id: "kitchen",
          icon: "Utensils",
          title: "Kitchen",
          content: [
            "The apartment features a fully equipped kitchen with stove and utensils.",
            "As a courtesy, please leave utensils and dishes clean before your departure."
          ]
        },
        {
          id: "entertainment",
          icon: "Tv",
          title: "TV & Entertainment",
          content: [
            "Cable TV and streaming apps are available on the televisions.",
            "Remember to log out of your personal accounts (Netflix, Prime, etc.) before leaving."
          ]
        }
      ]
    },
    guide: {
      title: "Tourist Guide",
      subtitle: "Discover the best places around",
      categories: {
        beaches: "Beaches",
        restaurants: "Restaurants",
        attractions: "Attractions"
      },
      places: [
        {
          type: "beaches",
          name: "Cabo Tortuga Beach",
          desc: "Just 200 meters from the apartment! A beautiful and quiet white sand bay.",
          distance: "200m",
          image: "https://images.unsplash.com/photo-1596423735880-5c6fa7cc132a?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "beaches",
          name: "Bello Horizonte",
          desc: "Extensive beach ideal for sunset walks and water sports.",
          distance: "2 km",
          image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Ouzo",
          desc: "Exquisite Mediterranean food overlooking Parque de los Novios downtown.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "restaurants",
          name: "Donde Chucho",
          desc: "A Santa Marta classic to enjoy the best fresh seafood and fish.",
          distance: "5 km",
          image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Historic Center",
          desc: "Colonial streets, vibrant squares, bars, and the oldest Cathedral in Colombia.",
          distance: "12 km",
          image: "https://images.unsplash.com/photo-1582294154146-55a2ee21bc11?q=80&w=800&auto=format&fit=crop"
        },
        {
          type: "attractions",
          name: "Tayrona National Park",
          desc: "Nature reserve with tropical rainforest and some of the most beautiful beaches in the world.",
          distance: "40 km",
          image: "https://images.unsplash.com/photo-1549487920-5cfa2c3f81ff?q=80&w=800&auto=format&fit=crop"
        }
      ]
    },
    services: {
      title: "Nearby Services",
      subtitle: "Useful contacts for your stay",
      taxis: {
        title: "Safe Taxis",
        items: [
          { name: "Taxicom", phone: "311 423 2323" },
          { name: "Taxis 1A", phone: "(605) 422 7255" }
        ]
      },
      supermarkets: {
        title: "Supermarkets",
        items: [
          { name: "Carulla Zazué Plaza", desc: "5 mins by taxi. Great variety of fresh and imported products." },
          { name: "Olímpica Pozos Colorados", desc: "Complete supermarket very close to the area." }
        ]
      },
      airport: "Int. Simón Bolívar Airport 5 mins away"
    }
  }
};
