import { norm, toKey } from "../game/matcher";

export type Tier = { name: string; pts: number; color: string; icon: string; blurb: string };

export const TIERS: Tier[] = [
  { name: "Plankton", pts: 10, color: "#4FB38F", icon: "🫧", blurb: "The obvious first answer everyone reaches for." },
  { name: "Too Clever", pts: 15, color: "#E0A030", icon: "🤓", blurb: "The famous 'obscure' pick. Feels clever, but everyone else thinks of it too. It's a trap." },
  { name: "Schooler", pts: 30, color: "#3A98D4", icon: "🐟", blurb: "A solid middle pick that swims with a decent crowd." },
  { name: "Rare", pts: 60, color: "#3A5ECB", icon: "🐙", blurb: "Uncommon but recognizable." },
  { name: "Deep Cut", pts: 85, color: "#7048BC", icon: "🦑", blurb: "Genuinely obscure. Most divers never get here." },
  { name: "One in a thouSAND", pts: 100, color: "#D7402B", icon: "🦞", blurb: "The single hand-picked gem for each prompt, with a fun fact." },
];

// [category, prompt, [plankton, tooClever, schooler, rare, deepCut], gem, fact]
// Entries split on ";" and aliases on "/". First name is the display name.
export type RawPrompt = [string, string, string[], string, string];

