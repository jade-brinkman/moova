// Contenu des rubriques. Modifie ici, pas besoin de toucher au HTML.
// link : null = bouton « Bientôt disponible ». LINK_TODO = même effet (lien à renseigner).
// Pour les langues sans traduction de carte (zh, ja, it, de), le texte bascule en anglais.
const NAV = [
  { id: "logement", href: "rubrique.html?p=logement", label: { fr: "Logement", en: "Housing", es: "Alojamiento", zh: "住房", ja: "住居", it: "Alloggio", de: "Wohnen" } },
  { id: "travail", href: "rubrique.html?p=travail", label: { fr: "Travail", en: "Work", es: "Trabajo", zh: "工作", ja: "仕事", it: "Lavoro", de: "Arbeit" } },
  { id: "activites", href: "activites.html", label: { fr: "Activités", en: "Activities", es: "Actividades", zh: "活动", ja: "アクティビティ", it: "Attività", de: "Aktivitäten" } },
  { id: "roadtrip", href: "rubrique.html?p=roadtrip", label: { fr: "Road trip", en: "Road trip", es: "Road trip", zh: "自驾游", ja: "ロードトリップ", it: "Road trip", de: "Roadtrip" } },
  { id: "gems", href: "rubrique.html?p=gems", label: { fr: "Hidden gems", en: "Hidden gems", es: "Lugares secretos", zh: "隐藏景点", ja: "隠れた名所", it: "Gemme nascoste", de: "Geheimtipps" } },
  { id: "friperies", href: "rubrique.html?p=friperies", label: { fr: "Friperies", en: "Thrift shops", es: "Segunda mano", zh: "二手店", ja: "古着屋", it: "Second hand", de: "Secondhand" } },
  { id: "transports", href: "rubrique.html?p=transports", label: { fr: "Transports", en: "Transport", es: "Transporte", zh: "交通", ja: "交通", it: "Trasporti", de: "Verkehr" } },
  { id: "voiture", href: "rubrique.html?p=voiture", label: { fr: "Location de voiture", en: "Car hire", es: "Alquiler de coche", zh: "租车", ja: "レンタカー", it: "Noleggio auto", de: "Mietwagen" } },
  { id: "nourriture", href: "rubrique.html?p=nourriture", label: { fr: "Nourriture", en: "Food", es: "Comida", zh: "美食", ja: "食事", it: "Cibo", de: "Essen" } },
  { id: "argent", href: "rubrique.html?p=argent", label: { fr: "Argent", en: "Money", es: "Dinero", zh: "金融", ja: "お金", it: "Denaro", de: "Geld" } },
  { id: "demarches", href: "rubrique.html?p=demarches", label: { fr: "Démarches", en: "Admin", es: "Trámites", zh: "手续", ja: "手続き", it: "Pratiche", de: "Behörden" } },
  { id: "esim", href: "rubrique.html?p=esim", label: { fr: "eSIM", en: "eSIM", es: "eSIM", zh: "eSIM", ja: "eSIM", it: "eSIM", de: "eSIM" } },
  { id: "checklist", href: "checklist.html", label: { fr: "Checklist", en: "Checklist", es: "Checklist", zh: "清单", ja: "チェックリスト", it: "Checklist", de: "Checkliste" } },
  { id: "astuces", href: "rubrique.html?p=astuces", label: { fr: "Astuces", en: "Tips", es: "Consejos", zh: "小贴士", ja: "コツ", it: "Consigli", de: "Tipps" } },
  { id: "communautes", href: "rubrique.html?p=communautes", label: { fr: "Communautés", en: "Communities", es: "Comunidades", zh: "社群", ja: "コミュニティ", it: "Comunità", de: "Gemeinschaften" } },
  { id: "evenements", href: "rubrique.html?p=evenements", label: { fr: "Événements", en: "Events", es: "Eventos", zh: "活动", ja: "イベント", it: "Eventi", de: "Events" } }
];

