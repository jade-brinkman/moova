// Contenu des rubriques. Modifie ici, pas besoin de toucher au HTML.
// link : null = bouton « Bientôt disponible ». color : couleur du visuel provisoire.
const NAV = [
  { id: "logement", href: "rubrique.html?p=logement", label: { fr: "Logement", en: "Housing", es: "Alojamiento" } },
  { id: "travail", href: "rubrique.html?p=travail", label: { fr: "Travail", en: "Work", es: "Trabajo" } },
  { id: "activites", href: "activites.html", label: { fr: "Activités", en: "Activities", es: "Actividades" } },
  { id: "transports", href: "rubrique.html?p=transports", label: { fr: "Transports", en: "Transport", es: "Transporte" } },
  { id: "nourriture", href: "rubrique.html?p=nourriture", label: { fr: "Nourriture", en: "Food", es: "Comida" } },
  { id: "argent", href: "rubrique.html?p=argent", label: { fr: "Argent", en: "Money", es: "Dinero" } },
  { id: "demarches", href: "rubrique.html?p=demarches", label: { fr: "Démarches", en: "Admin", es: "Trámites" } },
  { id: "communautes", href: "rubrique.html?p=communautes", label: { fr: "Communautés", en: "Communities", es: "Comunidades" } },
  { id: "evenements", href: "rubrique.html?p=evenements", label: { fr: "Événements", en: "Events", es: "Eventos" } }
];