export const RAW: RawPrompt[] = [
  ["Geography", "Name a country in Africa", [
    "Egypt; Nigeria; South Africa; Kenya",
    "Madagascar; Morocco",
    "Ethiopia; Ghana; Algeria; Libya; Tunisia; Somalia; Sudan; Zimbabwe; Uganda; Tanzania; Rwanda; Senegal; Cameroon; Congo/Republic of the Congo/Congo-Brazzaville; Democratic Republic of the Congo/DRC/DR Congo/Congo-Kinshasa/Zaire; Angola; Mali",
    "Namibia; Botswana; Zambia; Mozambique; Ivory Coast/Cote d'Ivoire; Malawi; Niger; Chad; Liberia; Sierra Leone; Gabon; Burkina Faso; South Sudan; Guinea; Mauritius; Lesotho; Benin; Togo",
    "Eswatini/Swaziland; Djibouti; Eritrea; Burundi; Mauritania; Gambia; Guinea-Bissau; Equatorial Guinea; Central African Republic/CAR; Seychelles; Comoros; Cape Verde/Cabo Verde",
  ], "Sao Tome and Principe/Sao Tome/Sao Tome & Principe", "Africa's second-smallest country by area (only Seychelles is smaller). The equator runs right across Rolas islet, just off the southern tip of Sao Tome island."],

  ["Geography", "Name a U.S. state capital", [
    "Sacramento; Austin; Boston; Atlanta",
    "Albany; Harrisburg",
    "Denver; Phoenix; Nashville; Honolulu; Tallahassee; Springfield; Columbus; Indianapolis; Salt Lake City; Richmond; Raleigh; Annapolis; Trenton; Hartford; Providence; Oklahoma City; Lansing; Madison; Baton Rouge; Olympia; Carson City",
    "Santa Fe; Juneau; Boise; Des Moines; Little Rock; Saint Paul/St Paul/St. Paul; Columbia; Jackson; Montgomery; Frankfort; Lincoln; Topeka; Cheyenne; Helena; Charleston; Concord; Dover; Salem; Bismarck; Pierre",
    "Augusta; Jefferson City",
  ], "Montpelier", "Montpelier, Vermont is the least populous state capital in the U.S. (about 8,000 people) and the only one without a McDonald's."],

  ["Geography", "Name a country with a J, Q, X, or Z in its name", [
    "Mexico; Brazil; Japan; New Zealand",
    "Qatar; Iraq",
    "Switzerland; Venezuela; Luxembourg; Jamaica; Jordan; Tanzania; Zimbabwe; Zambia; Czechia/Czech Republic",
    "Kazakhstan; Uzbekistan; Belize; Fiji; Azerbaijan",
    "Kyrgyzstan; Tajikistan; Djibouti; Bosnia and Herzegovina/Bosnia/Bosnia & Herzegovina; Equatorial Guinea",
  ], "Mozambique", "Mozambique scores both a Z and a Q, and it is the only country whose national flag features a modern rifle (an AK-47 with a bayonet)."],

  ["Geography", "Name a river", [
    "Nile; Amazon; Mississippi; Thames",
    "Yangtze/Yangtze River/Chang Jiang",
    "Missouri; Colorado; Hudson; Ohio; Rhine; Seine; Ganges; Mekong; Volga; Tigris; Euphrates; Congo; Potomac; Columbia; Delaware; Tiber; Danube; Rio Grande",
    "Yellow River/Huang He; Niger; Zambezi; Indus; Jordan; Loire; Elbe; Shannon; Snake; Yukon; St. Lawrence/Saint Lawrence/St Lawrence; Orinoco; Murray; Brahmaputra; Tennessee; Arkansas; Susquehanna",
    "Ob; Lena; Yenisei; Amur; Irrawaddy; Limpopo; Parana; Darling; Dnieper; Oder; Rubicon; Schuylkill; Mackenzie; Euphrates River",
  ], "Okavango", "The Okavango never reaches the sea. It drains into the Kalahari Desert and fans out into the Okavango Delta, one of the largest inland deltas on Earth."],

  ["Science", "Name a chemical element ending in -ium", [
    "Sodium; Calcium; Helium; Potassium",
    "Plutonium; Uranium",
    "Magnesium; Lithium; Titanium; Chromium; Radium; Selenium; Barium; Cadmium; Aluminium; Strontium; Iridium; Palladium; Beryllium",
    "Germanium; Gallium; Indium; Osmium; Rhodium; Cesium/Caesium; Rubidium; Scandium; Vanadium; Zirconium; Thorium; Polonium; Americium; Einsteinium; Californium; Francium; Tellurium; Neodymium",
    "Niobium; Ruthenium; Hafnium; Yttrium; Thallium; Holmium; Erbium; Terbium; Gadolinium; Promethium; Neptunium; Curium; Berkelium; Fermium; Mendelevium; Nobelium; Lawrencium; Rutherfordium; Dubnium; Seaborgium; Bohrium; Hassium; Meitnerium; Darmstadtium; Roentgenium; Copernicium; Flerovium; Livermorium; Moscovium; Nihonium; Protactinium; Actinium; Europium; Dysprosium; Lutetium; Praseodymium; Samarium; Thulium; Technetium; Rhenium",
  ], "Ytterbium", "Ytterbium is named after Ytterby, a tiny Swedish village whose quarry gave its name to four elements: yttrium, ytterbium, terbium and erbium."],

  ["Science", "Name a planet, moon, or dwarf planet in our solar system", [
    "Mars; Jupiter; Saturn; Moon/The Moon/Luna",
    "Pluto",
    "Earth; Venus; Mercury; Neptune; Uranus; Titan; Europa",
    "Io; Ganymede; Callisto; Phobos; Deimos; Enceladus; Triton; Ceres; Charon; Eris",
    "Makemake; Haumea; Titania; Oberon; Ariel; Umbriel; Mimas; Iapetus; Rhea; Dione; Tethys; Hyperion; Phoebe; Nereid; Proteus; Amalthea; Gonggong; Pandora; Janus",
  ], "Miranda", "Uranus's moon Miranda has Verona Rupes, a cliff roughly 20 km tall, often called the tallest known cliff in the solar system."],

  ["Science", "Name a bone in the human body", [
    "Femur; Skull/Cranium; Rib/Ribs",
    "Stapes/Stirrup",
    "Tibia/Shin bone/Shinbone; Fibula; Humerus; Radius; Ulna; Pelvis/Hip bone/Hip; Clavicle/Collarbone; Scapula/Shoulder blade; Sternum/Breastbone; Patella/Kneecap; Mandible/Jaw/Jawbone; Vertebra/Vertebrae/Spine/Backbone; Coccyx/Tailbone",
    "Sacrum; Phalanges/Phalanx; Metacarpal/Metacarpals; Metatarsal/Metatarsals; Incus/Anvil; Malleus/Hammer; Calcaneus/Heel bone; Talus/Ankle bone; Maxilla; Carpal/Carpals; Tarsal/Tarsals; Ilium; Ischium; Pubis",
    "Scaphoid; Lunate; Triquetrum; Pisiform; Trapezium; Trapezoid; Capitate; Hamate; Cuboid; Navicular; Cuneiform; Sphenoid; Ethmoid; Vomer; Zygomatic/Cheekbone; Lacrimal; Occipital; Parietal; Temporal bone; Frontal bone; Nasal bone; Palatine; Atlas; Axis",
  ], "Hyoid", "The hyoid is the only bone in the human body that doesn't touch any other bone. It floats in your neck, held in place by muscles and ligaments."],

  ["Nature", "Name a type of tree", [
    "Oak; Pine; Maple; Palm",
    "Redwood/Sequoia/Giant sequoia; Baobab",
    "Birch; Willow; Elm; Cedar; Spruce; Fir; Ash; Cherry; Apple; Aspen; Cypress; Magnolia; Poplar; Walnut; Beech; Dogwood; Sycamore; Hickory; Chestnut; Eucalyptus; Olive",
    "Hemlock; Larch; Juniper; Yew; Linden/Basswood; Alder; Hawthorn; Mahogany; Teak; Banyan; Ginkgo; Sassafras; Hazel; Mangrove; Acacia; Tulip tree/Tulip poplar; Cottonwood; Joshua tree; Jacaranda",
    "Dragon blood tree; Monkey puzzle; Hornbeam; Rowan; Sweetgum; Catalpa; Osage orange; Tamarack; Ironwood; Paulownia; Kapok; Wollemi pine; Ebony; Balsa",
  ], "Bristlecone pine/Bristlecone", "Great Basin bristlecone pines are among the oldest living things on Earth. One in California, nicknamed Methuselah, is over 4,800 years old."],

  ["Animals", "Name an animal that lives in the ocean", [
    "Shark; Dolphin; Whale; Octopus",
    "Narwhal; Blobfish",
    "Jellyfish; Starfish/Sea star; Crab; Lobster; Seal; Sea turtle/Turtle; Squid; Shrimp; Orca/Killer whale; Sea lion; Clownfish; Stingray/Ray; Manta ray; Walrus; Seahorse; Eel; Tuna; Coral; Sea urchin; Pufferfish/Blowfish; Swordfish; Blue whale; Great white shark/Great white",
    "Manatee; Dugong; Barracuda; Sea otter; Anglerfish; Hammerhead; Beluga; Krill; Sea cucumber; Oyster; Clam; Mussel; Cuttlefish; Marlin; Moray eel; Lionfish; Sea anemone; Plankton; Sardine; Cod; Salmon; Halibut; Mackerel; Penguin; Humpback whale",
    "Nudibranch; Vampire squid; Giant isopod; Sea pig; Mola/Ocean sunfish/Sunfish; Oarfish; Frilled shark; Goblin shark; Coelacanth; Hagfish; Sea spider; Mantis shrimp; Siphonophore; Leafy sea dragon/Sea dragon; Horseshoe crab; Dumbo octopus; Gulper eel",
  ], "Immortal jellyfish/Turritopsis/Turritopsis dohrnii", "Turritopsis dohrnii can turn from an adult medusa back into a juvenile polyp, restarting its life cycle, potentially over and over."],

  ["Animals", "Name a breed of dog", [
    "Labrador/Lab/Labrador retriever; Golden retriever; German shepherd; Poodle",
    "Corgi/Welsh corgi/Pembroke welsh corgi; Shiba Inu/Shiba",
    "Bulldog/English bulldog; French bulldog/Frenchie; Beagle; Husky/Siberian husky; Chihuahua; Pug; Rottweiler; Dachshund/Wiener dog; Boxer; Doberman/Doberman pinscher; Great Dane; Pit bull/American pit bull terrier/Pitbull; Yorkshire terrier/Yorkie; Shih Tzu; Border collie; Australian shepherd/Aussie; Maltese; Pomeranian; Cocker spaniel; Dalmatian; Bernese mountain dog; Saint Bernard/St Bernard; Greyhound",
    "Akita; Basset hound; Bloodhound; Mastiff; Newfoundland; Samoyed; Weimaraner; Vizsla; Whippet; Cavalier King Charles spaniel/Cavalier; Bichon frise; Havanese; Schnauzer; Chow chow; Shar pei; Alaskan malamute/Malamute; Boston terrier; Jack Russell terrier/Jack Russell; Collie; Afghan hound; Irish setter; Papillon; Basenji; Goldendoodle; Labradoodle",
    "Komondor; Puli; Borzoi; Saluki; Leonberger; Kooikerhondje; Lagotto Romagnolo; Otterhound; Bergamasco; Azawakh; Catahoula; Cane Corso; Dogo Argentino; Xoloitzcuintli/Xolo/Mexican hairless",
  ], "Norwegian Lundehund/Lundehund", "The Norwegian Lundehund has at least six toes on each foot and can tip its head back to touch its spine, adaptations for hunting puffins on sea cliffs."],

  ["Animals", "Name a bird", [
    "Eagle/Bald eagle; Robin; Pigeon; Crow",
    "Kiwi; Dodo",
    "Owl; Hawk; Parrot; Blue jay; Cardinal; Flamingo; Penguin; Ostrich; Sparrow; Seagull/Gull; Duck; Goose; Swan; Hummingbird; Woodpecker; Peacock/Peafowl; Turkey; Chicken; Falcon; Vulture; Pelican; Toucan; Raven",
    "Heron; Stork; Crane; Emu; Albatross; Puffin; Cockatoo; Macaw; Kingfisher; Magpie; Starling; Finch; Canary; Swallow; Wren; Mockingbird; Oriole; Condor; Osprey; Roadrunner; Loon; Egret; Quail; Pheasant; Budgie/Parakeet",
    "Shoebill; Cassowary; Kakapo; Lyrebird; Secretary bird; Frigatebird; Booby/Blue-footed booby; Bowerbird; Tui; Kea; Potoo; Oilbird; Nightjar; Hoopoe; Bee-eater; Quetzal; Arctic tern",
  ], "Hoatzin", "Hoatzin chicks are born with claws on their wings, which they use to climb back up into the branches if they fall into the water."],

  ["Food & Drink", "Name a fruit", [
    "Apple; Banana; Orange; Strawberry",
    "Tomato; Dragon fruit/Pitaya",
    "Grape; Watermelon; Pineapple; Mango; Peach; Pear; Cherry; Blueberry; Raspberry; Lemon; Lime; Kiwi; Plum; Grapefruit; Cantaloupe; Coconut; Avocado; Pomegranate; Blackberry; Apricot; Papaya; Honeydew; Cranberry; Fig; Nectarine",
    "Lychee/Litchi; Passion fruit; Guava; Persimmon; Tangerine; Clementine; Date; Kumquat; Starfruit/Carambola; Jackfruit; Durian; Plantain; Gooseberry; Elderberry; Quince; Mulberry; Olive",
    "Rambutan; Mangosteen; Salak/Snake fruit; Cherimoya; Feijoa; Longan; Loquat; Pawpaw; Soursop/Guanabana; Tamarind; Ackee; Jabuticaba; Buddha's hand; Yuzu; Medlar; Horned melon/Kiwano",
  ], "Miracle fruit/Miracle berry", "Miracle fruit contains miraculin, a protein that makes sour foods like lemons taste sweet for roughly an hour after you eat it."],

  ["Food & Drink", "Name a cheese", [
    "Cheddar; Mozzarella; Swiss; American",
    "Brie; Gruyere",
    "Parmesan/Parmigiano Reggiano/Parmigiano; Provolone; Feta; Gouda; Pepper jack; Monterey jack/Jack; Colby; Ricotta; Blue cheese/Bleu cheese; Cream cheese; Cottage cheese; Goat cheese/Chevre; Muenster/Munster; Havarti; Camembert; Gorgonzola; Romano/Pecorino Romano; Asiago",
    "Manchego; Roquefort; Stilton; Burrata; Halloumi; Mascarpone; Emmental/Emmentaler; Fontina; Paneer; Edam; Colby jack; Queso fresco; Pecorino; Limburger; Jarlsberg; Wensleydale; String cheese; Velveeta",
    "Raclette; Comte; Taleggio; Reblochon; Epoisses; Oaxaca; Cotija; Manouri; Leerdammer; Port Salut; Boursin; Stracchino; Caciocavallo; Livarot; Cheshire; Red Leicester; Double Gloucester",
  ], "Casu marzu", "Casu marzu is a Sardinian sheep's milk cheese that is deliberately left to be infested with live cheese fly larvae. Yes, people eat it, maggots and all."],

  ["Food & Drink", "Name a type of pasta", [
    "Spaghetti; Penne; Macaroni/Mac; Lasagna/Lasagne",
    "Orzo; Gnocchi",
    "Fettuccine/Fettucine; Linguine; Rigatoni; Ravioli; Tortellini; Farfalle/Bow tie/Bowtie; Rotini; Fusilli; Ziti; Angel hair/Capellini; Shells/Conchiglie; Elbow/Elbows; Manicotti; Cannelloni; Bucatini; Pappardelle; Tagliatelle; Vermicelli",
    "Orecchiette; Cavatappi; Gemelli; Campanelle; Ditalini; Radiatori; Paccheri; Cavatelli; Stelline; Acini di pepe; Tortelloni; Agnolotti; Mafaldine/Mafalda; Rotelle/Wagon wheel/Wagon wheels; Fregola; Bigoli; Mezze maniche",
    "Strozzapreti; Trofie; Pici; Casarecce; Garganelli; Lumache; Fiori; Anelli; Corzetti; Malloreddus; Sagnarelli",
  ], "Su filindeu/Filindeu", "Su filindeu ('threads of God') from Sardinia is so tricky that only a handful of people alive know how to make it. The dough is folded into 256 hair-thin strands."],

  ["Food & Drink", "Name a cocktail", [
    "Margarita; Mojito; Martini; Pina colada",
    "Negroni; Aperol spritz/Spritz",
    "Old fashioned; Manhattan; Cosmopolitan/Cosmo; Daiquiri; Bloody Mary; Long Island iced tea/Long Island; Moscow mule; Whiskey sour; Mai tai; Mimosa; Screwdriver; Gin and tonic/G&T; Espresso martini; Tequila sunrise; Sex on the beach; White Russian; Paloma; Bellini",
    "Sidecar; Gimlet; Tom Collins; Mint julep; Dark and stormy/Dark n stormy; Sazerac; Caipirinha; Hurricane; French 75; Black Russian; Irish coffee; Rum punch; Sangria; Michelada; Kamikaze; Bahama mama; Lemon drop; Mudslide; Zombie; Grasshopper; Boulevardier",
    "Corpse reviver; Last word; Aviation; Vieux carre; Paper plane; Penicillin; Ramos gin fizz; Singapore sling; Bee's knees; Pisco sour; Clover club; Painkiller; Jungle bird; Brandy Alexander; Tuxedo",
  ], "Hanky Panky", "The Hanky Panky was created by Ada Coleman, head bartender at the Savoy Hotel's American Bar in London in the early 1900s, one of the few women running a top bar back then."],

  ["Everyday Life", "Name something you find in a kitchen", [
    "Fridge/Refrigerator; Oven; Stove; Microwave; Sink",
    "Spatula; Toaster",
    "Dishwasher; Knife/Knives; Fork; Spoon; Plate; Bowl; Cup; Mug; Pan/Frying pan; Pot; Blender; Kettle; Cutting board; Coffee maker/Coffee machine; Toaster oven; Whisk; Ladle; Tongs; Colander; Can opener; Freezer; Cabinet/Cupboard; Counter/Countertop; Trash can/Garbage can; Sponge; Dish soap; Paper towels/Paper towel; Oven mitt; Measuring cup; Rolling pin; Grater; Peeler; Air fryer; Mixer/Stand mixer; Salt; Pepper; Food processor",
    "Garlic press; Mandoline; Zester; Salad spinner; Pizza cutter; Slow cooker/Crockpot; Instant pot/Pressure cooker; Baster; Sifter; Mortar and pestle; Wok; Dutch oven; Skillet; Corkscrew; Trivet; Apron; Spice rack; Range hood; Garbage disposal; Ice maker; Kitchen timer/Timer; Meat thermometer/Thermometer",
    "Bain marie; Chinois; Spider strainer/Spider; Potato ricer/Ricer; Fish slice; Bench scraper/Dough scraper; Pastry brush; Melon baller; Egg separator; Lazy susan",
  ], "Spurtle", "A spurtle is a Scottish wooden rod for stirring porridge. The World Porridge Making Championship awards a trophy called the Golden Spurtle."],

  ["Everyday Life", "Name a board game", [
    "Monopoly; Chess; Scrabble; Clue/Cluedo",
    "Catan/Settlers of Catan; Go",
    "Risk; Checkers/Draughts; Sorry; Candy Land/Candyland; Trouble; Life/The Game of Life/Game of Life; Battleship; Connect Four/Connect 4; Operation; Guess Who; Mouse Trap; Chutes and Ladders/Snakes and Ladders; Trivial Pursuit; Pictionary; Backgammon; Stratego; Ticket to Ride; Pandemic; Mancala; Parcheesi/Ludo",
    "Carcassonne; Codenames; Othello/Reversi; Hungry Hungry Hippos; Taboo; Scattergories; Axis and Allies; Cranium; Splendor; Azul; Dominion; Apples to Apples; Diplomacy; Boggle; Mastermind; Sequence; Chinese checkers; Blokus; Yahtzee",
    "Agricola; Puerto Rico; Gloomhaven; Twilight Struggle; Terraforming Mars; Wingspan; Root; Brass; Power Grid; Caylus; Hive; Shogi; Xiangqi/Chinese chess; Senet; Royal Game of Ur/Game of Ur",
  ], "The Landlord's Game/Landlords Game", "Lizzie Magie patented The Landlord's Game in 1904 to show how land monopolies ruin tenants. It became the basis for Monopoly, which flipped the message into winning by bankrupting everyone."],

  ["Everyday Life", "Name a color", [
    "Red; Blue; Green; Purple",
    "Fuchsia; Chartreuse",
    "Yellow; Orange; Pink; Black; White; Brown; Gray/Grey; Teal; Turquoise; Magenta; Cyan; Maroon; Navy/Navy blue; Indigo; Violet; Gold; Silver; Beige; Lavender; Tan",
    "Crimson; Scarlet; Burgundy; Mauve; Taupe; Ochre; Cerulean; Periwinkle; Coral; Salmon; Olive; Lilac; Mint/Mint green; Ivory; Khaki; Aquamarine; Lime/Lime green; Peach; Amber; Emerald; Sapphire; Mahogany; Rust; Cream; Plum; Rose",
    "Vermilion; Puce; Sienna/Burnt sienna; Umber/Burnt umber; Viridian; Cobalt; Celadon; Heliotrope; Gamboge; Glaucous; Carmine; Cinnabar; Wenge; Smaragdine; Falu red",
  ], "Mummy brown", "Mummy brown was a real paint pigment, sold from roughly the 1500s into the 1900s, made from ground-up Egyptian mummies."],

  ["Sports", "Name an Olympic sport", [
    "Swimming; Gymnastics; Track and field/Track/Athletics/Running; Basketball",
    "Curling; Breaking/Breakdancing/Breakdance",
    "Soccer/Football; Tennis; Volleyball; Boxing; Wrestling; Diving; Fencing; Archery; Cycling; Rowing; Skiing/Alpine skiing; Figure skating; Ice hockey/Hockey; Snowboarding; Speed skating; Bobsled/Bobsleigh; Golf; Weightlifting; Judo; Taekwondo; Table tennis/Ping pong; Badminton; Sailing; Equestrian/Horse riding/Dressage; Triathlon; Surfing; Skateboarding; Rugby/Rugby sevens; Handball; Water polo; Softball; Baseball; Field hockey; Luge",
    "Biathlon; Ski jumping; Canoeing/Kayaking/Canoe; Modern pentathlon/Pentathlon; Shooting; Sport climbing/Climbing; Beach volleyball; Trampoline; Artistic swimming/Synchronized swimming; Nordic combined; Short track; Skeleton; Freestyle skiing; Karate; Lacrosse; Cricket; Squash; BMX; Marathon",
    "Polo; Croquet; Jeu de paume; Basque pelota/Pelota; Motorboating; Rackets; Roque",
  ], "Tug of war", "Tug of war was an official Olympic event from 1900 to 1920. Great Britain won the most medals, with City of London Police teams taking gold in 1908 and 1920."],

  ["Sports", "Name an NFL team", [
    "Eagles; Cowboys; Patriots; Chiefs",
    "Jaguars/Jags; Texans",
    "Steelers; Giants; 49ers/Niners/Forty niners; Bears; Ravens; Bills; Broncos; Seahawks; Dolphins; Jets; Raiders; Rams; Saints; Lions; Vikings; Bengals; Browns; Chargers",
    "Buccaneers/Bucs; Falcons; Panthers; Cardinals; Titans; Colts",
    "Commanders/Redskins/Washington Football Team",
  ], "Packers/Green Bay", "The Green Bay Packers are the only community-owned major pro sports team in the U.S., with hundreds of thousands of fans holding (non-dividend) shares."],

  ["Music", "Name a musical instrument", [
    "Guitar; Piano; Drums/Drum; Violin",
    "Theremin; Kazoo",
    "Trumpet; Flute; Saxophone/Sax; Clarinet; Cello; Bass/Bass guitar; Harp; Trombone; Tuba; Ukulele/Uke; Harmonica; Keyboard; Banjo; Accordion; Xylophone; Oboe; French horn/Horn; Tambourine; Viola; Recorder; Triangle; Organ; Bagpipes; Double bass/Upright bass; Synthesizer/Synth",
    "Bassoon; Piccolo; Mandolin; Sitar; Marimba; Glockenspiel; Cymbals/Cymbal; Bongos; Congas; Cowbell; Timpani; Harpsichord; Didgeridoo; Steel drum/Steel pan; Lute; Maracas; Castanets; Euphonium; Sousaphone; Vibraphone; Cajon; Djembe; Lyre",
    "Hurdy gurdy; Erhu; Koto; Shamisen; Tabla; Oud; Balalaika; Bouzouki; Dulcimer; Zither; Celesta; Contrabassoon; Ocarina; Shakuhachi; Handpan/Hang drum; Kalimba/Mbira; Gamelan; Crwth",
  ], "Glass armonica/Armonica/Glass harmonica", "Benjamin Franklin invented the glass armonica in 1761, a stack of spinning glass bowls played with wet fingers. Mozart and Beethoven both wrote music for it."],

  ["Music", "Name a Beatles song", [
    "Hey Jude; Let It Be; Yesterday; Here Comes the Sun",
    "Yellow Submarine; Octopus's Garden",
    "Come Together; Help; Twist and Shout; I Want to Hold Your Hand; Strawberry Fields Forever/Strawberry Fields; Penny Lane; All You Need Is Love; Eleanor Rigby; Something; A Hard Day's Night; Blackbird; Lucy in the Sky with Diamonds; Can't Buy Me Love; She Loves You; Love Me Do; Hello Goodbye; Get Back; Ticket to Ride; In My Life",
    "Revolution; While My Guitar Gently Weeps; Ob-La-Di Ob-La-Da/Obladi Oblada; Paperback Writer; Day Tripper; Helter Skelter; Norwegian Wood; Back in the U.S.S.R./Back in the USSR; A Day in the Life; With a Little Help from My Friends; Sgt. Pepper's Lonely Hearts Club Band/Sgt Pepper; The Long and Winding Road; Drive My Car; Michelle; Nowhere Man; Across the Universe; I Am the Walrus; Golden Slumbers; Dear Prudence; Here There and Everywhere; Got to Get You into My Life; Eight Days a Week; Taxman; I Saw Her Standing There; Don't Let Me Down; All My Loving",
    "Rain; Tomorrow Never Knows; Happiness Is a Warm Gun; Rocky Raccoon; Julia; Martha My Dear; Mean Mr. Mustard; Polythene Pam; She Came In Through the Bathroom Window; Savoy Truffle; Glass Onion; Hey Bulldog; Old Brown Shoe; I've Just Seen a Face; For No One; Two of Us; Dig a Pony; Maggie Mae; Within You Without You; Good Night; Revolution 9",
  ], "Her Majesty", "At about 23 seconds, Her Majesty is the shortest Beatles song. It plays after a stretch of silence at the end of Abbey Road, often called one of rock's first hidden tracks."],

  ["Movies", "Name a Pixar movie", [
    "Toy Story; Finding Nemo; Cars; Up",
    "Ratatouille; WALL-E/Wall E",
    "Monsters, Inc./Monsters Inc; The Incredibles/Incredibles; Inside Out; Coco; A Bug's Life/Bugs Life; Toy Story 2; Toy Story 3; Toy Story 4; Brave; Finding Dory; Monsters University; Incredibles 2; Soul; Luca; Turning Red; Inside Out 2",
    "Cars 2; Cars 3; Onward; Lightyear; Elemental; Elio; Toy Story 5; Hoppers",
    "",
  ], "The Good Dinosaur/Good Dinosaur", "The Good Dinosaur had such a rough production that its original director was replaced and most of the voice cast was recast. It became Pixar's first box office flop."],

  ["Movies", "Name a superhero", [
    "Spider-Man/Spiderman/Spider Man; Batman; Superman; Iron Man/Ironman",
    "Deadpool; Aquaman",
    "Wonder Woman; Captain America/Cap; Thor; Hulk/The Incredible Hulk; Black Panther; Wolverine; The Flash/Flash; Green Lantern; Black Widow; Hawkeye; Doctor Strange/Dr Strange; Captain Marvel; Ant-Man/Antman; Robin; Batgirl; Supergirl; Cyclops; Storm; Daredevil; Green Arrow; Vision; Scarlet Witch/Wanda; Star-Lord/Starlord; Groot",
    "Shazam; Cyborg; Martian Manhunter; Nightwing; Hellboy; Silver Surfer; Moon Knight; Luke Cage; Jessica Jones; Ms. Marvel/Ms Marvel; She-Hulk; Falcon; Winter Soldier; Rogue; Gambit; Beast; Jean Grey/Phoenix; Iceman; Blue Beetle; Static Shock/Static; Invisible Woman; Human Torch; Mister Fantastic/Mr Fantastic; The Thing; Black Canary; Booster Gold; Spawn; Invincible",
    "Squirrel Girl; Doctor Fate; Swamp Thing; Plastic Man; Elongated Man; Blue Marvel; Nova; Quasar; Sentry; Moon Girl; Night Thrasher; Shadowcat/Kitty Pryde; Nightcrawler; Dazzler; Jubilee; Namor; Mister Terrific",
  ], "Matter-Eater Lad", "Matter-Eater Lad, from the planet Bismoll, is a Legion of Super-Heroes member who can eat anything. He once saved the universe by eating the reality-warping Miracle Machine."],

  ["History", "Name a U.S. president", [
    "George Washington/Washington; Abraham Lincoln/Lincoln/Abe Lincoln; Barack Obama/Obama; Donald Trump/Trump",
    "William Henry Harrison/Harrison; Millard Fillmore/Fillmore",
    "Thomas Jefferson/Jefferson; John F. Kennedy/JFK/Kennedy/John Kennedy; Franklin D. Roosevelt/FDR/Franklin Roosevelt/Roosevelt; Theodore Roosevelt/Teddy Roosevelt/Teddy; Ronald Reagan/Reagan; Joe Biden/Biden; George W. Bush/Bush/George Bush/Dubya; Bill Clinton/Clinton; Jimmy Carter/Carter; Richard Nixon/Nixon; John Adams/Adams; Andrew Jackson/Jackson; Ulysses S. Grant/Grant/Ulysses Grant; Dwight D. Eisenhower/Eisenhower/Ike; Harry Truman/Truman; George H. W. Bush/Bush Senior; Gerald Ford/Ford; Lyndon B. Johnson/LBJ/Lyndon Johnson/Johnson; James Madison/Madison; James Monroe/Monroe; Woodrow Wilson/Wilson",
    "John Quincy Adams/JQA; Herbert Hoover/Hoover; Calvin Coolidge/Coolidge; William McKinley/McKinley; William Howard Taft/Taft; Andrew Johnson; James K. Polk/Polk; Grover Cleveland/Cleveland; Martin Van Buren/Van Buren; Warren G. Harding/Harding; Rutherford B. Hayes/Hayes; James Garfield/Garfield",
    "Zachary Taylor/Taylor; Franklin Pierce/Pierce; James Buchanan/Buchanan; Chester A. Arthur/Chester Arthur/Arthur; Benjamin Harrison",
  ], "John Tyler/Tyler", "John Tyler was born in 1790, yet one of his grandsons, Harrison Ruffin Tyler, lived until 2025. Two very late-in-life fathers in a row bridged 235 years."],

  ["Science", "Name a famous scientist", [
    "Albert Einstein/Einstein; Isaac Newton/Newton; Marie Curie/Curie; Charles Darwin/Darwin",
    "Nikola Tesla/Tesla; Galileo/Galileo Galilei",
    "Stephen Hawking/Hawking; Thomas Edison/Edison; Louis Pasteur/Pasteur; Gregor Mendel/Mendel; Neil deGrasse Tyson/Neil Tyson; Bill Nye; Carl Sagan/Sagan; Johannes Kepler/Kepler; Nicolaus Copernicus/Copernicus; Alexander Fleming/Fleming; Niels Bohr/Bohr; Richard Feynman/Feynman; Michael Faraday/Faraday; Benjamin Franklin/Franklin/Ben Franklin; Archimedes; Aristotle; J. Robert Oppenheimer/Oppenheimer/Robert Oppenheimer; Rosalind Franklin; Jane Goodall/Goodall; Alan Turing/Turing; Leonardo da Vinci/Da Vinci/Leonardo",
    "Max Planck/Planck; Werner Heisenberg/Heisenberg; Erwin Schrodinger/Schrodinger; Dmitri Mendeleev/Mendeleev; James Clerk Maxwell/Maxwell; Ernest Rutherford/Rutherford; Edwin Hubble/Hubble; Ada Lovelace/Lovelace; Enrico Fermi/Fermi; Robert Hooke/Hooke; Antoine Lavoisier/Lavoisier; Paul Dirac/Dirac; Pythagoras; Euclid; Hippocrates; Linus Pauling/Pauling; James Watson/Watson; Francis Crick/Crick; Rachel Carson; George Washington Carver/Carver; Alexander Graham Bell/Graham Bell; Edward Jenner/Jenner; Carl Linnaeus/Linnaeus; Robert Boyle/Boyle; Alfred Wegener/Wegener",
    "Lise Meitner/Meitner; Emmy Noether/Noether; Srinivasa Ramanujan/Ramanujan; Chien-Shiung Wu; Barbara McClintock/McClintock; Henrietta Leavitt/Leavitt; Ibn al-Haytham/Alhazen; Hypatia; Alfred Russel Wallace/Wallace; Gottfried Leibniz/Leibniz; Leonhard Euler/Euler; Carl Friedrich Gauss/Gauss; Ignaz Semmelweis/Semmelweis; Cecilia Payne/Cecilia Payne-Gaposchkin; Vera Rubin; Katherine Johnson",
  ], "Tycho Brahe/Tycho/Brahe", "Danish astronomer Tycho Brahe lost part of his nose in a 1566 duel with a fellow student and wore a metal prosthetic nose for the rest of his life."],

  ["Tech", "Name a programming language", [
    "Python; Java; JavaScript/JS; C++/Cpp",
    "COBOL; Assembly/Assembly language/ASM",
    "C; C#/C Sharp; Ruby; PHP; Swift; Go/Golang; Rust; Kotlin; TypeScript/TS; SQL; R; MATLAB; Perl; Scala; Fortran; Lua; Dart; Bash/Shell; Visual Basic/VB/VB.NET; Objective-C/ObjC; Haskell; VHDL; Verilog; Scratch",
    "Lisp/Common Lisp; Prolog; Pascal; BASIC; Julia; Elixir; Erlang; Clojure; F#/F Sharp; OCaml; Groovy; Delphi; Ada; Smalltalk; Scheme; Racket; Zig; PowerShell; Solidity; Elm; Crystal; Nim; LabVIEW; Logo",
    "APL; Forth; Simula; ALGOL; Brainfuck; Whitespace; Malbolge; LOLCODE; Befunge; Rockstar; Shakespeare; J; MUMPS",
  ], "Plankalkul/Plankalkül", "Konrad Zuse designed Plankalkul in the early 1940s, and it is considered the first high-level programming language. Nobody actually implemented it until 1998."],

  ["Tech", "Name something that has a screen", [
    "Phone/Smartphone/Cell phone/iPhone/Cellphone; TV/Television; Laptop; Computer/PC/Desktop",
    "Microwave; Car",
    "Tablet/iPad; Monitor; Smartwatch/Watch/Apple Watch; ATM; Nintendo Switch/Switch; Kindle/E-reader; Calculator/Graphing calculator; GPS; Movie theater/Cinema; Projector; Game Boy/Gameboy; Camera; Smart fridge/Fridge/Refrigerator; Treadmill",
    "Oven; Self-checkout; Vending machine; Thermostat; Alarm clock/Digital clock; Baby monitor; Oscilloscope; Cash register/Point of sale; Scoreboard/Jumbotron; Gas pump; Billboard; VR headset/Oculus/Quest; Washing machine; Elevator; Kiosk; Fitness tracker/Fitbit; Steam Deck; PS Vita/PlayStation Vita; Tamagotchi",
    "Multimeter; Heart monitor/EKG; Ultrasound; Pager; Nintendo DS/DS/3DS; Teleprompter; Sonar; Radar; Garmin; Insulin pump; Screen door/Window screen",
  ], "Etch A Sketch/Etch-a-sketch", "An Etch A Sketch screen is coated on the inside with aluminum powder. The knobs drive a stylus that scrapes the powder away, and shaking it recoats the glass."],

  ["Everyday Life", "Name something that is yellow", [
    "Banana; Sun; Lemon; School bus/Bus",
    "SpongeBob/Spongebob Squarepants; Pikachu",
    "Taxi/Cab/Taxi cab; Sunflower; Corn; Cheese; Mustard; Rubber duck/Rubber ducky; Egg yolk/Yolk; Butter; Pineapple; Bee/Bumblebee; Canary; Highlighter; Pencil/No. 2 pencil; Post-it/Sticky note; Daffodil; Dandelion; Lemonade; Tennis ball; Smiley face/Emoji; Gold; Big Bird; Tweety; The Simpsons/Simpsons/Homer Simpson; Minion/Minions; Caution tape; Traffic light",
    "Squash; Mango; Saffron; Turmeric; Yield sign; Hard hat; Bulldozer/Construction vehicle; Raincoat; Goldfinch; Yellow lab; Chick; Pac-Man/Pacman; M&M; Sulfur; Star; Popcorn",
    "Goldenrod; Canola/Rapeseed; Forsythia; Yellow tang; Marigold; Citrine; Topaz; Starfruit; Ginkgo leaves",
  ], "Banana slug", "Banana slugs can be bright yellow, can grow to around 25 cm, and are the official mascot of UC Santa Cruz."],

  ["Everyday Life", "Name a car brand", [
    "Toyota; Ford; Honda; Tesla",
    "Bugatti; Lamborghini/Lambo",
    "Chevrolet/Chevy; BMW; Mercedes/Mercedes-Benz/Benz; Audi; Nissan; Hyundai; Kia; Volkswagen/VW; Subaru; Mazda; Jeep; Dodge; Lexus; Porsche; Ferrari; Jaguar; Cadillac; GMC; Ram; Chrysler; Buick; Volvo; Acura; Infiniti; Land Rover/Range Rover; Mini/Mini Cooper; Fiat; Mitsubishi; Lincoln; Genesis; Rivian; Lucid; Maserati; Bentley; Rolls-Royce/Rolls Royce",
    "Aston Martin; McLaren; Alfa Romeo; Renault; Citroen; Lotus; Polestar; Pagani; Koenigsegg; Saab; Pontiac; Saturn; Hummer; Oldsmobile; Plymouth; Mercury; Suzuki; Skoda; SEAT; Opel; BYD; Smart; Scion; DeLorean",
    "Studebaker; Packard; Hudson; AMC; Tata; Lada; Trabant; Daewoo; Isuzu; Geely; Rimac; Spyker; Morgan; Maybach; Alpine; Dacia; Proton; Holden; Tucker",
  ], "Peugeot", "Peugeot started out in the 1810s making things like coffee grinders and pepper mills, and Peugeot pepper mills are still sold today."],
];

export type Entry = { display: string; tier: number; norms: string[]; keys: string[] };
export type Prompt = { id: number; cat: string; q: string; entries: Entry[]; gem: string; fact: string };
export type Result = { promptId: number; answer: string | null; matched: string | null; tier: number; pts: number };


export function parsePrompt(r: RawPrompt, id: number): Prompt {
  const entries: Entry[] = [];
  r[2].forEach((tierStr: string, tier: number) => {
    tierStr.split(";").map((x: string) => x.trim()).filter((x: string) => x.length > 0).forEach((x: string) => {
      const names = x.split("/").map((n: string) => n.trim()).filter((n: string) => n.length > 0);
      entries.push({ display: names[0], tier, norms: names.map(norm), keys: names.map(toKey) });
    });
  });
  const gemNames = r[3].split("/").map((n: string) => n.trim());
  entries.push({ display: gemNames[0], tier: 5, norms: gemNames.map(norm), keys: gemNames.map(toKey) });
  return { id, cat: r[0], q: r[1], entries, gem: gemNames[0], fact: r[4] };
}

export function buildPrompts(): Prompt[] {
  return RAW.map((r, i) => parsePrompt(r, i));
}