const PAGES = {
  logement: {
    title: { fr: "Logement", en: "Housing", es: "Alojamiento" },
    intro: { fr: "Où chercher une chambre ou un appart, et comment éviter les arnaques.", en: "Where to look for a room or flat, and how to avoid scams.", es: "Dónde buscar habitación o piso, y cómo evitar estafas." },
    color: "ocean",
    cards: [
      { title: { fr: "Flatmates.com.au", en: "Flatmates.com.au", es: "Flatmates.com.au" }, text: { fr: "Le site de colocation de référence en Australie.", en: "Australia's main flatmate-finding site.", es: "La principal web de compañeros de piso en Australia." }, link: "https://flatmates.com.au", label: { fr: "Visiter le site", en: "Visit the site", es: "Visitar la web" } },
      { title: { fr: "Gumtree", en: "Gumtree", es: "Gumtree" }, text: { fr: "Annonces de logement, de meubles et de colocs. Très utilisé.", en: "Rooms, furniture and flatmate listings. Widely used.", es: "Anuncios de alojamiento, muebles y compañeros. Muy usado." }, link: "https://www.gumtree.com.au", label: { fr: "Voir Gumtree", en: "See Gumtree", es: "Ver Gumtree" } },
      { title: { fr: "Domain et realestate.com.au", en: "Domain and realestate.com.au", es: "Domain y realestate.com.au" }, text: { fr: "Les deux grands sites d'annonces immobilières (location longue durée).", en: "The two big rental listing sites for long-term leases.", es: "Las dos grandes webs de alquiler a largo plazo." }, link: "https://www.domain.com.au", label: { fr: "Voir Domain", en: "See Domain", es: "Ver Domain" } },
      { title: { fr: "Groupes Facebook", en: "Facebook groups", es: "Grupos de Facebook" }, text: { fr: "« Sydney flatmates » et « Share house Sydney ». Très actifs, méfie-toi des annonces trop belles.", en: "\"Sydney flatmates\" and \"Share house Sydney\". Very active, but be wary of deals that look too good.", es: "\"Sydney flatmates\" y \"Share house Sydney\". Muy activos, desconfía de las ofertas demasiado buenas." }, link: null, label: { fr: "Rejoindre", en: "Join", es: "Unirse" } },
      { title: { fr: "Splitwise", en: "Splitwise", es: "Splitwise" }, text: { fr: "Pour partager les courses, le loyer et les factures entre colocs sans se prendre la tête.", en: "Split groceries, rent and bills with flatmates without the headache.", es: "Para dividir compras, alquiler y facturas con los compañeros." }, link: "https://www.splitwise.com", label: { fr: "Voir Splitwise", en: "See Splitwise", es: "Ver Splitwise" } },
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
      { title: { fr: "Uber Eats : parrainage", en: "Uber Eats: referral", es: "Uber Eats: referido" }, text: { fr: "Inscris-toi avec notre lien de parrainage. Bonus et conditions selon le site, non garantis pour tout le monde.", en: "Sign up with our referral link. Bonus and conditions are set by the platform and not guaranteed for everyone.", es: "Regístrate con nuestro enlace de referido. Bono y condiciones según la plataforma, no garantizados para todos." }, link: LINK_TODO, label: { fr: "Je m'inscris", en: "Sign up", es: "Registrarme" }, highlight: true, referral: true }
    ]
  },
  transports: {
    title: { fr: "Transports et vélos", en: "Transport and bikes", es: "Transporte y bicicletas" },
    intro: { fr: "Se déplacer dans Sydney en train, bus, ferry ou à vélo.", en: "Getting around Sydney by train, bus, ferry or bike.", es: "Moverse por Sídney en tren, bus, ferry o bicicleta." },
    color: "ocean",
    cards: [
      { title: { fr: "Opal card", en: "Opal card", es: "Opal card" }, text: { fr: "La carte de transport de Sydney : train, bus, ferry, tram. Plafond quotidien automatique.", en: "Sydney's transport card: train, bus, ferry, light rail. Automatic daily cap.", es: "La tarjeta de transporte de Sídney: tren, bus, ferry, tranvía. Tope diario automático." }, link: "https://www.opal.com.au", label: { fr: "Voir Opal", en: "See Opal", es: "Ver Opal" } },
      { title: { fr: "Transport NSW", en: "Transport NSW", es: "Transport NSW" }, text: { fr: "Horaires, trajets et perturbations en temps réel.", en: "Timetables, journey planner and live disruptions.", es: "Horarios, planificador y avisos en tiempo real." }, link: "https://transportnsw.info", label: { fr: "Planifier un trajet", en: "Plan a trip", es: "Planificar" } },
      { title: { fr: "Bike Sydney", en: "Bike Sydney", es: "Bike Sydney" }, text: { fr: "Vélos en libre-service et en location pour découvrir la ville.", en: "Self-service and rental bikes to explore the city.", es: "Bicicletas de autoservicio y alquiler para explorar la ciudad." }, link: "https://www.bikesydney.com.au", label: { fr: "Voir Bike Sydney", en: "See Bike Sydney", es: "Ver Bike Sydney" } },
      { title: { fr: "Lime", en: "Lime", es: "Lime" }, text: { fr: "Trottinettes et vélos électriques en libre-service.", en: "E-scooters and e-bikes on demand.", es: "Patinetes y bicis eléctricas de autoservicio." }, link: "https://www.li.me", label: { fr: "Voir Lime", en: "See Lime", es: "Ver Lime" } }
    ]
  },
  voiture: {
    title: { fr: "Location de voiture", en: "Car hire", es: "Alquiler de coche" },
    intro: { fr: "Louer une voiture ou un van pour sortir de Sydney, en comparant bien l'assurance.", en: "Hire a car or van to leave Sydney, and compare insurance carefully.", es: "Alquila un coche o furgoneta para salir de Sídney, y compara bien el seguro." },
    color: "coral",
    cards: [
      { title: { fr: "Rentalcars", en: "Rentalcars", es: "Rentalcars" }, text: { fr: "Comparateur de locations. Vérifie la caution et l'excédent d'assurance.", en: "Rental comparison site. Check the deposit and excess insurance.", es: "Comparador de alquileres. Revisa la fianza y el excedente del seguro." }, link: "https://www.rentalcars.com", label: { fr: "Comparer", en: "Compare", es: "Comparar" } },
      { title: { fr: "Jucy", en: "Jucy", es: "Jucy" }, text: { fr: "Campervans et camping-cars, pratique pour un road trip.", en: "Campervans and motorhomes, handy for a road trip.", es: "Campervans y autocaravanas, ideales para un road trip." }, link: "https://www.jucy.com", label: { fr: "Voir Jucy", en: "See Jucy", es: "Ver Jucy" } },
      { title: { fr: "Permis", en: "Licence", es: "Permiso" }, text: { fr: "Un permis français est accepté en général pour des séjours courts. Vérifie les règles et l'anglais si besoin.", en: "A French licence is usually accepted for short stays. Check the rules and carry an English translation if needed.", es: "Un permiso francés suele aceptarse en estancias cortas. Revisa las normas." }, link: null, label: { fr: "Lire le guide", en: "Read the guide", es: "Leer la guía" } }
    ]
  },
  roadtrip: {
    title: { fr: "Road trip", en: "Road trip", es: "Road trip" },
    intro: { fr: "Idées d'itinéraires au départ de Sydney, et les applis pour rouler et dormir.", en: "Route ideas from Sydney, and the apps to drive and sleep on the way.", es: "Ideas de rutas desde Sídney, y las apps para conducir y dormir." },
    color: "ocean",
    cards: [
      { title: { fr: "Blue Mountains (2 h)", en: "Blue Mountains (2 h)", es: "Blue Mountains (2 h)" }, text: { fr: "Boucle d'un jour ou deux : Echo Point, Three Sisters, randonnées. Idéal en premier road trip.", en: "A day or two loop: Echo Point, Three Sisters, hikes. Great for a first road trip.", es: "Ruta de uno o dos días: Echo Point, Three Sisters, senderos. Ideal para empezar." }, link: null, label: { fr: "Itinéraire", en: "Route", es: "Ruta" } },
      { title: { fr: "Côte sud : Jervis Bay (3 h)", en: "South coast: Jervis Bay (3 h)", es: "Costa sur: Jervis Bay (3 h)" }, text: { fr: "Plages de sable blanc, Hyams Beach et Booderee National Park. Baleines en saison.", en: "White sand beaches, Hyams Beach and Booderee National Park. Whales in season.", es: "Playas de arena blanca, Hyams Beach y Booderee. Ballenas en temporada." }, link: null, label: { fr: "Itinéraire", en: "Route", es: "Ruta" } },
      { title: { fr: "Hunter Valley (2 h)", en: "Hunter Valley (2 h)", es: "Hunter Valley (2 h)" }, text: { fr: "Vignobles et dégustations, à planifier avec un chauffeur ou en bus.", en: "Wineries and tastings, best with a driver or tour bus.", es: "Bodegas y catas, mejor con chófer o bus turístico." }, link: null, label: { fr: "Itinéraire", en: "Route", es: "Ruta" } },
      { title: { fr: "Côte nord : Byron Bay (9 h)", en: "North coast: Byron Bay (9 h)", es: "Costa norte: Byron Bay (9 h)" }, text: { fr: "Surf, plages et ambiance détendue. Une semaine sur la route en passant par Port Macquarie et Coffs Harbour.", en: "Surf, beaches and a laid-back vibe. A week on the road via Port Macquarie and Coffs Harbour.", es: "Surf, playas y ambiente relajado. Una semana por Port Macquarie y Coffs Harbour." }, link: null, label: { fr: "Itinéraire", en: "Route", es: "Ruta" } },
      { title: { fr: "Snowy Mountains", en: "Snowy Mountains", es: "Snowy Mountains" }, text: { fr: "Montagnes et ski en hiver (juin à septembre), lacs et randonnées en été.", en: "Mountains and skiing in winter (June to September), lakes and hikes in summer.", es: "Montañas y esquí en invierno, lagos y senderos en verano." }, link: null, label: { fr: "Itinéraire", en: "Route", es: "Ruta" } },
      { title: { fr: "Park4Night", en: "Park4Night", es: "Park4Night" }, text: { fr: "Spots de nuit gratuits et aires de camping-car, avis de voyageurs.", en: "Free overnight spots and campervan areas, with traveller reviews.", es: "Lugares gratuitos para pasar la noche y áreas para autocaravanas." }, link: "https://park4night.com", label: { fr: "Voir Park4Night", en: "See Park4Night", es: "Ver Park4Night" } },
      { title: { fr: "Campermate", en: "Campermate", es: "Campermate" }, text: { fr: "Campings, aires et points d'eau et de vidange partout en Australie.", en: "Campsites, rest areas, water and dump points across Australia.", es: "Campings, áreas de descanso y puntos de agua en toda Australia." }, link: "https://www.campermate.com", label: { fr: "Voir Campermate", en: "See Campermate", es: "Ver Campermate" } },
      { title: { fr: "PetrolSpy", en: "PetrolSpy", es: "PetrolSpy" }, text: { fr: "Comparez les prix de l'essence station par station, très utile sur la route.", en: "Compare fuel prices station by station, very useful on the road.", es: "Compara precios de gasolina por estación, muy útil en carretera." }, link: "https://petrolspy.com.au", label: { fr: "Voir PetrolSpy", en: "See PetrolSpy", es: "Ver PetrolSpy" } }
    ]
  },
  gems: {
    title: { fr: "Hidden gems de Sydney", en: "Sydney hidden gems", es: "Lugares secretos de Sídney" },
    intro: { fr: "Les endroits moins connus, loin des cartes postales.", en: "Lesser-known spots, away from the postcard views.", es: "Lugares menos conocidos, lejos de las postales." },
    color: "coral",
    cards: [
      { title: { fr: "Gordons Bay", en: "Gordons Bay", es: "Gordons Bay" }, text: { fr: "Petite crique près de Coogee, parfaite pour snorkeler sur le sentier côtier.", en: "Small cove near Coogee, perfect for snorkelling on the coastal walk.", es: "Pequeña cala cerca de Coogee, ideal para hacer snorkel." }, link: null, label: { fr: "Bientôt", en: "Soon", es: "Pronto" } },
      { title: { fr: "Wendy's Secret Garden", en: "Wendy's Secret Garden", es: "Wendy's Secret Garden" }, text: { fr: "Jardin caché au-dessus de Milsons Point, avec vue sur le port.", en: "Hidden garden above Milsons Point, with harbour views.", es: "Jardín escondido sobre Milsons Point, con vistas al puerto." }, link: null, label: { fr: "Bientôt", en: "Soon", es: "Pronto" } },
      { title: { fr: "Manly Scenic Walkway", en: "Manly Scenic Walkway", es: "Manly Scenic Walkway" }, text: { fr: "Sentier de 10 km entre Manly et Spit Bridge, avec vues sur l'océan et les baies.", en: "A 10 km walk between Manly and Spit Bridge, with ocean and bay views.", es: "Sendero de 10 km entre Manly y Spit Bridge, con vistas al océano." }, link: null, label: { fr: "Bientôt", en: "Soon", es: "Pronto" } },
      { title: { fr: "Cockatoo Island", en: "Cockatoo Island", es: "Cockatoo Island" }, text: { fr: "Ancienne prison et chantier naval sur le port, accessible en ferry.", en: "Former prison and shipyard in the harbour, reached by ferry.", es: "Antigua prisión y astillero en el puerto, se llega en ferry." }, link: null, label: { fr: "Bientôt", en: "Soon", es: "Pronto" } },
      { title: { fr: "Glenrock Lagoon", en: "Glenrock Lagoon", es: "Glenrock Lagoon" }, text: { fr: "Piscine naturelle entre les rochers à Newcastle, à 2 h de Sydney.", en: "Natural rock pool in Newcastle, 2 hours from Sydney.", es: "Piscina natural entre rocas en Newcastle, a 2 h de Sídney." }, link: null, label: { fr: "Bientôt", en: "Soon", es: "Pronto" } }
    ]
  },
  friperies: {
    title: { fr: "Friperies et bons plans", en: "Thrift shops and deals", es: "Tiendas de segunda mano y ofertas" },
    intro: { fr: "Où acheter pas cher : friperies, op shops et marchés.", en: "Where to buy cheap: thrift shops, op shops and markets.", es: "Dónde comprar barato: tiendas de segunda mano y mercadillos." },
    color: "ocean",
    cards: [
      { title: { fr: "Vinnies", en: "Vinnies", es: "Vinnies" }, text: { fr: "Op shops de St Vincent de Paul dans tout Sydney. Pièces à petits prix.", en: "St Vincent de Paul op shops across Sydney. Bargains on clothes and homeware.", es: "Tiendas benéficas de St Vincent de Paul por todo Sídney." }, link: "https://www.vinnies.org.au", label: { fr: "Trouver un magasin", en: "Find a store", es: "Buscar tienda" } },
      { title: { fr: "Savers", en: "Savers", es: "Savers" }, text: { fr: "Friperie à prix fixes, grand choix de vêtements et de maison.", en: "Fixed-price thrift chain with a big range of clothes and homeware.", es: "Cadena de segunda mano a precio fijo." }, link: "https://www.savers.com.au", label: { fr: "Voir Savers", en: "See Savers", es: "Ver Savers" } },
      { title: { fr: "Salvos Stores", en: "Salvos Stores", es: "Salvos Stores" }, text: { fr: "Friperies de l'Armée du Salut, jours de promo réguliers.", en: "Salvation Army thrift stores with regular sale days.", es: "Tiendas de segunda mano del Ejército de Salvación." }, link: "https://www.salvosstores.com.au", label: { fr: "Voir Salvos", en: "See Salvos", es: "Ver Salvos" } },
      { title: { fr: "Newtown et Surry Hills", en: "Newtown and Surry Hills", es: "Newtown y Surry Hills" }, text: { fr: "Quartiers à friperies indépendantes et vintage, où flâner.", en: "Neighbourhoods with independent vintage shops, perfect for browsing.", es: "Barrios con tiendas vintage independientes." }, link: null, label: { fr: "Bientôt", en: "Soon", es: "Pronto" } }
    ]
  },
  esim: {
    title: { fr: "eSIM et téléphone", en: "eSIM and phone", es: "eSIM y teléfono" },
    intro: { fr: "Avoir du réseau dès l'atterrissage : eSIM ou SIM australienne.", en: "Get a signal from landing: eSIM or Australian SIM.", es: "Tener cobertura desde el aterrizaje: eSIM o SIM australiana." },
    color: "coral",
    cards: [
      { title: { fr: "Airalo", en: "Airalo", es: "Airalo" }, text: { fr: "eSIM à installer avant le départ, pratique pour les premiers jours.", en: "eSIM you can install before flying, handy for the first days.", es: "eSIM para instalar antes de volar, práctica para los primeros días." }, link: "https://www.airalo.com", label: { fr: "Voir Airalo", en: "See Airalo", es: "Ver Airalo" } },
      { title: { fr: "Aldi Mobile", en: "Aldi Mobile", es: "Aldi Mobile" }, text: { fr: "Forfait prépayé pas cher, réseau Telstra. Idéal à long terme.", en: "Cheap prepaid plan on the Telstra network. Good for the long term.", es: "Prepago barato en la red Telstra. Bueno a largo plazo." }, link: "https://www.aldimobile.com.au", label: { fr: "Voir Aldi Mobile", en: "See Aldi Mobile", es: "Ver Aldi Mobile" } },
      { title: { fr: "Telstra", en: "Telstra", es: "Telstra" }, text: { fr: "Meilleure couverture dans les zones rurales et sur la route.", en: "Best coverage in rural areas and on the road.", es: "Mejor cobertura en zonas rurales y en carretera." }, link: "https://www.telstra.com.au", label: { fr: "Voir Telstra", en: "See Telstra", es: "Ver Telstra" } }
    ]
  },
  nourriture: {
    title: { fr: "Nourriture", en: "Food", es: "Comida" },
    intro: { fr: "Bons plans pour manger pas cher et découvrir la scène food de Sydney.", en: "Good deals to eat well on a budget and discover Sydney's food scene.", es: "Buenas ofertas para comer barato y descubrir la escena gastronómica de Sídney." },
    color: "coral",
    cards: [
      { title: { fr: "Too Good To Go", en: "Too Good To Go", es: "Too Good To Go" }, text: { fr: "Panier anti-gaspi à prix réduit chez les boulangeries, restaurants et supermarchés.", en: "Discounted surplus food bags from bakeries, restaurants and supermarkets.", es: "Cestas de comida sobrante a precio reducido de panaderías, restaurantes y supermercados." }, link: "https://www.toogoodtogo.com", label: { fr: "Télécharger l'appli", en: "Download the app", es: "Descargar la app" }, referral: true },
      { title: { fr: "EatClub", en: "EatClub", es: "EatClub" }, text: { fr: "Réductions chaque jour dans les restaurants et bars de Sydney.", en: "Daily discounts at restaurants and bars across Sydney.", es: "Descuentos diarios en restaurantes y bares de Sídney." }, link: LINK_TODO, label: { fr: "Télécharger l'appli", en: "Download the app", es: "Descargar la app" }, referral: true },
      { title: { fr: "Firstable", en: "Firstable", es: "Firstable" }, text: { fr: "Offres sur les restaurants et les achats du quotidien.", en: "Offers on restaurants and everyday shopping.", es: "Ofertas en restaurantes y compras diarias." }, link: LINK_TODO, label: { fr: "Télécharger l'appli", en: "Download the app", es: "Descargar la app" }, referral: true },
      { title: { fr: "Supermarchés", en: "Supermarkets", es: "Supermercados" }, text: { fr: "Aldi, Coles et Woolworths : compare les prix, les promos du mercredi et du jeudi.", en: "Aldi, Coles and Woolworths: compare prices and mid-week specials.", es: "Aldi, Coles y Woolworths: compara precios y ofertas entre semana." }, link: "https://www.aldi.com.au", label: { fr: "Voir Aldi", en: "See Aldi", es: "Ver Aldi" } }
    ]
  },
  argent: {
    title: { fr: "Argent", en: "Money", es: "Dinero" },
    intro: { fr: "Transférer ton argent et ouvrir un compte australien sans frais inutiles.", en: "Move your money and open an Australian account without unnecessary fees.", es: "Transfiere tu dinero y abre una cuenta australiana sin comisiones innecesarias." },
    color: "ocean",
    cards: [
      { title: { fr: "Wise", en: "Wise", es: "Wise" }, text: { fr: "Transferts entre la France et l'Australie avec des frais très bas.", en: "Transfer money between France and Australia with low fees.", es: "Transferencias entre Francia y Australia con comisiones bajas." }, link: LINK_TODO, label: { fr: "Ouvrir un compte Wise", en: "Open a Wise account", es: "Abrir cuenta Wise" }, highlight: true, referral: true },
      { title: { fr: "Revolut", en: "Revolut", es: "Revolut" }, text: { fr: "Compte multi-devises, carte et change à bon taux. Pratique pour gérer euros et dollars.", en: "Multi-currency account, card and good exchange rates. Handy for euros and dollars.", es: "Cuenta multidivisa, tarjeta y buen tipo de cambio." }, link: LINK_TODO, label: { fr: "Ouvrir Revolut", en: "Open Revolut", es: "Abrir Revolut" }, referral: true },
      { title: { fr: "CommBank", en: "CommBank", es: "CommBank" }, text: { fr: "Commonwealth Bank, la plus grande banque australienne, très présente dans les démarches.", en: "Commonwealth Bank, Australia's largest bank, widely used for daily life.", es: "Commonwealth Bank, el mayor banco de Australia." }, link: "https://www.commbank.com.au", label: { fr: "Voir CommBank", en: "See CommBank", es: "Ver CommBank" } },
      { title: { fr: "Westpac, ANZ, NAB", en: "Westpac, ANZ, NAB", es: "Westpac, ANZ, NAB" }, text: { fr: "Les autres grandes banques. Compare les frais de compte et les offres de bienvenue.", en: "The other major banks. Compare account fees and welcome offers.", es: "Los otros grandes bancos. Compara comisiones y ofertas de bienvenida." }, link: "https://www.westpac.com.au", label: { fr: "Voir Westpac", en: "See Westpac", es: "Ver Westpac" } },
      { title: { fr: "Up Bank", en: "Up Bank", es: "Up Bank" }, text: { fr: "Banque 100 % en ligne australienne, sans frais de compte.", en: "Fully online Australian bank, with no account fees.", es: "Banco australiano 100 % en línea, sin comisiones de cuenta." }, link: "https://www.up.com.au", label: { fr: "Voir Up", en: "See Up", es: "Ver Up" } },
      { title: { fr: "Conseils bancaires", en: "Banking tips", es: "Consejos bancarios" }, text: { fr: "Ouvre un compte australien dès que possible, et garde ton compte français pour les virements depuis la France.", en: "Open an Australian account as soon as you can, and keep your French account for transfers from France.", es: "Abre una cuenta australiana lo antes posible y conserva la francesa para transferencias desde Francia." }, link: null, label: { fr: "Lire le guide", en: "Read the guide", es: "Leer la guía" } }
    ]
  },
  demarches: {
    title: { fr: "Démarches", en: "Admin", es: "Trámites" },
    intro: { fr: "Les papiers à faire dès ton arrivée pour travailler et vivre tranquillement.", en: "The paperwork to do on arrival so you can work and settle in.", es: "Los trámites que debes hacer al llegar para trabajar y instalarte." },
    color: "coral",
    cards: [
      { title: { fr: "Visa", en: "Visa", es: "Visado" }, text: { fr: "Working Holiday (subclass 417 ou 462), visiteur, étudiant : chaque visa a ses conditions de travail et de durée. Vérifie le tien sur le site officiel.", en: "Working Holiday (subclass 417 or 462), visitor, student: each visa has its own work rights and duration. Check yours on the official site.", es: "Working Holiday (417 o 462), visitante, estudiante: cada visado tiene sus condiciones. Verifica el tuyo en la web oficial." }, link: "https://immi.homeaffairs.gov.au", label: { fr: "Voir le site officiel", en: "See the official site", es: "Ver la web oficial" } },
      { title: { fr: "TFN", en: "TFN", es: "TFN" }, text: { fr: "Ton numéro fiscal (Tax File Number), indispensable pour travailler.", en: "Your Tax File Number, needed to work.", es: "Tu número de contribuyente (Tax File Number), necesario para trabajar." }, link: "https://www.ato.gov.au", label: { fr: "Voir l'ATO", en: "See the ATO", es: "Ver la ATO" } },
      { title: { fr: "ABN", en: "ABN", es: "ABN" }, text: { fr: "Numéro d'entreprise (Australian Business Number). Utile pour être freelance ou facturer en tant qu'indépendant.", en: "Australian Business Number. Needed to work as a contractor or freelancer.", es: "Número de empresa australiano. Necesario para trabajar como autónomo." }, link: "https://www.abr.gov.au", label: { fr: "Demander un ABN", en: "Apply for an ABN", es: "Solicitar ABN" } },
      { title: { fr: "White Card", en: "White Card", es: "White Card" }, text: { fr: "Certification de sécurité obligatoire pour travailler sur un chantier à Sydney (NSW).", en: "Safety certificate required to work on a construction site in NSW.", es: "Certificado de seguridad obligatorio para trabajar en obras en NSW." }, link: "https://www.safework.nsw.gov.au", label: { fr: "Voir SafeWork NSW", en: "See SafeWork NSW", es: "Ver SafeWork NSW" } },
      { title: { fr: "RSA", en: "RSA", es: "RSA" }, text: { fr: "Responsible Service of Alcohol : obligatoire pour servir de l'alcool dans les bars et restaurants (NSW).", en: "Responsible Service of Alcohol: required to serve alcohol in bars and restaurants (NSW).", es: "Servicio Responsable de Alcohol: obligatorio para servir alcohol en bares (NSW)." }, link: "https://www.liquorandgaming.nsw.gov.au", label: { fr: "Voir Liquor & Gaming NSW", en: "See Liquor & Gaming NSW", es: "Ver Liquor & Gaming NSW" } },
      { title: { fr: "Medicare et myGov", en: "Medicare and myGov", es: "Medicare y myGov" }, text: { fr: "Le système de santé public, selon ton statut. Crée ton compte myGov pour le lier.", en: "Public health system, depending on your status. Create your myGov account to link it.", es: "Sistema público de salud, según tu situación. Crea tu cuenta myGov." }, link: "https://www.servicesaustralia.gov.au", label: { fr: "Voir Services Australia", en: "See Services Australia", es: "Ver Services Australia" } },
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
      { title: { fr: "Canada", en: "Canada", es: "Canadá" }, text: { fr: "Le groupe des Canadiens de Sydney.", en: "The Canadian community in Sydney.", es: "La comunidad canadiense de Sídney." }, link: LINK_TODO, label: { fr: "Rejoindre", en: "Join", es: "Unirse" } },
      { title: { fr: "Italie", en: "Italy", es: "Italia" }, text: { fr: "Le groupe des Italiens de Sydney.", en: "The Italian community in Sydney.", es: "La comunidad italiana de Sídney." }, link: LINK_TODO, label: { fr: "Rejoindre", en: "Join", es: "Unirse" } },
      { title: { fr: "Allemagne", en: "Germany", es: "Alemania" }, text: { fr: "Le groupe des Allemands de Sydney.", en: "The German community in Sydney.", es: "La comunidad alemana de Sídney." }, link: LINK_TODO, label: { fr: "Rejoindre", en: "Join", es: "Unirse" } },
      { title: { fr: "Espagne", en: "Spain", es: "España" }, text: { fr: "Le groupe des Espagnols de Sydney.", en: "The Spanish community in Sydney.", es: "La comunidad española de Sídney." }, link: LINK_TODO, label: { fr: "Rejoindre", en: "Join", es: "Unirse" } },
      { title: { fr: "Chine", en: "China", es: "China" }, text: { fr: "Le groupe des Chinois (mandarin) de Sydney.", en: "The Mandarin-speaking community in Sydney.", es: "La comunidad de habla mandarín en Sídney." }, link: LINK_TODO, label: { fr: "Rejoindre", en: "Join", es: "Unirse" } },
      { title: { fr: "Japon", en: "Japan", es: "Japón" }, text: { fr: "Le groupe des Japonais de Sydney.", en: "The Japanese community in Sydney.", es: "La comunidad japonesa de Sídney." }, link: LINK_TODO, label: { fr: "Rejoindre", en: "Join", es: "Unirse" } }
    ]
  },
  astuces: {
    title: { fr: "Astuces nouveaux arrivants", en: "Newcomer tips", es: "Consejos para recién llegados" },
    intro: { fr: "Les petites choses qui font gagner du temps et de l'argent dès la première semaine.", en: "Small things that save time and money from the first week.", es: "Pequeñas cosas que ahorran tiempo y dinero desde la primera semana." },
    color: "ocean",
    cards: [
      { title: { fr: "Compte bancaire tout de suite", en: "Open a bank account early", es: "Abre cuenta pronto" }, text: { fr: "Sans compte australien, beaucoup de démarches et de locations sont bloquées.", en: "Without an Australian account, many admin tasks and rentals get blocked.", es: "Sin cuenta australiana, muchos trámites y alquileres se bloquean." }, link: null, label: { fr: "Bientôt", en: "Soon", es: "Pronto" } },
      { title: { fr: "Opal et plafond", en: "Opal and the daily cap", es: "Opal y el tope diario" }, text: { fr: "Tape toujours ta carte, même pour un trajet court. Le tarif journalier est plafonné automatiquement.", en: "Always tap your card, even for short trips. The daily fare is capped automatically.", es: "Pasa siempre tu tarjeta. La tarifa diaria tiene tope automático." }, link: null, label: { fr: "Bientôt", en: "Soon", es: "Pronto" } },
      { title: { fr: "Garde tes preuves", en: "Keep your records", es: "Guarda tus comprobantes" }, text: { fr: "Garde les contrats, fiches de paie, reçus de bond et états des lieux. Ils servent en cas de litige.", en: "Keep contracts, payslips, bond receipts and inspection reports. They help if there's a dispute.", es: "Guarda contratos, nóminas, recibos de fianza e informes de inspección." }, link: null, label: { fr: "Bientôt", en: "Soon", es: "Pronto" } },
      { title: { fr: "Fais l'état des lieux photo", en: "Photograph the property", es: "Fotografía el piso" }, text: { fr: "Photos et vidéos à l'entrée, datées. Tu récupéreras plus facilement ton bond.", en: "Dated photos and videos on move-in. You'll get your bond back more easily.", es: "Fotos y vídeos con fecha al entrar. Recuperarás la fianza más fácilmente." }, link: null, label: { fr: "Bientôt", en: "Soon", es: "Pronto" } },
      { title: { fr: "Vérifie ton visa", en: "Check your visa conditions", es: "Revisa tu visado" }, text: { fr: "Avant d'accepter un job, vérifie les heures et les secteurs autorisés pour ton visa.", en: "Before accepting a job, check the hours and sectors allowed by your visa.", es: "Antes de aceptar un trabajo, revisa las horas y sectores permitidos." }, link: null, label: { fr: "Bientôt", en: "Soon", es: "Pronto" } },
      { title: { fr: "Eau et soleil", en: "Water and sun", es: "Agua y sol" }, text: { fr: "Le soleil australien brûle vite : crème solaire indice 50+, chapeau et bouteille d'eau.", en: "The Australian sun burns fast: SPF 50+, a hat and a water bottle.", es: "El sol australiano quema rápido: protector SPF 50+, sombrero y botella de agua." }, link: null, label: { fr: "Bientôt", en: "Soon", es: "Pronto" } },
      { title: { fr: "Sois prudent à la baignade", en: "Swim between the flags", es: "Baña solo entre banderas" }, text: { fr: "Baigne-toi uniquement entre les drapeaux de surveillance. Les courants de baïnes sont dangereux.", en: "Only swim between the lifeguard flags. Rips are dangerous.", es: "Nada solo entre las banderas. Las corrientes de resaca son peligrosas." }, link: null, label: { fr: "Bientôt", en: "Soon", es: "Pronto" } }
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

// Cartes affichées sur la page Activités (réservations)
const ACT_LINKS = [
  { title: { fr: "GetYourGuide", en: "GetYourGuide", es: "GetYourGuide" }, text: { fr: "Visites guidées, excursions et billets pour les attractions de Sydney.", en: "Guided tours, day trips and tickets for Sydney attractions.", es: "Tours guiados, excursiones y entradas en Sídney." }, link: "https://www.getyourguide.com", label: { fr: "Réserver", en: "Book", es: "Reservar" }, referral: true },
  { title: { fr: "Book Me", en: "Book Me", es: "Book Me" }, text: { fr: "Activités et expériences locales : croisières, sports, spectacles.", en: "Local activities and experiences: cruises, sports, shows.", es: "Actividades y experiencias locales: cruceros, deportes, espectáculos." }, link: "https://www.bookme.com.au", label: { fr: "Réserver", en: "Book", es: "Reservar" }, referral: true }
];

// Activités d'exemple, utilisées uniquement si Supabase est indisponible ou vide. À supprimer avant publication.
const DEMO_ACTIVITIES = [
  { id: "demo1", title: "Coucher de soleil à Bondi", description: "Balade le long de la plage au coucher du soleil.", period: "jour", area: "Bondi", price: "Gratuit", event_date: null, booking_url: null, promo_code: null, organizer_url: null },
  { id: "demo2", title: "Croisière de nuit sur le port", description: "Vue sur l'Opera House et le Harbour Bridge illuminés.", period: "nuit", area: "Circular Quay", price: "45 $", event_date: "2027-01-15", booking_url: null, promo_code: "MOOVA10", organizer_url: null },
  { id: "demo3", title: "Marché de Carriageworks", description: "Street food, artisanat et musique le week-end.", period: "jour", area: "Eveleigh", price: "Gratuit", event_date: "2027-02-06", booking_url: null, promo_code: null, organizer_url: null },
  { id: "demo4", title: "Soirée rooftop à Surry Hills", description: "Cocktails et vue sur la ville.", period: "nuit", area: "Surry Hills", price: "Payant", event_date: null, booking_url: null, promo_code: "NEWBIE", organizer_url: null }
];

// Checklist du nouvel arrivant (utilisée par checklist.html)
const CHECKLIST = [
  { id: "visa", label: { fr: "Visa vérifié et conditions notées", en: "Visa checked and conditions noted", es: "Visado revisado y condiciones anotadas" }, link: "https://immi.homeaffairs.gov.au" },
  { id: "tfn", label: { fr: "TFN obtenu", en: "TFN obtained", es: "TFN obtenido" }, link: "https://www.ato.gov.au" },
  { id: "bank", label: { fr: "Compte bancaire australien ouvert", en: "Australian bank account opened", es: "Cuenta australiana abierta" }, link: "https://www.commbank.com.au" },
  { id: "transfer", label: { fr: "Revolut ou Wise pour les transferts", en: "Revolut or Wise for transfers", es: "Revolut o Wise para transferencias" }, link: "https://www.revolut.com" },
  { id: "esim", label: { fr: "SIM ou eSIM australienne active", en: "Australian SIM or eSIM active", es: "SIM o eSIM australiana activa" }, link: "https://www.aldimobile.com.au" },
  { id: "opal", label: { fr: "Carte Opal", en: "Opal card", es: "Tarjeta Opal" }, link: "https://www.opal.com.au" },
  { id: "mygov", label: { fr: "Compte myGov et Medicare", en: "myGov account and Medicare", es: "Cuenta myGov y Medicare" }, link: "https://www.servicesaustralia.gov.au" },
  { id: "super", label: { fr: "Superannuation (retraite) vérifiée", en: "Superannuation (pension) checked", es: "Superannuation verificada" }, link: "https://www.ato.gov.au" },
  { id: "health", label: { fr: "Assurance santé en place", en: "Health insurance in place", es: "Seguro de salud contratado" }, link: null },
  { id: "housing", label: { fr: "Logement trouvé et bond payé", en: "Housing found and bond paid", es: "Alojamiento encontrado y fianza pagada" }, link: "https://flatmates.com.au" },
  { id: "abn", label: { fr: "ABN (si freelance)", en: "ABN (if freelance)", es: "ABN (si eres autónomo)" }, link: "https://www.abr.gov.au" },
  { id: "rsa", label: { fr: "RSA (si tu sers de l'alcool)", en: "RSA (if serving alcohol)", es: "RSA (si sirves alcohol)" }, link: "https://www.liquorandgaming.nsw.gov.au" },
  { id: "whitecard", label: { fr: "White Card (si chantier)", en: "White Card (if construction)", es: "White Card (si obra)" }, link: "https://www.safework.nsw.gov.au" },
  { id: "wwcc", label: { fr: "Working with Children Check (si garde d'enfants)", en: "Working with Children Check (if childcare)", es: "Working with Children Check (si cuidas niños)" }, link: null },
  { id: "community", label: { fr: "Rejoint une communauté WhatsApp", en: "Joined a WhatsApp community", es: "Unido a una comunidad de WhatsApp" }, link: null }
];