const PAGES = {
  logement: {
    title: { fr: "Logement", en: "Housing", es: "Alojamiento" },
    intro: { fr: "Où chercher une chambre ou un appart, et comment éviter les arnaques.", en: "Where to look for a room or flat, and how to avoid scams.", es: "Dónde buscar habitación o piso, y cómo evitar estafas." },
    color: "ocean",
    cards: [
      { title: { fr: "Groupes Facebook", en: "Facebook groups", es: "Grupos de Facebook" }, text: { fr: "« Sydney flatmates » et « Share house Sydney ». Très actifs, méfie-toi des annonces trop belles.", en: "\"Sydney flatmates\" and \"Share house Sydney\". Very active, but be wary of deals that look too good.", es: "\"Sydney flatmates\" y \"Share house Sydney\". Muy activos, desconfía de las ofertas demasiado buenas." }, link: null, label: { fr: "Rejoindre", en: "Join", es: "Unirse" } },
      { title: { fr: "Flatmates.com.au", en: "Flatmates.com.au", es: "Flatmates.com.au" }, text: { fr: "Le site de colocation de référence en Australie.", en: "Australia's main flatmate-finding site.", es: "La principal web de compañeros de piso en Australia." }, link: "https://flatmates.com.au", label: { fr: "Visiter le site", en: "Visit the site", es: "Visitar la web" } },
      { title: { fr: "Anti-arnaque", en: "Scam check", es: "Anti-estafas" }, text: { fr: "Ne paie jamais un dépôt avant d'avoir visité ou signé. Refuse tout virement à un inconnu.", en: "Never pay a deposit before visiting or signing. Refuse transfers to someone you have never met.", es: "Nunca pagues una fianza antes de visitar o firmar. Rechaza transferencias a desconocidos." }, link: null, label: { fr: "Lire le guide", en: "Read the guide", es: "Leer la guía" } }
    ]
  },
  travail: {
    title: { fr: "Travail", en: "Work", es: "Trabajo" },
    intro: { fr: "Trouver un job rapidement, même sans expérience locale.", en: "Find a job fast, even without local experience.", es: "Encuentra trabajo rápido, incluso sin experiencia local." },
    color: "coral",
    cards: [
      { title: { fr: "Seek", en: "Seek", es: "Seek" }, text: { fr: "Le plus grand site d'emploi australien.", en: "Australia's largest job board.", es: "La mayor bolsa de empleo de Australia." }, link: "https://www.seek.com.au", label: { fr: "Voir les offres", en: "See jobs", es: "Ver ofertas" } },
      { title: { fr: "Indeed", en: "Indeed", es: "Indeed" }, text: { fr: "Pratique pour les petits jobs : hospitality, retail, événementiel.", en: "Handy for casual jobs: hospitality, retail, events.", es: "Práctico para trabajos ocasionales: hostelería, comercio, eventos." }, link: "https://au.indeed.com", label: { fr: "Voir les offres", en: "See jobs", es: "Ver ofertas" } },
      { title: { fr: "Uber Eats : 500 $ de bonus", en: "Uber Eats: $500 bonus", es: "Uber Eats: bono de 500 $" }, text: { fr: "Inscris-toi avec notre lien de parrainage et gagne 500 $ si tu fais 100 courses en 60 jours. Bonus non garanti pour tout le monde, conditions et éligibilité sur le site.", en: "Sign up with our referral link and earn $500 if you complete 100 deliveries within 60 days. Bonus not guaranteed for everyone; conditions and eligibility on the site.", es: "Regístrate con nuestro enlace de referido y gana 500 $ si completas 100 entregas en 60 días. Bono no garantizado para todos; condiciones en la web." }, link: LINK_TODO, label: { fr: "Je m'inscris", en: "Sign up", es: "Registrarme" }, highlight: true, referral: true }
    ]
  },
  transports: {
    title: { fr: "Transports et vélos", en: "Transport and bikes", es: "Transporte y bicicletas" },
    intro: { fr: "Se déplacer dans Sydney en train, bus, ferry ou à vélo.", en: "Getting around Sydney by train, bus, ferry or bike.", es: "Moverse por Sídney en tren, bus, ferry o bicicleta." },
    color: "ocean",
    cards: [
      { title: { fr: "Opal card", en: "Opal card", es: "Opal card" }, text: { fr: "La carte de transport de Sydney : train, bus, ferry, tram.", en: "Sydney's transport card: train, bus, ferry, light rail.", es: "La tarjeta de transporte de Sídney: tren, bus, ferry, tranvía." }, link: "https://www.opal.com.au", label: { fr: "Voir Opal", en: "See Opal", es: "Ver Opal" } },
      { title: { fr: "Location de vélos", en: "Bike hire", es: "Alquiler de bicicletas" }, text: { fr: "Vélos en libre-service et en location pour découvrir la ville.", en: "Self-service and rental bikes to explore the city.", es: "Bicicletas de autoservicio y alquiler para explorar la ciudad." }, link: "https://www.bikesydney.com.au", label: { fr: "Voir Bike Sydney", en: "See Bike Sydney", es: "Ver Bike Sydney" } },
      { title: { fr: "Trottinettes", en: "E-scooters", es: "Patinetes eléctricos" }, text: { fr: "Trottinettes et vélos électriques en libre-service.", en: "E-scooters and e-bikes on demand.", es: "Patinetes y bicis eléctricas de autoservicio." }, link: "https://www.li.me", label: { fr: "Voir Lime", en: "See Lime", es: "Ver Lime" } }
    ]
  },
  nourriture: {
    title: { fr: "Nourriture", en: "Food", es: "Comida" },
    intro: { fr: "Bons plans pour manger pas cher et découvrir la scène food de Sydney.", en: "Good deals to eat well on a budget and discover Sydney's food scene.", es: "Buenas ofertas para comer barato y descubrir la escena gastronómica de Sídney." },
    color: "coral",
    cards: [
      { title: { fr: "EatClub", en: "EatClub", es: "EatClub" }, text: { fr: "Réductions chaque jour dans les restaurants et bars de Sydney.", en: "Daily discounts at restaurants and bars across Sydney.", es: "Descuentos diarios en restaurantes y bares de Sídney." }, link: LINK_TODO, label: { fr: "Télécharger l'appli", en: "Download the app", es: "Descargar la app" }, referral: true },
      { title: { fr: "Firstable", en: "Firstable", es: "Firstable" }, text: { fr: "Offres sur les restaurants et les achats du quotidien.", en: "Offers on restaurants and everyday shopping.", es: "Ofertas en restaurantes y compras diarias." }, link: LINK_TODO, label: { fr: "Télécharger l'appli", en: "Download the app", es: "Descargar la app" }, referral: true }
    ]
  },
  argent: {
    title: { fr: "Argent", en: "Money", es: "Dinero" },
    intro: { fr: "Transférer ton argent entre la France et l'Australie sans payer trop de frais.", en: "Move money between France and Australia without paying high fees.", es: "Transfiere dinero entre Francia y Australia sin pagar comisiones altas." },
    color: "ocean",
    cards: [
      { title: { fr: "Wise", en: "Wise", es: "Wise" }, text: { fr: "Transferts entre la France et l'Australie avec des frais très bas.", en: "Transfer money between France and Australia with low fees.", es: "Transferencias entre Francia y Australia con comisiones bajas." }, link: LINK_TODO, label: { fr: "Ouvrir un compte Wise", en: "Open a Wise account", es: "Abrir cuenta Wise" }, highlight: true, referral: true },
      { title: { fr: "Conseils bancaires", en: "Banking tips", es: "Consejos bancarios" }, text: { fr: "Ouvre un compte australien dès que possible, et garde ton compte français pour les virements depuis la France.", en: "Open an Australian account as soon as you can, and keep your French account for transfers from France.", es: "Abre una cuenta australiana lo antes posible y conserva la francesa para transferencias desde Francia." }, link: null, label: { fr: "Lire le guide", en: "Read the guide", es: "Leer la guía" } }
    ]
  },
  demarches: {
    title: { fr: "Démarches", en: "Admin", es: "Trámites" },
    intro: { fr: "Les papiers à faire dès ton arrivée pour travailler et vivre tranquillement.", en: "The paperwork to do on arrival so you can work and settle in.", es: "Los trámites que debes hacer al llegar para trabajar y instalarte." },
    color: "coral",
    cards: [
      { title: { fr: "TFN", en: "TFN", es: "TFN" }, text: { fr: "Ton numéro fiscal (Tax File Number), indispensable pour travailler.", en: "Your Tax File Number, needed to work.", es: "Tu número de contribuyente (Tax File Number), necesario para trabajar." }, link: "https://www.ato.gov.au", label: { fr: "Voir l'ATO", en: "See the ATO", es: "Ver la ATO" } },
      { title: { fr: "Medicare", en: "Medicare", es: "Medicare" }, text: { fr: "Le système de santé public, selon ton statut. Vérifie ton éligibilité.", en: "Public health system, depending on your status. Check your eligibility.", es: "Sistema público de salud, según tu situación. Verifica tu elegibilidad." }, link: "https://www.servicesaustralia.gov.au", label: { fr: "Voir Services Australia", en: "See Services Australia", es: "Ver Services Australia" } },
      { title: { fr: "Assurance santé", en: "Health insurance", es: "Seguro de salud" }, text: { fr: "Pense à une assurance privée ou de voyage pendant la période d'attente.", en: "Consider private or travel health insurance while you wait for eligibility.", es: "Considera un seguro privado o de viaje mientras esperas tu elegibilidad." }, link: null, label: { fr: "Lire le guide", en: "Read the guide", es: "Leer la guía" } }
    ]
  },
  communautes: {
    title: { fr: "Communautés", en: "Communities", es: "Comunidades" },
    intro: { fr: "Rejoins le groupe WhatsApp de ton pays d'origine.", en: "Join the WhatsApp group for your home country.", es: "Únete al grupo de WhatsApp de tu país de origen." },
    color: "ocean",
    cards: [
      { title: { fr: "France", en: "France", es: "Francia" }, text: { fr: "Le groupe des Français de Sydney.", en: "The French community in Sydney.", es: "La comunidad francesa de Sídney." }, link: LINK_TODO, label: { fr: "Rejoindre", en: "Join", es: "Unirse" } },
      { title: { fr: "Belgique", en: "Belgium", es: "Bélgica" }, text: { fr: "Le groupe des Belges de Sydney.", en: "The Belgian community in Sydney.", es: "La comunidad belga de Sídney." }, link: LINK_TODO, label: { fr: "Rejoindre", en: "Join", es: "Unirse" } },
      { title: { fr: "Suisse", en: "Switzerland", es: "Suiza" }, text: { fr: "Le groupe des Suisses de Sydney.", en: "The Swiss community in Sydney.", es: "La comunidad suiza de Sídney." }, link: LINK_TODO, label: { fr: "Rejoindre", en: "Join", es: "Unirse" } },
      { title: { fr: "Canada", en: "Canada", es: "Canadá" }, text: { fr: "Le groupe des Canadiens de Sydney.", en: "The Canadian community in Sydney.", es: "La comunidad canadiense de Sídney." }, link: LINK_TODO, label: { fr: "Rejoindre", en: "Join", es: "Unirse" } }
    ]
  },
  evenements: {
    title: { fr: "Événements", en: "Events", es: "Eventos" },
    intro: { fr: "Les rencontres et soirées MOOVA arrivent bientôt.", en: "MOOVA meetups and nights are coming soon.", es: "Los encuentros y fiestas de MOOVA llegan pronto." },
    color: "coral",
    cards: [
      { title: { fr: "Prochainement", en: "Coming soon", es: "Próximamente" }, text: { fr: "Inscris-toi à la newsletter pour être prévenu dès le premier événement.", en: "Join the newsletter to hear about the first event.", es: "Suscríbete al newsletter para enterarte del primer evento." }, link: "newsletter", label: { fr: "S'inscrire", en: "Subscribe", es: "Suscribirme" } }
    ]
  }
};

// Activités d'exemple, utilisées uniquement si Supabase est indisponible ou vide. À supprimer avant publication.
const DEMO_ACTIVITIES = [
  { id: "demo1", title: "Coucher de soleil à Bondi", description: "Balade le long de la plage au coucher du soleil.", period: "jour", area: "Bondi", price: "Gratuit", event_date: null, booking_url: null, promo_code: null, organizer_url: null },
  { id: "demo2", title: "Croisière de nuit sur le port", description: "Vue sur l'Opera House et le Harbour Bridge illuminés.", period: "nuit", area: "Circular Quay", price: "45 $", event_date: "2027-01-15", booking_url: null, promo_code: "MOOVA10", organizer_url: null },
  { id: "demo3", title: "Marché de Carriageworks", description: "Street food, artisanat et musique le week-end.", period: "jour", area: "Eveleigh", price: "Gratuit", event_date: "2027-02-06", booking_url: null, promo_code: null, organizer_url: null },
  { id: "demo4", title: "Soirée rooftop à Surry Hills", description: "Cocktails et vue sur la ville.", period: "nuit", area: "Surry Hills", price: "Payant", event_date: null, booking_url: null, promo_code: "NEWBIE", organizer_url: null }
];
