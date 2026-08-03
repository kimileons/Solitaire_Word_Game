// Solitaire Associations Journey - Level Data
// Each level has categories with words to sort

const LEVELS = [
  {
    level: 1,
    categories: [
      { name: "Furniture", words: ["Bed", "Chair", "Sofa", "Wardrobe", "Table"] },
      { name: "Pets", words: ["Dog", "Hamster", "Cat", "Parrot"] },
      { name: "Food", words: ["Hot dog", "Pizza", "Burger", "Fries"] },
      { name: "Flowers", words: ["Peony", "Lily", "Rose", "Tulip"] }
    ]
  },
  {
    level: 2,
    categories: [
      { name: "Animals", words: ["Sheep", "Pig", "Goat", "Horse", "Monkey", "Bear"] },
      { name: "Cinema", words: ["Western", "Drama", "Comedy", "Horror", "Popcorn", "Ticket"] },
      { name: "Calendar", words: ["Day", "Week", "Month", "Year"] },
      { name: "Burger", words: ["Beef", "Bun", "Sauce", "Cheese"] },
      { name: "Book", words: ["Page", "Paper", "Cover"] },
      { name: "Landmass", words: ["Asia", "Africa", "Europe"] }
    ]
  },
  {
    level: 3,
    categories: [
      { name: "Museum", words: ["Picture", "Exhibit", "Artifact", "Hall", "Display", "Curator", "Art"] },
      { name: "Fabrics", words: ["Flannel", "Cotton", "Silk", "Satin", "Velvet", "Linen", "Felt"] },
      { name: "Writer", words: ["Orwell", "Dickens", "Twain", "Wilde", "London", "Tolkien", "Faulkner"] },
      { name: "Pets", words: ["Hamster", "Cat", "Dog", "Rabbit", "Ferret", "Degu"] },
      { name: "Weather", words: ["Sunny", "Foggy", "Snowy", "Rainy", "Windy", "Stormy"] },
      { name: "Drinks", words: ["Soda", "Espresso", "Lemonade", "Juice"] },
      { name: "Chess", words: ["Pawn", "Rook", "Bishop", "Queen"] },
      { name: "Seasons", words: ["Spring", "Autumn", "Winter", "Summer"] },
      { name: "Bird", words: ["Beak", "Wing", "Tail"] },
      { name: "Fishing", words: ["Rod", "Bobber", "Bait"] }
    ]
  },
  {
    level: 4,
    categories: [
      { name: "Islands", words: ["Jamaica", "Iceland", "Sicily", "Hawaii", "Bali", "Ibiza", "Crete", "Barbados"] },
      { name: "Jewelry", words: ["Necklace", "Earring", "Diamond ring", "Bracelet", "Anklet", "Locket", "Diadem"] },
      { name: "Flowers", words: ["Daisy", "Lily", "Tulip", "Rose", "Poppy", "Peony", "Aster"] },
      { name: "Dances", words: ["Rumba", "Tango", "Salsa", "Waltz", "Samba", "Flamenco"] },
      { name: "Grandma", words: ["Rocking chair", "Grandma photos", "Grandma glasses", "Knitting scarf", "Needle case", "Cozy slippers"] },
      { name: "Molluscs", words: ["Slug", "Oyster", "Snail", "Clam"] },
      { name: "Material", words: ["Metal", "Glass", "Plastic", "Stone"] },
      { name: "Bedtime", words: ["Pajamas", "Lullaby", "Dream", "Yawn"] },
      { name: "Airport", words: ["Terminal", "Runway", "Gate"] },
      { name: "Dairy", words: ["Cream", "Butter", "Yogurt"] }
    ]
  },
  {
    level: 5,
    categories: [
      { name: "Fish", words: ["Goldfish", "Tuna", "Marlin", "Sardine", "Eel", "Mackerel", "Grouper", "Perch"] },
      { name: "Map", words: ["Italy", "India", "Australia", "France", "USA", "UK", "Cyprus", "Japan"] },
      { name: "Emoji", words: ["Tears", "Heart", "Rolling", "Up", "Crying", "Prayer", "Eyes", "Poo"] },
      { name: "Knight", words: ["Armor", "Helmet", "Shield", "Weapon", "Destrier", "Chivalry"] },
      { name: "Fire", words: ["Ember", "Ash", "Wood", "Flame", "Matches", "Log"] },
      { name: "Gamer", words: ["Shooter", "Arcade", "Strategy", "Score"] },
      { name: "Winter", words: ["Cold", "Snow", "Frost", "Snowman"] },
      { name: "Device", words: ["Dryer", "Printer", "Fax", "Heater"] },
      { name: "Yoga", words: ["Posture", "Stretch", "Meditate"] },
      { name: "House", words: ["Mansion", "Palace", "Villa"] }
    ]
  },
  {
    level: 6,
    categories: [
      { name: "Jungle", words: ["Leopard", "Gorilla", "Parrot", "Python", "Toucan", "Panther", "Gecko"] },
      { name: "Cooking", words: ["Fry", "Bake", "Boil", "Roast", "Steam", "Grill", "Simmer"] },
      { name: "Space", words: ["Galaxy", "Nebula", "Comet", "Asteroid", "Planet", "Star", "Moon"] },
      { name: "Tools", words: ["Hammer", "Wrench", "Screwdriver", "Pliers", "Drill", "Saw"] },
      { name: "Music", words: ["Guitar", "Piano", "Violin", "Drums", "Trumpet", "Flute"] },
      { name: "Ocean", words: ["Wave", "Tide", "Coral", "Reef", "Current"] },
      { name: "Color", words: ["Crimson", "Amber", "Cobalt", "Jade"] },
      { name: "Sport", words: ["Soccer", "Tennis", "Boxing", "Golf"] },
      { name: "Spice", words: ["Cumin", "Turmeric", "Paprika"] },
      { name: "Time", words: ["Dawn", "Noon", "Dusk"] }
    ]
  },
  {
    level: 7,
    categories: [
      { name: "Vegetables", words: ["Carrot", "Broccoli", "Spinach", "Pea", "Radish", "Celery", "Leek", "Cabbage"] },
      { name: "Monuments", words: ["Colosseum", "Parthenon", "Stonehenge", "Pyramids", "Acropolis", "Pantheon"] },
      { name: "Insects", words: ["Butterfly", "Beetle", "Ladybug", "Dragonfly", "Cricket", "Grasshopper"] },
      { name: "Weather", words: ["Thunder", "Lightning", "Hail", "Tornado", "Blizzard", "Drought"] },
      { name: "Dessert", words: ["Tiramisu", "Brownie", "Cheesecake", "Mousse", "Sorbet"] },
      { name: "Trees", words: ["Oak", "Maple", "Pine", "Birch", "Willow"] },
      { name: "Shape", words: ["Circle", "Triangle", "Pentagon", "Hexagon"] },
      { name: "Ship", words: ["Anchor", "Mast", "Sail", "Hull"] },
      { name: "Coin", words: ["Gold", "Silver", "Bronze"] },
      { name: "Body", words: ["Elbow", "Knee", "Wrist"] }
    ]
  },
  {
    level: 8,
    categories: [
      { name: "Professions", words: ["Doctor", "Lawyer", "Teacher", "Engineer", "Chef", "Pilot", "Nurse", "Architect"] },
      { name: "Planets", words: ["Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"] },
      { name: "Languages", words: ["Spanish", "French", "German", "Italian", "Portuguese", "Russian", "Japanese"] },
      { name: "Sports Equipment", words: ["Racket", "Gloves", "Helmet", "Bat", "Skis", "Goggles"] },
      { name: "Fruit", words: ["Mango", "Pineapple", "Papaya", "Guava", "Lychee"] },
      { name: "Fabric", words: ["Denim", "Wool", "Velour", "Cashmere"] },
      { name: "Bridge", words: ["Arch", "Cable", "Beam", "Truss"] },
      { name: "Car", words: ["Hood", "Trunk", "Fender"] },
      { name: "Pasta", words: ["Penne", "Rigatoni", "Fusilli"] },
      { name: "Toy", words: ["Blocks", "Kite", "Yo-yo"] }
    ]
  },
  {
    level: 9,
    categories: [
      { name: "Birds", words: ["Eagle", "Falcon", "Owl", "Peacock", "Flamingo", "Crane", "Heron", "Stork"] },
      { name: "Gemstones", words: ["Ruby", "Sapphire", "Emerald", "Diamond", "Opal", "Topaz", "Garnet", "Pearl"] },
      { name: "Musical Genres", words: ["Jazz", "Blues", "Rock", "Pop", "Classical", "Hip-hop", "Country"] },
      { name: "Reptiles", words: ["Iguana", "Chameleon", "Komodo", "Alligator", "Gecko", "Tortoise"] },
      { name: "Bakery", words: ["Croissant", "Baguette", "Muffin", "Scone", "Brioche"] },
      { name: "Sauce", words: ["Ketchup", "Mustard", "Mayo", "Pesto"] },
      { name: "River", words: ["Current", "Stream", "Delta", "Bank"] },
      { name: "Shoe", words: ["Sole", "Heel", "Lace", "Tongue"] },
      { name: "Hat", words: ["Beret", "Fedora", "Cap"] },
      { name: "Pen", words: ["Ink", "Nib", "Clip"] }
    ]
  },
  {
    level: 10,
    categories: [
      { name: "Countries", words: ["Brazil", "Canada", "Egypt", "China", "Mexico", "Argentina", "Nigeria", "Sweden"] },
      { name: "Hobbies", words: ["Painting", "Gardening", "Photography", "Knitting", "Hiking", "Cycling", "Cooking"] },
      { name: "Mammals", words: ["Elephant", "Rhinoceros", "Hippopotamus", "Giraffe", "Zebra", "Cheetah"] },
      { name: "Furniture", words: ["Bookcase", "Dresser", "Ottoman", "Recliner", "Nightstand"] },
      { name: "Bread", words: ["Rye", "Sourdough", "Pumpernickel", "Focaccia"] },
      { name: "Cloud", words: ["Cumulus", "Stratus", "Cirrus", "Nimbus"] },
      { name: "Bicycle", words: ["Wheel", "Chain", "Pedal", "Brake"] },
      { name: "Castle", words: ["Tower", "Moat", "Drawbridge"] },
      { name: "Spoon", words: ["Silver", "Wooden", "Ladle"] },
      { name: "Note", words: ["Memo", "Sticky", "Post-it"] }
    ]
  },
  {
    level: 11,
    categories: [
      { name: "Superheroes", words: ["Batman", "Superman", "Spiderman", "Ironman", "Thor", "Hulk", "Flash", "Aquaman"] },
      { name: "Currencies", words: ["Dollar", "Euro", "Pound", "Yen", "Franc", "Rupee", "Ruble"] },
      { name: "Phobias", words: ["Arachnophobia", "Claustrophobia", "Acrophobia", "Agoraphobia", "Xenophobia"] },
      { name: "Kitchen", words: ["Spatula", "Whisk", "Colander", "Ladle", "Grater"] },
      { name: "Tea", words: ["Green", "Black", "Herbal", "Oolong"] },
      { name: "Garden", words: ["Trowel", "Hoe", "Rake", "Spade"] },
      { name: "Planet", words: ["Orbit", "Moon", "Ring", "Core"] },
      { name: "Fish", words: ["Scales", "Fin", "Gill", "Tail"] },
      { name: "Clock", words: ["Hands", "Face", "Dial"] },
      { name: "Grass", words: ["Lawn", "Blade", "Dew"] }
    ]
  },
  {
    level: 12,
    categories: [
      { name: "Oceans", words: ["Pacific", "Atlantic", "Indian", "Arctic", "Southern"] },
      { name: "Emotions", words: ["Joy", "Sadness", "Anger", "Fear", "Disgust", "Surprise", "Love"] },
      { name: "Spiders", words: ["Tarantula", "Black widow", "Brown recluse", "Orb weaver", "Jumping spider", "Wolf spider"] },
      { name: "Pizza Toppings", words: ["Pepperoni", "Mushroom", "Olive", "Anchovy", "Basil"] },
      { name: "Road", words: ["Asphalt", "Gravel", "Cobblestone", "Pothole"] },
      { name: "Rain", words: ["Drizzle", "Downpour", "Shower", "Flood"] },
      { name: "Chair", words: ["Armchair", "Stool", "Throne", "Bench"] },
      { name: "Sand", words: ["Beach", "Dune", "Castle", "Grain"] },
      { name: "Milk", words: ["Cow", "Goat", "Oat"] },
      { name: "Cave", words: ["Bat", "Stalactite", "Stalagmite"] }
    ]
  },
  {
    level: 13,
    categories: [
      { name: "Dinosaurs", words: ["T-Rex", "Triceratops", "Velociraptor", "Brachiosaurus", "Stegosaurus", "Pterodactyl", "Diplodocus"] },
      { name: "Circus", words: ["Clown", "Trapeze", "Acrobat", "Juggler", "Ringmaster", "Tightrope", "Lion tamer"] },
      { name: "Medicines", words: ["Aspirin", "Ibuprofen", "Paracetamol", "Antibiotic", "Vaccine", "Syrup"] },
      { name: "Cocktails", words: ["Mojito", "Margarita", "Martini", "Daiquiri", "Negroni"] },
      { name: "Museum", words: ["Fossil", "Mummy", "Relic", "Statue"] },
      { name: "Tent", words: ["Canvas", "Pole", "Peg", "Rope"] },
      { name: "Gold", words: ["Coin", "Ring", "Bar", "Rush"] },
      { name: "Ice", words: ["Cube", "Cap", "Berg", "Rink"] },
      { name: "Mask", words: ["Carnival", "Surgical", "Gas"] },
      { name: "Map", words: ["Legend", "Scale", "Grid"] }
    ]
  },
  {
    level: 14,
    categories: [
      { name: "Myths", words: ["Zeus", "Poseidon", "Ares", "Athena", "Apollo", "Hermes", "Hades", "Artemis"] },
      { name: "Camping", words: ["Bonfire", "Sleeping bag", "Flashlight", "Compass", "Backpack", "Trail mix", "Bug spray"] },
      { name: "Architecture", words: ["Gothic", "Baroque", "Romanesque", "Byzantine", "Neoclassical", "Art Deco"] },
      { name: "Kitchen Appliance", words: ["Blender", "Toaster", "Microwave", "Dishwasher", "Kettle"] },
      { name: "Watch", words: ["Analog", "Digital", "Automatic", "Quartz"] },
      { name: "Snow", words: ["Flake", "Drift", "Storm", "Ball"] },
      { name: "Forest", words: ["Canopy", "Undergrowth", "Clearing", "Moss"] },
      { name: "Paper", words: ["Origami", "Newspaper", "Scroll", "Notebook"] },
      { name: "Key", words: ["Skeleton", "Master", "Car"] },
      { name: "Lock", words: ["Padlock", "Deadbolt", "Bolt"] }
    ]
  },
  {
    level: 15,
    categories: [
      { name: "Fairy Tales", words: ["Cinderella", "Rapunzel", "Pinocchio", "Snow White", "Hansel", "Gretel", "Little Mermaid"] },
      { name: "Art Styles", words: ["Impressionism", "Cubism", "Surrealism", "Realism", "Expressionism", "Modernism"] },
      { name: "Sports", words: ["Cricket", "Volleyball", "Badminton", "Wrestling", "Archery", "Fencing"] },
      { name: "Chocolate", words: ["Dark", "Milk", "White", "Bitter", "Truffle"] },
      { name: "Notebook", words: ["Spiral", "Hardcover", "Lined", "Dotted"] },
      { name: "Lamp", words: ["Floor", "Table", "Ceiling", "Desk"] },
      { name: "Market", words: ["Stall", "Vendor", "Produce", "Bargain"] },
      { name: "Phone", words: ["Screen", "Battery", "Signal", "App"] },
      { name: "River", words: ["Nile", "Amazon", "Thames"] },
      { name: "Flag", words: ["Stars", "Stripes", "Cross"] }
    ]
  },
  {
    level: 16,
    categories: [
      { name: "Inventors", words: ["Edison", "Tesla", "Newton", "Darwin", "Einstein", "Curie", "Bell", "Watt"] },
      { name: "Fabrics", words: ["Corduroy", "Tweed", "Chiffon", "Organza", "Muslin", "Burlap", "Taffeta"] },
      { name: "Vegetables", words: ["Artichoke", "Zucchini", "Eggplant", "Asparagus", "Brussels sprout", "Fennel"] },
      { name: "Holidays", words: ["Christmas", "Easter", "Halloween", "Thanksgiving", "New Year"] },
      { name: "Hotel", words: ["Lobby", "Suite", "Concierge", "Check-in"] },
      { name: "Wedding", words: ["Vows", "Bouquet", "Reception", "Groom"] },
      { name: "Battery", words: ["Charge", "Dead", "Alkaline", "Rechargeable"] },
      { name: "Door", words: ["Hinge", "Knob", "Frame", "Peephole"] },
      { name: "Nail", words: ["Polish", "File", "Clipper"] },
      { name: "Soap", words: ["Lather", "Foam", "Bar"] }
    ]
  },
  {
    level: 17,
    categories: [
      { name: "Philosophers", words: ["Socrates", "Plato", "Aristotle", "Kant", "Nietzsche", "Descartes", "Hegel", "Locke"] },
      { name: "Spices", words: ["Cinnamon", "Ginger", "Cardamom", "Cloves", "Nutmeg", "Saffron", "Vanilla"] },
      { name: "Board Games", words: ["Chess", "Checkers", "Scrabble", "Monopoly", "Cluedo", "Battleship"] },
      { name: "Cheese", words: ["Cheddar", "Brie", "Gouda", "Parmesan", "Camembert"] },
      { name: "Library", words: ["Shelf", "Catalog", "Archive", "Borrow"] },
      { name: "Lighthouse", words: ["Beacon", "Lens", "Tower", "Keeper"] },
      { name: "Balloon", words: ["Air", "Helium", "String", "Float"] },
      { name: "Camera", words: ["Lens", "Flash", "Shutter", "Focus"] },
      { name: "Pillow", words: ["Feather", "Cotton", "Memory foam"] },
      { name: "Ribbon", words: ["Satin", "Bow", "Tie"] }
    ]
  },
  {
    level: 18,
    categories: [
      { name: "Famous Artists", words: ["Picasso", "Monet", "Van Gogh", "Rembrandt", "Dali", "Michelangelo", "Raphael", "Caravaggio"] },
      { name: "Wild Cats", words: ["Lion", "Tiger", "Jaguar", "Cheetah", "Cougar", "Ocelot", "Leopard"] },
      { name: "Nuts", words: ["Walnut", "Almond", "Pistachio", "Cashew", "Hazelnut", "Macadamia"] },
      { name: "Coffee", words: ["Latte", "Cappuccino", "Espresso", "Americano", "Mocha"] },
      { name: "Boat", words: ["Kayak", "Canoe", "Rowboat", "Dinghy"] },
      { name: "Pizza", words: ["Dough", "Tomato", "Mozzarella", "Crust"] },
      { name: "Dog", words: ["Labrador", "Poodle", "Beagle", "Bulldog"] },
      { name: "Knife", words: ["Blade", "Handle", "Sheath", "Edge"] },
      { name: "Brush", words: ["Paint", "Hair", "Tooth"] },
      { name: "Pot", words: ["Clay", "Iron", "Copper"] }
    ]
  },
  {
    level: 19,
    categories: [
      { name: "Ancient Civilizations", words: ["Roman", "Greek", "Egyptian", "Mayan", "Aztec", "Mesopotamian", "Persian", "Viking"] },
      { name: "Water Sports", words: ["Surfing", "Diving", "Kayaking", "Water polo", "Sailing", "Swimming", "Wakeboarding"] },
      { name: "Flowers", words: ["Orchid", "Sunflower", "Jasmine", "Lavender", "Magnolia", "Daffodil"] },
      { name: "Cooking Methods", words: ["Stir-fry", "Poach", "Blanch", "Braise", "Sear"] },
      { name: "Stadium", words: ["Pitch", "Stand", "Scoreboard", "Dugout"] },
      { name: "Bank", words: ["Vault", "Teller", "Loan", "Interest"] },
      { name: "Feather", words: ["Quill", "Down", "Plume", "Flight"] },
      { name: "Brick", words: ["Clay", "Mortar", "Wall", "Layer"] },
      { name: "Pencil", words: ["Lead", "Eraser", "Sharpener"] },
      { name: "Cup", words: ["Mug", "Teacup", "Goblet"] }
    ]
  },
  {
    level: 20,
    categories: [
      { name: "Mountains", words: ["Everest", "K2", "Kilimanjaro", "Denali", "Mont Blanc", "Matterhorn", "Fuji", "Olympus"] },
      { name: "Instruments", words: ["Cello", "Harp", "Tuba", "Clarinet", "Accordion", "Xylophone", "Banjo"] },
      { name: "Amphibians", words: ["Frog", "Toad", "Salamander", "Newt", "Axolotl", "Tree frog"] },
      { name: "Stationery", words: ["Ruler", "Stapler", "Highlighter", "Compass", "Protractor"] },
      { name: "Shoe Type", words: ["Sneaker", "Loafer", "Oxford", "Sandal"] },
      { name: "Dice", words: ["Roll", "Face", "Dot", "Lucky"] },
      { name: "Umbrella", words: ["Rain", "Canopy", "Spoke", "Handle"] },
      { name: "Window", words: ["Pane", "Sill", "Frame", "Curtain"] },
      { name: "Thread", words: ["Needle", "Spool", "Stitch"] },
      { name: "Rope", words: ["Knot", "Braid", "Lasso"] }
    ]
  },
  {
    level: 21,
    categories: [
      { name: "Capitals", words: ["Paris", "Berlin", "Tokyo", "Ottawa", "Cairo", "Moscow", "Canberra", "Brasilia"] },
      { name: "Cocktail Ingredients", words: ["Rum", "Gin", "Vodka", "Lime", "Mint", "Ice", "Bitters", "Vermouth"] },
      { name: "Phobias", words: ["Nyctophobia", "Hydrophobia", "Pyrophobia", "Zoophobia", "Hemophobia"] },
      { name: "Winter Sports", words: ["Skiing", "Snowboarding", "Ice skating", "Curling", "Bobsled"] },
      { name: "Sofa", words: ["Cushion", "Armrest", "Fabric", "Frame"] },
      { name: "Star", words: ["Twinkle", "Constellation", "Shooting", "Nova"] },
      { name: "Bottle", words: ["Cork", "Label", "Cap", "Neck"] },
      { name: "Wool", words: ["Yarn", "Knit", "Fleece", "Warm"] },
      { name: "Drum", words: ["Beat", "Stick", "Kit"] },
      { name: "Leaf", words: ["Green", "Fall", "Maple"] }
    ]
  },
  {
    level: 22,
    categories: [
      { name: "Supermarkets", words: ["Produce", "Aisle", "Checkout", "Cart", "Coupon", "Cashier", "Bakery section"] },
      { name: "Poker Hands", words: ["Flush", "Straight", "Full house", "Pair", "Royal flush", "Bluff", "Fold"] },
      { name: "Tropical Fruits", words: ["Coconut", "Mango", "Papaya", "Starfruit", "Passionfruit", "Guava"] },
      { name: "Exercise", words: ["Squat", "Lunge", "Plank", "Pushup", "Crunch"] },
      { name: "Arrow", words: ["Bow", "Quiver", "Target", "Tip"] },
      { name: "Marble", words: ["Swirl", "Glass", "Game", "Floor"] },
      { name: "Coat", words: ["Trench", "Winter", "Rain", "Lab"] },
      { name: "Bag", words: ["Tote", "Backpack", "Clutch", "Duffel"] },
      { name: "Screen", words: ["Monitor", "Display", "Touch"] },
      { name: "Stamp", words: ["Postage", "Collect", "Cancel"] }
    ]
  },
  {
    level: 23,
    categories: [
      { name: "Video Game Genres", words: ["RPG", "Platformer", "Strategy", "Shooter", "Puzzle", "Adventure", "Simulation", "Fighting"] },
      { name: "Pasta Types", words: ["Spaghetti", "Fettuccine", "Linguine", "Tagliatelle", "Pappardelle", "Vermicelli", "Capellini"] },
      { name: "Zoo Animals", words: ["Panda", "Koala", "Kangaroo", "Penguin", "Gorilla", "Chimpanzee"] },
      { name: "Cocktail", words: ["Piña Colada", "Cosmopolitan", "Bellini", "Sangria", "Spritz"] },
      { name: "Hair", words: ["Braid", "Curl", "Straight", "Wavy"] },
      { name: "Lamp", words: ["Bulb", "Shade", "Switch", "Cord"] },
      { name: "Box", words: ["Cardboard", "Gift", "Music", "Post"] },
      { name: "Net", words: ["Fish", "Tennis", "Internet", "Mosquito"] },
      { name: "Mirror", words: ["Reflect", "Vanity", "Frame"] },
      { name: "Fork", words: ["Prong", "Handle", "Salad"] }
    ]
  },
  {
    level: 24,
    categories: [
      { name: "Space Missions", words: ["Apollo", "Voyager", "Hubble", "Cassini", "Curiosity", "Pioneer", "Challenger", "Artemis"] },
      { name: "Herbs", words: ["Basil", "Oregano", "Thyme", "Rosemary", "Tarragon", "Chervil", "Marjoram"] },
      { name: "Card Games", words: ["Poker", "Bridge", "Rummy", "Solitaire", "Snap", "Blackjack"] },
      { name: "Jacket Types", words: ["Blazer", "Parka", "Bomber", "Windbreaker", "Denim"] },
      { name: "Boot", words: ["Chelsea", "Cowboy", "Ankle", "Wellington"] },
      { name: "Pot Plant", words: ["Cactus", "Fern", "Orchid", "Succulent"] },
      { name: "Gate", words: ["Iron", "Garden", "Airport", "Arch"] },
      { name: "Rope", words: ["Climb", "Swing", "Tie", "Lasso"] },
      { name: "Bell", words: ["Ring", "Tower", "Church"] },
      { name: "Chain", words: ["Link", "Gold", "Silver"] }
    ]
  },
  {
    level: 25,
    categories: [
      { name: "Breakfast Foods", words: ["Pancakes", "Waffles", "Omelette", "Cereal", "Bagel", "Granola", "Hash browns", "French toast"] },
      { name: "Mythical Creatures", words: ["Dragon", "Unicorn", "Griffin", "Phoenix", "Minotaur", "Centaur", "Kraken"] },
      { name: "Dresses", words: ["Cocktail", "Sundress", "Ballgown", "Maxi", "Mini", "Wrap"] },
      { name: "Mountain Activities", words: ["Hiking", "Climbing", "Skiing", "Paragliding", "Snowshoeing"] },
      { name: "Candle", words: ["Wax", "Wick", "Flame", "Scented"] },
      { name: "Arrow", words: ["Direction", "Poison", "Straight", "Curve"] },
      { name: "Shelf", words: ["Book", "Wall", "Kitchen", "Display"] },
      { name: "Pin", words: ["Safety", "Lapel", "Rolling", "Bowling"] },
      { name: "Cup", words: ["Trophy", "Measured", "Butter"] },
      { name: "Fan", words: ["Electric", "Hand", "Ceiling"] }
    ]
  },
  {
    level: 26,
    categories: [
      { name: "Cheese Types", words: ["Manchego", "Gruyere", "Roquefort", "Feta", "Ricotta", "Provolone", "Havarti", "Colby"] },
      { name: "Yoga Poses", words: ["Downward dog", "Warrior", "Tree pose", "Child pose", "Cobra", "Plank", "Bridge"] },
      { name: "Hats", words: ["Fedora", "Stetson", "Bowler", "Beanie", "Beret", "Fez", "Turban"] },
      { name: "Games", words: ["Jenga", "Pictionary", "Twister", "Operation", "Risk"] },
      { name: "Kite", words: ["Wind", "String", "Tail", "Fly"] },
      { name: "Picnic", words: ["Blanket", "Basket", "Sandwich", "Lemonade"] },
      { name: "Bridge", words: ["London", "Golden Gate", "Brooklyn", "Tower"] },
      { name: "Pen", words: ["Fountain", "Ballpoint", "Felt-tip", "Marker"] },
      { name: "Torch", words: ["Light", "Flame", "Battery"] },
      { name: "Band", words: ["Rock", "Rubber", "Arm"] }
    ]
  },
  {
    level: 27,
    categories: [
      { name: "Cocktail Party", words: ["Canapé", "Champagne", "Cheese board", "Napkin", "Olive", "Toothpick", "Crostini"] },
      { name: "Cleaning Products", words: ["Bleach", "Detergent", "Fabric softener", "Disinfectant", "Scrubber", "Sponge"] },
      { name: "Sports Balls", words: ["Football", "Basketball", "Baseball", "Rugby ball", "Volleyball", "Cricket ball"] },
      { name: "Breakfast Drink", words: ["Orange juice", "Smoothie", "Coffee", "Tea", "Milk"] },
      { name: "Jungle", words: ["Vine", "Canopy", "Humidity", "Predator"] },
      { name: "Volcano", words: ["Lava", "Ash", "Crater", "Eruption"] },
      { name: "Diary", words: ["Entry", "Secret", "Lock", "Journal"] },
      { name: "Glove", words: ["Boxing", "Oven", "Rubber", "Leather"] },
      { name: "Stack", words: ["Pancake", "Cards", "Books"] },
      { name: "Drop", words: ["Rain", "Dew", "Eye"] }
    ]
  },
  {
    level: 28,
    categories: [
      { name: "Sea Creatures", words: ["Dolphin", "Whale", "Octopus", "Jellyfish", "Starfish", "Sea turtle", "Lobster", "Crab"] },
      { name: "Emotions", words: ["Euphoria", "Melancholy", "Nostalgia", "Anxiety", "Serenity", "Envy", "Guilt"] },
      { name: "Camping Equipment", words: ["Lantern", "Tarp", "Carabiner", "Gaiters", "Headlamp", "Pocket knife"] },
      { name: "Sushi", words: ["Salmon", "Tuna roll", "Nigiri", "Maki", "Wasabi"] },
      { name: "Candle", words: ["Beeswax", "Paraffin", "Soy", "Pillar"] },
      { name: "Swing", words: ["Playground", "Golf", "Mood", "Jazz"] },
      { name: "Brick", words: ["Red", "Yellow", "Lego", "House"] },
      { name: "Vest", words: ["Life", "Bullet", "Knit", "Gilet"] },
      { name: "Spring", words: ["Coil", "Season", "Water", "Leap"] },
      { name: "Bank", words: ["River", "Piggy", "Blood", "Food"] }
    ]
  },
  {
    level: 29,
    categories: [
      { name: "Landmarks", words: ["Eiffel Tower", "Big Ben", "Colosseum", "Taj Mahal", "Sagrada Familia", "Kremlin", "Opera house"] },
      { name: "Tree Types", words: ["Sequoia", "Baobab", "Eucalyptus", "Redwood", "Mangrove", "Cypress", "Acacia"] },
      { name: "Cheeses from France", words: ["Camembert", "Brie", "Roquefort", "Comté", "Époisses", "Reblochon"] },
      { name: "Fitness", words: ["Treadmill", "Barbell", "Dumbbell", "Resistance band", "Kettlebell"] },
      { name: "Boat Parts", words: ["Bow", "Stern", "Port", "Starboard"] },
      { name: "Trophy", words: ["Gold", "Silver", "Bronze", "Award"] },
      { name: "Plate", words: ["Dinner", "Side", "Dessert", "Tectonic"] },
      { name: "Dock", words: ["Harbor", "Pier", "Jetty", "Wharf"] },
      { name: "Ring", words: ["Diamond", "Boxing", "Wedding"] },
      { name: "Club", words: ["Golf", "Night", "Book"] }
    ]
  },
  {
    level: 30,
    categories: [
      { name: "Constellations", words: ["Orion", "Cassiopeia", "Ursa Major", "Leo", "Scorpius", "Gemini", "Aquarius", "Pisces"] },
      { name: "Ice Cream Flavors", words: ["Vanilla", "Strawberry", "Mint choc chip", "Cookie dough", "Rocky road", "Pistachio", "Toffee"] },
      { name: "Currencies", words: ["Peso", "Krona", "Dinar", "Zloty", "Forint", "Baht", "Shekel"] },
      { name: "Cooking Oils", words: ["Olive oil", "Coconut oil", "Sesame oil", "Sunflower oil", "Canola oil"] },
      { name: "Castle", words: ["Knight", "Dragon", "Princess", "Siege"] },
      { name: "Lemon", words: ["Zest", "Juice", "Peel", "Tart"] },
      { name: "Wave", words: ["Ocean", "Radio", "Heat", "Crime"] },
      { name: "Fog", words: ["Mist", "Haze", "Dense", "Lift"] },
      { name: "Hook", words: ["Fish", "Coat", "Captain", "Crane"] },
      { name: "Patch", words: ["Eye", "Quilt", "Garden", "Badge"] }
    ]
  },
  {
    level: 31,
    categories: [
      { name: "Dog Breeds", words: ["Husky", "Dalmatian", "Rottweiler", "Greyhound", "Spaniel", "Schnauzer", "Akita", "Samoyed"] },
      { name: "Film Noir", words: ["Detective", "Femme fatale", "Shadow", "Rain", "Cigarette", "Mystery", "Alibi"] },
      { name: "Musical Notes", words: ["Do", "Re", "Mi", "Fa", "Sol", "La", "Si"] },
      { name: "Nail Polish Color", words: ["Red", "Pink", "Nude", "Black", "Coral"] },
      { name: "Jacket", words: ["Pocket", "Collar", "Button", "Lining"] },
      { name: "Grid", words: ["Square", "Line", "Coordinate", "Crossword"] },
      { name: "Horn", words: ["Car", "French", "Ram", "Fog"] },
      { name: "Reef", words: ["Coral", "Barrier", "Diver", "Tropical"] },
      { name: "Spark", words: ["Fire", "Electric", "Idea", "Plug"] },
      { name: "Tide", words: ["High", "Low", "Spring", "Ebb"] }
    ]
  },
  {
    level: 32,
    categories: [
      { name: "Famous Scientists", words: ["Hawking", "Feynman", "Bohr", "Heisenberg", "Pasteur", "Faraday", "Mendel", "Turing"] },
      { name: "Languages", words: ["Mandarin", "Arabic", "Hindi", "Swahili", "Bengali", "Turkish", "Vietnamese"] },
      { name: "Martial Arts", words: ["Karate", "Judo", "Taekwondo", "Jiu-jitsu", "Kung fu", "Aikido", "Muay Thai"] },
      { name: "Tea Types", words: ["Chamomile", "Peppermint", "Darjeeling", "Earl Grey", "Matcha"] },
      { name: "Cabinet", words: ["File", "Medicine", "Kitchen", "Display"] },
      { name: "Staircase", words: ["Step", "Banister", "Landing", "Spiral"] },
      { name: "Wheel", words: ["Spin", "Steering", "Ferris", "Potter"] },
      { name: "Curtain", words: ["Stage", "Shower", "Window", "Lace"] },
      { name: "Tray", words: ["Baking", "Ice", "Serving", "Tool"] },
      { name: "Jar", words: ["Mason", "Cookie", "Honey"] }
    ]
  },
  {
    level: 33,
    categories: [
      { name: "Music Legends", words: ["Elvis", "Beatles", "Dylan", "Bowie", "Hendrix", "Jagger", "Zeppelin", "Queen"] },
      { name: "Cocktail Garnish", words: ["Lime wedge", "Cherry", "Olive", "Celery", "Orange slice", "Mint sprig", "Rosemary"] },
      { name: "Cat Breeds", words: ["Siamese", "Persian", "Ragdoll", "Bengal", "Birman", "Sphynx", "Abyssinian"] },
      { name: "Baking Ingredients", words: ["Flour", "Yeast", "Baking soda", "Vanilla extract", "Cocoa powder"] },
      { name: "Pyramid", words: ["Egyptian", "Food", "Giza", "Step"] },
      { name: "Arrow Keys", words: ["Up", "Down", "Left", "Right"] },
      { name: "Fossil", words: ["Dinosaur", "Shell", "Imprint", "Rock"] },
      { name: "Cactus", words: ["Spine", "Desert", "Prickly", "Succulent"] },
      { name: "Wax", words: ["Candle", "Ear", "Polish", "Museum"] },
      { name: "Drum", words: ["Snare", "Bass", "Tom", "Cymbal"] }
    ]
  },
  {
    level: 34,
    categories: [
      { name: "Ancient Wonders", words: ["Pyramids", "Hanging Gardens", "Colossus", "Lighthouse", "Mausoleum", "Zeus statue", "Artemis temple"] },
      { name: "Cheeses from Italy", words: ["Mozzarella", "Parmesan", "Ricotta", "Gorgonzola", "Pecorino", "Asiago", "Burrata"] },
      { name: "Soccer Positions", words: ["Goalkeeper", "Defender", "Midfielder", "Striker", "Winger", "Sweeper"] },
      { name: "Bread Types", words: ["Ciabatta", "Naan", "Pita", "Brioche", "Croissant"] },
      { name: "Torch", words: ["Olympic", "Relay", "Light", "Flame"] },
      { name: "Crown", words: ["Queen", "Thorns", "Gold", "Royal"] },
      { name: "Maze", words: ["Hedge", "Escape", "Labyrinth", "Puzzle"] },
      { name: "Comb", words: ["Honey", "Hair", "Fine-tooth", "Bee"] },
      { name: "Mirror", words: ["Magic", "Side", "Hand", "One-way"] },
      { name: "Rail", words: ["Train", "Guard", "Fence", "Handrail"] }
    ]
  },
  {
    level: 35,
    categories: [
      { name: "African Animals", words: ["Elephant", "Giraffe", "Zebra", "Wildebeest", "Hyena", "Warthog", "Meerkat", "Ostrich"] },
      { name: "Dresses by Style", words: ["Empire waist", "A-line", "Sheath", "Shift", "Wrap", "Halter", "Off-shoulder"] },
      { name: "Card Suits", words: ["Hearts", "Diamonds", "Clubs", "Spades"] },
      { name: "Cheese Textures", words: ["Creamy", "Hard", "Soft", "Crumbly", "Aged"] },
      { name: "Planet Ring", words: ["Saturn", "Uranus", "Jupiter", "Neptune"] },
      { name: "Lighthouse Parts", words: ["Lantern", "Fresnel", "Watch room", "Gallery"] },
      { name: "Ketchup", words: ["Heinz", "Red", "Tomato", "Sweet"] },
      { name: "Anvil", words: ["Blacksmith", "Forge", "Iron", "Strike"] },
      { name: "Veil", words: ["Bridal", "Lace", "Sheer", "Waterfall"] },
      { name: "Dome", words: ["Cathedral", "Igloo", "Observatory", "Glass"] }
    ]
  },
  {
    level: 36,
    categories: [
      { name: "Composers", words: ["Bach", "Beethoven", "Mozart", "Chopin", "Vivaldi", "Handel", "Brahms", "Schubert"] },
      { name: "Mushrooms", words: ["Portobello", "Chanterelle", "Shiitake", "Porcini", "Morel", "Oyster mushroom", "Button"] },
      { name: "Architecture Styles", words: ["Minimalist", "Industrial", "Victorian", "Colonial", "Mediterranean", "Scandinavian"] },
      { name: "Ski Types", words: ["Alpine", "Downhill", "Cross-country", "Freestyle", "Slalom"] },
      { name: "Scale", words: ["Fish", "Music", "Weighing", "Map"] },
      { name: "Flute", words: ["Glass", "Champagne", "Bird", "Bamboo"] },
      { name: "Nail", words: ["Iron", "Finger", "Coffin", "Square"] },
      { name: "Anchor", words: ["Drop", "Ship", "Weight", "Tattoo"] },
      { name: "Curtain", words: ["Iron", "Bamboo", "Velvet", "Blackout"] },
      { name: "Copper", words: ["Wire", "Pipe", "Roof", "Coin"] }
    ]
  },
  {
    level: 37,
    categories: [
      { name: "Endangered Animals", words: ["Panda", "Snow leopard", "Blue whale", "Gorilla", "Sea turtle", "Amur tiger", "Orangutan"] },
      { name: "Beer Types", words: ["Lager", "Stout", "Porter", "Ale", "IPA", "Wheat beer", "Pilsner"] },
      { name: "Spring Flowers", words: ["Daffodil", "Hyacinth", "Crocus", "Bluebell", "Cherry blossom", "Forsythia"] },
      { name: "Bag Types", words: ["Messenger", "Satchel", "Crossbody", "Waist pack", "Shopper"] },
      { name: "Sail", words: ["Boat", "Mast", "Wind", "Main"] },
      { name: "Dice", words: ["Six", "Rolled", "Loaded", "Pair"] },
      { name: "Clock", words: ["Alarm", "Cuckoo", "Grandfather", "Sundial"] },
      { name: "Glitter", words: ["Craft", "Confetti", "Shine", "Glamour"] },
      { name: "Flame", words: ["Candle", "Olympic", "Flicker", "Torch"] },
      { name: "Rail", words: ["Guard", "Travel", "Track", "Steel"] }
    ]
  },
  {
    level: 38,
    categories: [
      { name: "Olympians", words: ["Usain Bolt", "Michael Phelps", "Simone Biles", "Jesse Owens", "Carl Lewis", "Nadia Comaneci"] },
      { name: "Sandwiches", words: ["Club", "BLT", "Reuben", "Cubano", "Banh mi", "Croque-monsieur", "Monte Cristo"] },
      { name: "Dances", words: ["Waltz", "Foxtrot", "Quickstep", "Viennese waltz", "Paso doble", "Jive"] },
      { name: "Milk Types", words: ["Whole milk", "Skim milk", "Oat milk", "Almond milk", "Soy milk"] },
      { name: "Net", words: ["Safety net", "Goal net", "Hair net", "Basketball hoop"] },
      { name: "Cloud", words: ["White", "Dark", "Storm", "Silver lining"] },
      { name: "Rock", words: ["Granite", "Sandstone", "Limestone", "Slate"] },
      { name: "Frost", words: ["Bite", "Nip", "Cover", "Morning"] },
      { name: "Steel", words: ["Stainless", "Blade", "Bridge", "Tower"] },
      { name: "Thread", words: ["Gold", "Silver", "Red", "Loose"] }
    ]
  },
  {
    level: 39,
    categories: [
      { name: "Capitals of Europe", words: ["London", "Rome", "Madrid", "Vienna", "Warsaw", "Prague", "Athens", "Stockholm"] },
      { name: "Sauces", words: ["Hollandaise", "Béarnaise", "Velouté", "Béchamel", "Espagnole", "Tomato sauce"] },
      { name: "Weather Phenomena", words: ["Aurora", "Tornado", "Cyclone", "Monsoon", "Drought", "Heatwave"] },
      { name: "Festival", words: ["Carnival", "Mardi Gras", "Diwali", "Oktoberfest", "Rio"] },
      { name: "Letter", words: ["Handwritten", "Sealed", "Signed", "Airmail"] },
      { name: "Chain", words: ["Daisy", "Food", "Bike", "Keychain"] },
      { name: "Cork", words: ["Bottle", "Bulletin board", "Oak", "Pop"] },
      { name: "Vine", words: ["Grape", "Ivy", "Climb", "Twist"] },
      { name: "Plank", words: ["Wood", "Pirate", "Exercise", "Floor"] },
      { name: "Glow", words: ["Firefly", "Neon", "Candle", "Sunset"] }
    ]
  },
  {
    level: 40,
    categories: [
      { name: "TV Shows", words: ["Breaking Bad", "Friends", "The Office", "Lost", "Sopranos", "Game of Thrones", "Seinfeld"] },
      { name: "Soups", words: ["Minestrone", "Bisque", "Chowder", "Gazpacho", "Ramen", "Borscht", "Pho"] },
      { name: "Literary Heroes", words: ["Sherlock Holmes", "Atticus Finch", "Hermione Granger", "Jay Gatsby", "Elizabeth Bennet"] },
      { name: "Crystals", words: ["Amethyst", "Quartz", "Citrine", "Jasper", "Onyx"] },
      { name: "Arch", words: ["Triumph", "Rainbow", "Stone", "Gothic"] },
      { name: "Nest", words: ["Bird", "Hornet", "Empty", "Love"] },
      { name: "Pebble", words: ["Beach", "Smooth", "Throw", "Path"] },
      { name: "Bark", words: ["Tree", "Dog", "Birch", "Boat"] },
      { name: "Dew", words: ["Morning", "Drop", "Grass", "Freshness"] },
      { name: "Dust", words: ["Stardust", "Gold dust", "Chalk", "Pixel"] }
    ]
  },
  {
    level: 41,
    categories: [
      { name: "Planets Moons", words: ["Titan", "Europa", "Ganymede", "Callisto", "Io", "Enceladus", "Miranda", "Charon"] },
      { name: "Sports", words: ["Polo", "Squash", "Lacrosse", "Hurling", "Kabaddi", "Croquet", "Bocce"] },
      { name: "Card Game Terms", words: ["Ante", "Pot", "Call", "Raise", "River", "Flop", "Turn"] },
      { name: "Bread from Around World", words: ["Tortilla", "Injera", "Roti", "Lavash", "Bao", "Matzo"] },
      { name: "Eclipse", words: ["Solar", "Lunar", "Total", "Partial"] },
      { name: "Trail", words: ["Hiking", "Paper", "Breadcrumb", "Blaze"] },
      { name: "Map Key", words: ["Legend", "Symbol", "Scale", "Grid"] },
      { name: "Pixel", words: ["Screen", "Art", "Density", "Graphic"] },
      { name: "Shard", words: ["Glass", "Ice", "Pottery", "Light"] },
      { name: "Seed", words: ["Sunflower", "Pumpkin", "Sesame", "Poppy"] }
    ]
  },
  {
    level: 42,
    categories: [
      { name: "Animated Movies", words: ["Shrek", "Frozen", "Zootopia", "Moana", "Coco", "Up", "Ratatouille", "Encanto"] },
      { name: "Yoga Types", words: ["Hatha", "Vinyasa", "Ashtanga", "Yin", "Kundalini", "Bikram", "Restorative"] },
      { name: "Deserts", words: ["Sahara", "Gobi", "Atacama", "Namib", "Mojave", "Patagonian", "Arabian"] },
      { name: "Pie Fillings", words: ["Apple", "Cherry", "Pumpkin", "Pecan", "Key lime"] },
      { name: "Cliff", words: ["Dover", "Diving", "Erosion", "Chalk"] },
      { name: "Horizon", words: ["Sunset", "Sea", "Distant", "Event"] },
      { name: "Porch", words: ["Swing", "Light", "Rocking chair", "Screen"] },
      { name: "Tile", words: ["Mosaic", "Roof", "Floor", "Ceramic"] },
      { name: "Drawer", words: ["Chest of", "Filing", "Pull", "Slide"] },
      { name: "Latch", words: ["Door", "Gate", "Snap", "Hook"] }
    ]
  },
  {
    level: 43,
    categories: [
      { name: "Renewable Energy", words: ["Solar", "Wind", "Hydropower", "Geothermal", "Tidal", "Biomass", "Wave energy"] },
      { name: "Cocktail Types", words: ["Highball", "Sour", "Flip", "Fizz", "Smash", "Swizzle", "Cobbler"] },
      { name: "Jungle Animals", words: ["Tapir", "Jaguar", "Sloth", "Capybara", "Anaconda", "Toucan", "Howler monkey"] },
      { name: "Theater", words: ["Curtain", "Spotlight", "Orchestra pit", "Balcony", "Prompter"] },
      { name: "Fence", words: ["Picket", "Barbed wire", "Electric", "Bamboo"] },
      { name: "Cave", words: ["Cavern", "Grotto", "Spelunking", "Drip"] },
      { name: "Echo", words: ["Sound", "Mountain", "Canyon", "Shout"] },
      { name: "Thorn", words: ["Rose", "Crown", "Bush", "Prick"] },
      { name: "Cobweb", words: ["Spider", "Dusty", "Corner", "Dew"] },
      { name: "Petal", words: ["Rose", "Flower", "Soft", "Fall"] }
    ]
  },
  {
    level: 44,
    categories: [
      { name: "Ancient Egypt", words: ["Pharaoh", "Sphinx", "Hieroglyphics", "Papyrus", "Scarab", "Ankh", "Obelisk", "Canopic jar"] },
      { name: "Types of Maps", words: ["Topographic", "Political", "Physical", "Road", "Climate", "Population", "Satellite"] },
      { name: "Berries", words: ["Strawberry", "Blueberry", "Raspberry", "Blackberry", "Gooseberry", "Cranberry"] },
      { name: "Interior Styles", words: ["Boho", "Nordic", "Farmhouse", "Art deco", "Coastal", "Japandi"] },
      { name: "Pond", words: ["Lily pad", "Duck", "Frog", "Reflection"] },
      { name: "Hedge", words: ["Maze", "Garden", "Trim", "Thorny"] },
      { name: "Cobblestone", words: ["Street", "Old town", "Grey", "Wet"] },
      { name: "Chimney", words: ["Sweep", "Santa", "Smoke", "Stack"] },
      { name: "Shutter", words: ["Window", "Camera", "Wooden", "Speed"] },
      { name: "Gable", words: ["Roof", "End", "Triangle", "House"] }
    ]
  },
  {
    level: 45,
    categories: [
      { name: "Classic Cars", words: ["Mustang", "Corvette", "Thunderbird", "Beetle", "Mini Cooper", "Jaguar E-Type", "Ferrari 250", "Porsche 356"] },
      { name: "Meditation", words: ["Mindfulness", "Breathing", "Silence", "Focus", "Chakra", "Mantra", "Retreat"] },
      { name: "Literary Genres", words: ["Mystery", "Romance", "Thriller", "Fantasy", "Sci-fi", "Biography", "Horror"] },
      { name: "Summer Drinks", words: ["Lemonade", "Iced tea", "Mojito", "Sangria", "Sparkling water"] },
      { name: "Tunnel", words: ["Train", "Road", "Underground", "Light at end"] },
      { name: "Cobble", words: ["Street", "Hill", "Old", "Stone"] },
      { name: "Dusk", words: ["Twilight", "Orange", "Quiet", "Hour"] },
      { name: "Lantern", words: ["Paper", "Jack-o'-lantern", "Street", "Festival"] },
      { name: "Mural", words: ["Street art", "Fresco", "Graffiti", "Paint"] },
      { name: "Column", words: ["Greek", "Marble", "Support", "Doric"] }
    ]
  },
  {
    level: 46,
    categories: [
      { name: "World Cuisines", words: ["Mexican", "Thai", "Lebanese", "Ethiopian", "Greek", "Korean", "Peruvian", "Moroccan"] },
      { name: "Precious Metals", words: ["Gold", "Silver", "Platinum", "Palladium", "Rhodium", "Iridium"] },
      { name: "Horse Breeds", words: ["Thoroughbred", "Arabian", "Clydesdale", "Appaloosa", "Friesian", "Mustang"] },
      { name: "Dog Commands", words: ["Sit", "Stay", "Heel", "Fetch", "Shake", "Roll over"] },
      { name: "Orchard", words: ["Apple tree", "Pear tree", "Cherry tree", "Plum tree"] },
      { name: "Cobalt", words: ["Blue", "Metal", "Sky", "Deep"] },
      { name: "Tower", words: ["Eiffel", "Babel", "Watch", "Ivory"] },
      { name: "Drum", words: ["Roll", "Major", "Barrel", "Steel"] },
      { name: "Plume", words: ["Feather", "Smoke", "Hat", "Display"] },
      { name: "Crest", words: ["Wave", "Coat of arms", "Hill", "Helmet"] }
    ]
  },
  {
    level: 47,
    categories: [
      { name: "Space Phenomena", words: ["Black hole", "Supernova", "Pulsar", "Quasar", "Nebula", "Dark matter", "Event horizon"] },
      { name: "Italian Food", words: ["Ossobuco", "Risotto", "Gnocchi", "Puttanesca", "Arancini", "Bruschetta", "Antipasto"] },
      { name: "Hiking Gear", words: ["Trail boots", "Trekking poles", "Gaiters", "Balaclava", "Bivouac", "Crampons"] },
      { name: "Fruits", words: ["Persimmon", "Quince", "Pomegranate", "Fig", "Loquat"] },
      { name: "Galaxy", words: ["Milky Way", "Andromeda", "Spiral", "Elliptical"] },
      { name: "Comet", words: ["Tail", "Nucleus", "Ice", "Orbit"] },
      { name: "Dagger", words: ["Blade", "Hilt", "Sheath", "Stiletto"] },
      { name: "Whip", words: ["Crack", "Leather", "Tornado", "Cream"] },
      { name: "Cloak", words: ["Invisible", "Black", "Cape", "Wizard"] },
      { name: "Staff", words: ["Wizard", "Walking", "Pilgrim", "Shepherd"] }
    ]
  },
  {
    level: 48,
    categories: [
      { name: "Famous Painters", words: ["Klimt", "Manet", "Matisse", "Cézanne", "Degas", "Renoir", "Gauguin", "Seurat"] },
      { name: "Gym Equipment", words: ["Treadmill", "Elliptical", "Rowing machine", "Pull-up bar", "Cable machine", "Bench press"] },
      { name: "Halloween", words: ["Pumpkin", "Witch", "Ghost", "Vampire", "Zombie", "Skeleton", "Spider"] },
      { name: "Hot Drinks", words: ["Chai latte", "Cocoa", "Mulled wine", "Bone broth", "Turmeric latte"] },
      { name: "Gargoyle", words: ["Stone", "Cathedral", "Gothic", "Drain"] },
      { name: "Ivy", words: ["Poison ivy", "Climb", "Wall", "Green"] },
      { name: "Pinecone", words: ["Pine", "Fall", "Seeds", "Craft"] },
      { name: "Acorn", words: ["Oak", "Squirrel", "Cap", "Brown"] },
      { name: "Fern", words: ["Frond", "Shade", "Green", "Forest"] },
      { name: "Moss", words: ["Green", "Damp", "Rock", "Soft"] }
    ]
  },
  {
    level: 49,
    categories: [
      { name: "Ancient Rome", words: ["Senate", "Gladiator", "Tribune", "Aqueduct", "Forum", "Centurion", "Vestal Virgin", "Amphitheater"] },
      { name: "Cereals", words: ["Wheat", "Corn", "Barley", "Oats", "Rye", "Millet", "Sorghum", "Quinoa"] },
      { name: "Lakes", words: ["Superior", "Baikal", "Tanganyika", "Victoria", "Huron", "Michigan", "Titicaca"] },
      { name: "Smoothie Ingredients", words: ["Banana", "Spinach", "Chia seeds", "Protein powder", "Almond butter"] },
      { name: "Quill", words: ["Feather", "Write", "Porcupine", "Ink"] },
      { name: "Parchment", words: ["Old", "Scroll", "Write", "Cream"] },
      { name: "Wax seal", words: ["Letter", "Red", "Stamp", "Medieval"] },
      { name: "Hourglass", words: ["Sand", "Time", "Flip", "Waist"] },
      { name: "Compass", words: ["North", "Direction", "Sailor", "Navigate"] },
      { name: "Sundial", words: ["Shadow", "Noon", "Ancient", "Garden"] }
    ]
  },
  {
    level: 50,
    categories: [
      { name: "Famous Quotes Themes", words: ["Courage", "Wisdom", "Freedom", "Love", "Justice", "Perseverance", "Hope", "Truth"] },
      { name: "Citrus Fruits", words: ["Orange", "Grapefruit", "Tangerine", "Clementine", "Kumquat", "Yuzu", "Pomelo"] },
      { name: "Coniferous Trees", words: ["Spruce", "Fir", "Larch", "Cedar", "Juniper", "Yew", "Hemlock"] },
      { name: "Renaissance", words: ["Leonardo", "Raphael", "Botticelli", "Donatello", "Michelangelo"] },
      { name: "Lighthouse", words: ["Keeper", "Flash", "Lens", "Coastal"] },
      { name: "Wreath", words: ["Holly", "Christmas", "Laurel", "Flower"] },
      { name: "Canopy", words: ["Rainforest", "Bed", "Tree", "Tent"] },
      { name: "Grove", words: ["Olive", "Orange", "Birch", "Tranquil"] },
      { name: "Glade", words: ["Sunny", "Forest", "Open", "Meadow"] },
      { name: "Brook", words: ["Babbling", "Clear", "Stones", "Small"] }
    ]
  },
  {
    level: 51,
    categories: [
      { name: "World Capitals Part 2", words: ["Nairobi", "Bangkok", "Buenos Aires", "Havana", "Lisbon", "Helsinki", "Dublin", "Amsterdam"] },
      { name: "Spice Blends", words: ["Garam masala", "Ras el hanout", "Za'atar", "Herbes de Provence", "Old Bay", "Cajun"] },
      { name: "Football Terms", words: ["Offside", "Corner kick", "Penalty", "Header", "Dribble", "Tackle", "Volley"] },
      { name: "Cocktail Tools", words: ["Shaker", "Muddler", "Jigger", "Strainer", "Bar spoon", "Zester"] },
      { name: "Moss", words: ["Peat", "Cushion", "Irish", "Stone"] },
      { name: "Fungus", words: ["Mushroom", "Spore", "Mycelium", "Truffle"] },
      { name: "Pollen", words: ["Bee", "Allergy", "Yellow", "Flower"] },
      { name: "Blossom", words: ["Cherry", "Apple", "Spring", "Pink"] },
      { name: "Bud", words: ["Flower", "Taste", "Tree", "Early"] },
      { name: "Sprout", words: ["Bean", "New", "Green", "Brussels"] }
    ]
  },
  {
    level: 52,
    categories: [
      { name: "Rivers of the World", words: ["Danube", "Mississippi", "Yangtze", "Congo", "Mekong", "Rhine", "Zambezi", "Volga"] },
      { name: "Pizza Styles", words: ["Neapolitan", "New York", "Chicago deep dish", "Sicilian", "Roman", "Calzone"] },
      { name: "Yoga Equipment", words: ["Mat", "Block", "Strap", "Bolster", "Wheel", "Blanket"] },
      { name: "Chocolate Types", words: ["Ruby", "White", "Dark", "Milk", "Gianduja"] },
      { name: "Cobblestone", words: ["Lane", "Alley", "Market", "Rain"] },
      { name: "Turret", words: ["Castle", "Chess", "Corner", "Watch"] },
      { name: "Moat", words: ["Water", "Castle", "Drawbridge", "Alligator"] },
      { name: "Parapet", words: ["Wall", "Battlement", "Edge", "Medieval"] },
      { name: "Crenellation", words: ["Battlement", "Castle", "Gap", "Stone"] },
      { name: "Portcullis", words: ["Gate", "Iron", "Drop", "Castle"] }
    ]
  },
  {
    level: 53,
    categories: [
      { name: "Asian Countries", words: ["Vietnam", "Thailand", "Indonesia", "Philippines", "Malaysia", "Singapore", "Myanmar", "Cambodia"] },
      { name: "Gemstones by Color", words: ["Emerald", "Ruby", "Sapphire", "Citrine", "Amethyst", "Jade", "Turquoise"] },
      { name: "Types of Dogs", words: ["Terrier", "Retriever", "Setter", "Pointer", "Hound", "Mastiff", "Pinscher"] },
      { name: "Breakfast Pastry", words: ["Danish", "Strudel", "Kouign amann", "Pain au chocolat", "Cannoli"] },
      { name: "Wren", words: ["Bird", "Small", "Song", "Architect"] },
      { name: "Robin", words: ["Red breast", "Spring", "Worm", "English"] },
      { name: "Sparrow", words: ["Small", "Common", "Chirp", "Flock"] },
      { name: "Swallow", words: ["Barn", "Migration", "Nest", "Swooping"] },
      { name: "Swift", words: ["Fast", "Bird", "Dart", "Scream"] },
      { name: "Thrush", words: ["Song", "Spotted", "Music", "Dappled"] }
    ]
  },
  {
    level: 54,
    categories: [
      { name: "US States", words: ["California", "Texas", "Florida", "New York", "Arizona", "Montana", "Louisiana", "Tennessee"] },
      { name: "Medieval Terms", words: ["Chivalry", "Feudalism", "Serf", "Vassal", "Jousting", "Trebuchet", "Palfrey"] },
      { name: "Wine Regions", words: ["Bordeaux", "Burgundy", "Tuscany", "Napa Valley", "Barossa", "Rioja", "Champagne"] },
      { name: "Extreme Sports", words: ["Skydiving", "Base jumping", "Free solo", "Wingsuit", "Freediving"] },
      { name: "Chalice", words: ["Gold", "Medieval", "Goblet", "Holy"] },
      { name: "Brooch", words: ["Pin", "Jeweled", "Antique", "Cameo"] },
      { name: "Tiara", words: ["Princess", "Crystal", "Wedding", "Diamond"] },
      { name: "Scepter", words: ["Royal", "Gold", "Power", "Orb"] },
      { name: "Throne", words: ["Royal", "King", "Golden", "Game"] },
      { name: "Mantle", words: ["Fireplace", "Royal", "Coat", "Earth"] }
    ]
  },
  {
    level: 55,
    categories: [
      { name: "African Countries", words: ["Morocco", "Kenya", "Tanzania", "Ghana", "Senegal", "Rwanda", "Ethiopia", "Mozambique"] },
      { name: "Classic Literature", words: ["Hamlet", "Odyssey", "Iliad", "Don Quixote", "Faust", "Beowulf", "Canterbury Tales"] },
      { name: "Sandwich Breads", words: ["Sourdough", "Rye", "Multigrain", "Ciabatta", "Baguette", "Brioche", "Focaccia"] },
      { name: "Planetarium", words: ["Stars", "Projector", "Dome", "Constellations", "Laser show"] },
      { name: "Quartz", words: ["Rose", "Clear", "Smoky", "Crystal"] },
      { name: "Granite", words: ["Hard", "Speckled", "Mountain", "Countertop"] },
      { name: "Marble", words: ["White", "Veined", "Statue", "Floor"] },
      { name: "Slate", words: ["Grey", "Roof", "Board", "School"] },
      { name: "Flint", words: ["Stone", "Fire", "Spark", "Arrowhead"] },
      { name: "Obsidian", words: ["Black", "Volcanic", "Glass", "Sharp"] }
    ]
  },
  {
    level: 56,
    categories: [
      { name: "South American Countries", words: ["Peru", "Colombia", "Venezuela", "Chile", "Bolivia", "Ecuador", "Paraguay", "Uruguay"] },
      { name: "Movie Directors", words: ["Spielberg", "Nolan", "Kubrick", "Scorsese", "Tarantino", "Coppola", "Fincher"] },
      { name: "Sea Fish", words: ["Cod", "Haddock", "Halibut", "Sole", "Plaice", "Sea bass", "Mackerel"] },
      { name: "Pilates", words: ["Core", "Reformer", "Spring", "Balance", "Breathe"] },
      { name: "Reef", words: ["Coral reef", "Barrier", "Atoll", "Lagoon"] },
      { name: "Kelp", words: ["Seaweed", "Forest", "Giant", "Sushi"] },
      { name: "Cove", words: ["Sheltered", "Rocky", "Pirate", "Bay"] },
      { name: "Estuary", words: ["Tidal", "Saltmarsh", "Mouth", "River"] },
      { name: "Fjord", words: ["Norway", "Deep", "Glacial", "Scenic"] },
      { name: "Atoll", words: ["Ring", "Lagoon", "Coral", "Tropical"] }
    ]
  },
  {
    level: 57,
    categories: [
      { name: "European Countries", words: ["Netherlands", "Belgium", "Switzerland", "Denmark", "Norway", "Hungary", "Romania", "Bulgaria"] },
      { name: "Fashion Designers", words: ["Chanel", "Versace", "Gucci", "Prada", "Armani", "McQueen", "Valentino"] },
      { name: "Cooking Equipment", words: ["Mandoline", "Dutch oven", "Tagine", "Ramekin", "Springform pan", "Bundt tin"] },
      { name: "Safari Animals", words: ["Lion", "Leopard", "Rhino", "Buffalo", "Elephant", "Wild dog"] },
      { name: "Dune", words: ["Sand", "Desert", "Wind", "Crest"] },
      { name: "Oasis", words: ["Water", "Palm", "Desert", "Mirage"] },
      { name: "Caravan", words: ["Silk Road", "Desert", "Nomad", "Camels"] },
      { name: "Mirage", words: ["Desert", "Illusion", "Heat", "Shimmer"] },
      { name: "Camel", words: ["Hump", "Desert", "Sahara", "Nomad"] },
      { name: "Sandstorm", words: ["Desert", "Wind", "Tan", "Cover"] }
    ]
  },
  {
    level: 58,
    categories: [
      { name: "Rainforest", words: ["Canopy", "Biodiversity", "Orchid", "Python", "Sloth", "Macaw", "Jaguar", "Bromeliad"] },
      { name: "Culinary Herbs", words: ["Coriander", "Dill", "Chives", "Tarragon", "Sage", "Lovage", "Savory"] },
      { name: "World Heritage Sites", words: ["Angkor Wat", "Machu Picchu", "Pompeii", "Acropolis", "Alhambra", "Borobudur"] },
      { name: "Cheeses from UK", words: ["Stilton", "Red Leicester", "Wensleydale", "Double Gloucester", "Cheshire", "Cheddar"] },
      { name: "Gecko", words: ["Lizard", "Sticky", "Night", "Colorful"] },
      { name: "Chameleon", words: ["Color change", "Eye", "Tongue", "Branch"] },
      { name: "Iguana", words: ["Green", "Crest", "Lizard", "Dewlap"] },
      { name: "Komodo", words: ["Dragon", "Island", "Venom", "Large"] },
      { name: "Monitor", words: ["Lizard", "Screen", "Watch", "Track"] },
      { name: "Skink", words: ["Smooth", "Small", "Blue tongue", "Lizard"] }
    ]
  },
  {
    level: 59,
    categories: [
      { name: "Major Cities", words: ["Shanghai", "Mumbai", "Lagos", "Istanbul", "Karachi", "Dhaka", "Jakarta", "Manila"] },
      { name: "Olympic Sports", words: ["Judo", "Fencing", "Shooting", "Rowing", "Canoe", "Equestrian", "Modern pentathlon"] },
      { name: "Snacks", words: ["Nachos", "Pretzel", "Chips", "Popcorn", "Trail mix", "Granola bar", "Rice cakes"] },
      { name: "Vegetables from Asia", words: ["Bok choy", "Daikon", "Lotus root", "Bamboo shoot", "Water chestnut"] },
      { name: "Dragonfly", words: ["Wing", "Pond", "Hover", "Iridescent"] },
      { name: "Damselfly", words: ["Blue", "Wings folded", "Slender", "Water"] },
      { name: "Mayfly", words: ["One day", "Larva", "River", "Dance"] },
      { name: "Lacewing", words: ["Green", "Lacy", "Predator", "Night"] },
      { name: "Stonefly", words: ["Rock", "Stream", "Larva", "Sensitive"] },
      { name: "Caddisfly", words: ["Case", "Stream", "Larva", "Debris"] }
    ]
  },
  {
    level: 60,
    categories: [
      { name: "Planets Facts", words: ["Rings", "Volcanoes", "Storms", "Craters", "Moons", "Atmosphere", "Tilt", "Rotation"] },
      { name: "Japanese Food", words: ["Tempura", "Yakitori", "Tonkatsu", "Gyoza", "Edamame", "Miso", "Udon"] },
      { name: "Meditation Techniques", words: ["Vipassana", "Transcendental", "Zen", "Loving-kindness", "Yoga nidra", "Body scan"] },
      { name: "Party Games", words: ["Charades", "Truth or dare", "Murder mystery", "Spin the bottle", "Freeze dance"] },
      { name: "Sakura", words: ["Japan", "Pink", "Spring", "Petal"] },
      { name: "Bamboo", words: ["Panda", "Green", "Hollow", "Fast growing"] },
      { name: "Bonsai", words: ["Miniature", "Japan", "Prune", "Ancient"] },
      { name: "Koi", words: ["Fish", "Pond", "Japanese", "Orange"] },
      { name: "Torii", words: ["Gate", "Red", "Shinto", "Shrine"] },
      { name: "Lantern", words: ["Japanese", "Float", "Red", "Festival"] }
    ]
  },
  {
    level: 61,
    categories: [
      { name: "Butterflies", words: ["Monarch", "Swallowtail", "Painted lady", "Cabbage white", "Brimstone", "Peacock", "Red admiral"] },
      { name: "Italian Cities", words: ["Venice", "Florence", "Naples", "Turin", "Bologna", "Palermo", "Verona"] },
      { name: "Cheese Board", words: ["Crackers", "Honey", "Grapes", "Jam", "Nuts", "Chutney", "Fig"] },
      { name: "Literary Villains", words: ["Iago", "Moriarty", "Long John Silver", "Count Dracula", "Lord Voldemort"] },
      { name: "Chrysalis", words: ["Butterfly", "Silk", "Transform", "Hang"] },
      { name: "Caterpillar", words: ["Leaf", "Hungry", "Silk", "Crawl"] },
      { name: "Cocoon", words: ["Moth", "Silk", "Protect", "Emerge"] },
      { name: "Antenna", words: ["Insect", "TV", "Signal", "Pair"] },
      { name: "Mandible", words: ["Jaw", "Insect", "Bite", "Strong"] },
      { name: "Thorax", words: ["Chest", "Middle", "Wings", "Insect"] }
    ]
  },
  {
    level: 62,
    categories: [
      { name: "Volcanoes", words: ["Vesuvius", "Etna", "Krakatoa", "Pinatubo", "Fuji", "Stromboli", "Popocatepetl", "Mauna Loa"] },
      { name: "Hot Sauces", words: ["Tabasco", "Sriracha", "Habanero", "Cholula", "Frank's", "Ghost pepper"] },
      { name: "Dances of Spain", words: ["Flamenco", "Sevillanas", "Paso doble", "Bolero", "Sardana", "Jota"] },
      { name: "Outdoor Activities", words: ["Rock climbing", "Trail running", "Orienteering", "Bouldering", "Wild swimming"] },
      { name: "Lava", words: ["Flow", "Rock", "Molten", "Basalt"] },
      { name: "Pumice", words: ["Light", "Float", "Volcanic", "Skin"] },
      { name: "Basalt", words: ["Dark", "Volcanic", "Column", "Coastline"] },
      { name: "Magma", words: ["Underground", "Molten", "Chamber", "Hot"] },
      { name: "Ash", words: ["Volcanic", "Cloud", "Grey", "Rain"] },
      { name: "Obsidian", words: ["Volcanic glass", "Black", "Sharp", "Arrowhead"] }
    ]
  },
  {
    level: 63,
    categories: [
      { name: "Dog Sports", words: ["Agility", "Flyball", "Dock diving", "Herding", "Tracking", "Lure coursing", "Canicross"] },
      { name: "Scandinavian", words: ["Viking", "Fjord", "Sauna", "Nordic", "Aurora", "Rune", "Longship"] },
      { name: "Cake Types", words: ["Sponge", "Carrot", "Red velvet", "Lemon drizzle", "Black forest", "Fruit cake", "Angel food"] },
      { name: "Winter Clothes", words: ["Parka", "Scarf", "Mittens", "Thermal", "Fleece", "Snow boots"] },
      { name: "Icicle", words: ["Drip", "Frozen", "Hang", "Melt"] },
      { name: "Frost", words: ["Morning", "White", "Pattern", "Window"] },
      { name: "Sleet", words: ["Rain", "Ice", "Mix", "Cold"] },
      { name: "Hail", words: ["Stone", "Damage", "Storm", "Pellets"] },
      { name: "Blizzard", words: ["Snow", "Wind", "White out", "Freeze"] },
      { name: "Avalanche", words: ["Snow", "Mountain", "Slide", "Danger"] }
    ]
  },
  {
    level: 64,
    categories: [
      { name: "Endangered Birds", words: ["Kakapo", "California condor", "Whooping crane", "Philippine eagle", "Siberian crane", "Spix's macaw"] },
      { name: "Cuisines of Asia", words: ["Dim sum", "Bibimbap", "Pad thai", "Pho", "Nasi goreng", "Laksa", "Baozi"] },
      { name: "Types of Yoga", words: ["Hot yoga", "Power yoga", "Chair yoga", "Prenatal", "Kids yoga", "Laughter yoga"] },
      { name: "Party Decorations", words: ["Balloon", "Streamer", "Banner", "Confetti", "Fairy lights", "Tablecloth"] },
      { name: "Pelican", words: ["Beak", "Pouch", "Fish", "Coastal"] },
      { name: "Albatross", words: ["Wingspan", "Ocean", "Sailor", "Glide"] },
      { name: "Gannet", words: ["Dive", "White", "Seabird", "Plunge"] },
      { name: "Booby", words: ["Blue-footed", "Dive", "Island", "Seabird"] },
      { name: "Cormorant", words: ["Dive", "Dark", "Dry wings", "Fish"] },
      { name: "Frigate", words: ["Bird", "Swoop", "Red pouch", "Tropical"] }
    ]
  },
  {
    level: 65,
    categories: [
      { name: "Famous Battles", words: ["Waterloo", "Trafalgar", "Thermopylae", "Agincourt", "Gettysburg", "Hastings", "Marathon"] },
      { name: "Ice Cream Toppings", words: ["Hot fudge", "Caramel sauce", "Sprinkles", "Whipped cream", "Maraschino cherry", "Crushed nuts"] },
      { name: "Kitchen Herbs", words: ["Lemon balm", "Feverfew", "Borage", "Angelica", "Sorrel", "Rue", "Lovage"] },
      { name: "Fabric Patterns", words: ["Plaid", "Houndstooth", "Paisley", "Argyle", "Toile", "Damask"] },
      { name: "Flannel", words: ["Soft", "Check", "Warm", "Cotton"] },
      { name: "Tweed", words: ["Scottish", "Rough", "Jacket", "Brown"] },
      { name: "Tartan", words: ["Scottish", "Pattern", "Kilt", "Clan"] },
      { name: "Cashmere", words: ["Soft", "Goat", "Warm", "Luxury"] },
      { name: "Mohair", words: ["Goat", "Fluffy", "Soft", "Warm"] },
      { name: "Angora", words: ["Rabbit", "Fluffy", "Soft", "White"] }
    ]
  },
  {
    level: 66,
    categories: [
      { name: "National Parks USA", words: ["Yellowstone", "Yosemite", "Grand Canyon", "Zion", "Bryce Canyon", "Glacier", "Acadia", "Denali"] },
      { name: "Types of Whiskey", words: ["Bourbon", "Scotch", "Irish", "Rye", "Japanese", "Tennessee", "Canadian"] },
      { name: "Musical Theater", words: ["Hamilton", "Phantom", "Les Mis", "Cats", "Grease", "West Side Story", "Chicago"] },
      { name: "Rocks and Minerals", words: ["Mica", "Feldspar", "Quartz", "Pyrite", "Gypsum", "Calcite"] },
      { name: "Geyser", words: ["Yellowstone", "Steam", "Hot water", "Erupt"] },
      { name: "Hot spring", words: ["Geothermal", "Warm", "Mineral", "Bathe"] },
      { name: "Fumarole", words: ["Gas", "Volcanic", "Steam", "Vent"] },
      { name: "Mud pot", words: ["Bubbling", "Volcanic", "Sulfur", "Thick"] },
      { name: "Solfatara", words: ["Volcanic", "Sulfur", "Vent", "Italy"] },
      { name: "Caldera", words: ["Collapsed", "Volcanic", "Lake", "Crater"] }
    ]
  },
  {
    level: 67,
    categories: [
      { name: "Greek Mythology", words: ["Odysseus", "Achilles", "Hercules", "Perseus", "Theseus", "Jason", "Orpheus", "Bellerophon"] },
      { name: "Types of Bread Global", words: ["Chapati", "Arepa", "Mantou", "Pão", "Lavash", "Matzah", "Lefse"] },
      { name: "Architectural Elements", words: ["Pediment", "Frieze", "Entablature", "Architrave", "Cornice", "Plinth"] },
      { name: "Teas of the World", words: ["Rooibos", "Yerba mate", "Gyokuro", "Assam", "Ceylon", "Lapsang"] },
      { name: "Cornice", words: ["Molding", "Crown", "Architecture", "Plaster"] },
      { name: "Frieze", words: ["Band", "Decorative", "Architecture", "Temple"] },
      { name: "Arch", words: ["Roman", "Pointed", "Keystone", "Bridge"] },
      { name: "Vault", words: ["Barrel", "Rib", "Stone", "Ceiling"] },
      { name: "Buttress", words: ["Flying", "Support", "Stone", "Cathedral"] },
      { name: "Spire", words: ["Tower", "Pointed", "Church", "Tall"] }
    ]
  },
  {
    level: 68,
    categories: [
      { name: "Car Brands", words: ["Toyota", "BMW", "Mercedes", "Honda", "Ford", "Volkswagen", "Chevrolet", "Audi"] },
      { name: "Cocktail Classes", words: ["Old Fashioned", "Sidecar", "Gimlet", "Tom Collins", "Clover Club", "Bramble"] },
      { name: "Weather Stations", words: ["Barometer", "Hygrometer", "Anemometer", "Thermometer", "Rain gauge", "Wind vane"] },
      { name: "Surfing Terms", words: ["Barrel", "Cutback", "Drop in", "Goofy", "Regular", "Riptide"] },
      { name: "Hood", words: ["Car", "Robin Hood", "Riding hood", "Neighborhood"] },
      { name: "Fender", words: ["Guitar", "Car", "Mudguard", "Chrome"] },
      { name: "Bumper", words: ["Car", "Sticker", "Crop", "Pool"] },
      { name: "Exhaust", words: ["Pipe", "Fumes", "Tired", "System"] },
      { name: "Turbo", words: ["Engine", "Speed", "Boost", "Charger"] },
      { name: "Clutch", words: ["Pedal", "Bag", "Grip", "Gear"] }
    ]
  },
  {
    level: 69,
    categories: [
      { name: "Periodic Table", words: ["Hydrogen", "Helium", "Lithium", "Carbon", "Nitrogen", "Oxygen", "Fluorine", "Neon"] },
      { name: "Desserts of France", words: ["Eclair", "Macaron", "Mille-feuille", "Paris-Brest", "Financier", "Canelé", "Religieuse"] },
      { name: "Ballet Terms", words: ["Plié", "Relevé", "Arabesque", "Pirouette", "Jeté", "Pas de deux", "Fouetté"] },
      { name: "Astronomy", words: ["Perihelion", "Aphelion", "Zenith", "Nadir", "Equinox", "Solstice"] },
      { name: "Tutu", words: ["Ballet", "Pink", "Skirt", "Dance"] },
      { name: "Pointe", words: ["Ballet", "Shoe", "Toe", "Dance"] },
      { name: "Barre", words: ["Ballet", "Exercise", "Wood", "Wall"] },
      { name: "Leotard", words: ["Dance", "Stretch", "Costume", "Gymnastics"] },
      { name: "Tights", words: ["Dance", "Sheer", "Warm", "Pull on"] },
      { name: "Slipper", words: ["Ballet", "Glass", "Soft", "Cinderella"] }
    ]
  },
  {
    level: 70,
    categories: [
      { name: "Human Body", words: ["Cerebellum", "Diaphragm", "Pancreas", "Thyroid", "Femur", "Tibia", "Fibula", "Sternum"] },
      { name: "Natural Disasters", words: ["Earthquake", "Tsunami", "Hurricane", "Flood", "Wildfire", "Landslide", "Drought"] },
      { name: "English Literature", words: ["Austen", "Brontë", "Hardy", "Chaucer", "Tennyson", "Keats", "Shelley"] },
      { name: "Cocktail Syrups", words: ["Grenadine", "Orgeat", "Simple syrup", "Falernum", "Gum syrup", "Honey syrup"] },
      { name: "Neuron", words: ["Brain", "Signal", "Axon", "Dendrite"] },
      { name: "Synapse", words: ["Gap", "Signal", "Brain", "Connect"] },
      { name: "Cortex", words: ["Brain", "Outer", "Thinking", "Grey matter"] },
      { name: "Lobe", words: ["Brain", "Ear", "Liver", "Front"] },
      { name: "Hemisphere", words: ["Brain", "Left", "Right", "Half"] },
      { name: "Reflex", words: ["Knee", "Quick", "Automatic", "Response"] }
    ]
  },
  {
    level: 71,
    categories: [
      { name: "Presidents USA", words: ["Washington", "Lincoln", "Jefferson", "Roosevelt", "Kennedy", "Reagan", "Obama", "Biden"] },
      { name: "Art Movements", words: ["Dadaism", "Futurism", "Constructivism", "De Stijl", "Fauvism", "Pointillism", "Symbolism"] },
      { name: "Deep Sea Creatures", words: ["Anglerfish", "Giant squid", "Dumbo octopus", "Viperfish", "Bioluminescent", "Gulper eel"] },
      { name: "Types of Rice", words: ["Basmati", "Jasmine", "Arborio", "Wild rice", "Black rice", "Brown rice"] },
      { name: "Coral", words: ["Reef", "Pink", "Sea", "Bleach"] },
      { name: "Anemone", words: ["Sea", "Clownfish", "Tentacle", "Flower"] },
      { name: "Urchin", words: ["Sea", "Spine", "Purple", "Sushi"] },
      { name: "Starfish", words: ["Five arms", "Regenerate", "Tide pool", "Orange"] },
      { name: "Barnacle", words: ["Rock", "Ship", "Stick", "Crustacean"] },
      { name: "Mussel", words: ["Shell", "Black", "Steam", "Rocks"] }
    ]
  },
  {
    level: 72,
    categories: [
      { name: "Space Telescopes", words: ["Hubble", "Webb", "Chandra", "Spitzer", "Kepler", "TESS", "Fermi", "Herschel"] },
      { name: "Asian Cuisines", words: ["Sichuan", "Cantonese", "Szechuan", "Hokkien", "Hakka", "Teochew", "Shanghainese"] },
      { name: "Carnival Rides", words: ["Ferris wheel", "Roller coaster", "Carousel", "Tilt-a-whirl", "Swing ride", "Bumper cars"] },
      { name: "Office Supplies", words: ["Sticky note", "Binder clip", "Rubber band", "Correction fluid", "Thumbtack"] },
      { name: "Nebula", words: ["Stellar", "Cloud", "Gas", "Colorful"] },
      { name: "Supernova", words: ["Explode", "Star", "Bright", "Death"] },
      { name: "Pulsar", words: ["Spin", "Neutron star", "Signal", "Regular"] },
      { name: "Quasar", words: ["Bright", "Distant", "Active", "Galaxy"] },
      { name: "Magnetar", words: ["Magnetic", "Neutron", "Strong", "Star"] },
      { name: "Neutron", words: ["Dense", "Star", "Collapse", "Tiny"] }
    ]
  },
  {
    level: 73,
    categories: [
      { name: "Renewable Resources", words: ["Timber", "Water", "Soil", "Wind", "Solar", "Fish stocks", "Crops", "Peat"] },
      { name: "Scents", words: ["Lavender", "Vanilla", "Sandalwood", "Bergamot", "Patchouli", "Jasmine", "Ylang-ylang"] },
      { name: "Magic Tricks", words: ["Sawing", "Levitation", "Disappear", "Escape", "Mind read", "Card trick", "Dove"] },
      { name: "Nursery Rhymes", words: ["Humpty", "Jack and Jill", "Little Bo Peep", "Old MacDonald", "Baa Baa", "Mary Lamb"] },
      { name: "Wand", words: ["Magic", "Harry Potter", "Fairy", "Wave"] },
      { name: "Cloak", words: ["Harry Potter", "Dracula", "Invisibility", "Dark"] },
      { name: "Cauldron", words: ["Witch", "Bubble", "Black", "Brew"] },
      { name: "Broomstick", words: ["Witch", "Flying", "Harry Potter", "Sweep"] },
      { name: "Spell", words: ["Magic", "Cast", "Charm", "Hex"] },
      { name: "Potion", words: ["Love", "Magic", "Brew", "Elixir"] }
    ]
  },
  {
    level: 74,
    categories: [
      { name: "Nobel Prizes", words: ["Physics", "Chemistry", "Medicine", "Literature", "Peace", "Economics"] },
      { name: "Southeast Asian Food", words: ["Som tam", "Rendang", "Adobo", "Pho", "Satay", "Gado-gado", "Beef laab"] },
      { name: "Rock Bands", words: ["Nirvana", "Pearl Jam", "Radiohead", "Oasis", "Metallica", "AC/DC", "Green Day"] },
      { name: "Surfboard Types", words: ["Longboard", "Shortboard", "Fish", "Gun", "Funboard", "Mini mal"] },
      { name: "Cello", words: ["Bow", "String", "Deep", "Orchestra"] },
      { name: "Viola", words: ["Alto", "String", "Bow", "Orchestra"] },
      { name: "Violin", words: ["Bow", "String", "Treble", "Chin rest"] },
      { name: "Double bass", words: ["Large", "Deep", "String", "Orchestra"] },
      { name: "Harp", words: ["Strings", "Pluck", "Gold", "Angel"] },
      { name: "Lute", words: ["Medieval", "Pluck", "Pear shaped", "String"] }
    ]
  },
  {
    level: 75,
    categories: [
      { name: "Types of Bridges", words: ["Suspension", "Cable-stayed", "Arch", "Truss", "Beam", "Cantilever", "Moveable", "Pontoon"] },
      { name: "Italian Desserts", words: ["Panna cotta", "Cannoli", "Semifreddo", "Gelato", "Zabaglione", "Sfogliatelle", "Torrone"] },
      { name: "Winter Festivals", words: ["Diwali", "Hanukkah", "Christmas", "Kwanzaa", "Yule", "St Lucia", "Dongzhi"] },
      { name: "Astronomy Objects", words: ["Galaxy", "Star cluster", "Dwarf planet", "Comet", "Asteroid belt", "Oort Cloud"] },
      { name: "Trousseau", words: ["Wedding", "Linen", "Hope chest", "Traditional"] },
      { name: "Loom", words: ["Weave", "Thread", "Wood", "Textile"] },
      { name: "Spindle", words: ["Spinning wheel", "Thread", "Wood", "Pointed"] },
      { name: "Bobbin", words: ["Thread", "Sewing", "Spool", "Lace"] },
      { name: "Thimble", words: ["Sewing", "Finger", "Metal", "Protect"] },
      { name: "Darning", words: ["Sock", "Repair", "Needle", "Stitch"] }
    ]
  },
  {
    level: 76,
    categories: [
      { name: "Latin American Music", words: ["Salsa", "Bossa nova", "Cumbia", "Reggaeton", "Merengue", "Tango", "Samba", "Mariachi"] },
      { name: "Architectural Wonders", words: ["Burj Khalifa", "Sydney Opera", "Empire State", "Guggenheim Bilbao", "Shard", "Lotus Temple"] },
      { name: "Soils", words: ["Clay", "Sandy", "Loam", "Silt", "Peat", "Chalk", "Laterite"] },
      { name: "Writing Styles", words: ["Cursive", "Print", "Calligraphy", "Shorthand", "Braille", "Italic"] },
      { name: "Quill pen", words: ["Feather", "Ink", "Medieval", "Write"] },
      { name: "Calligraphy", words: ["Art", "Brush", "Ink", "Beautiful"] },
      { name: "Ink well", words: ["Dip", "Glass", "Desk", "Quill"] },
      { name: "Manuscript", words: ["Old", "Handwritten", "Monk", "Scroll"] },
      { name: "Illuminated", words: ["Gold", "Medieval", "Decorated", "Book"] },
      { name: "Codex", words: ["Ancient", "Book", "Pages", "Manuscript"] }
    ]
  },
  {
    level: 77,
    categories: [
      { name: "Types of Chocolate", words: ["Praline", "Ganache", "Truffle", "Nougat", "Marzipan", "Fondant", "Toffee", "Fudge"] },
      { name: "Ballet Positions", words: ["First position", "Second position", "Third", "Fourth", "Fifth", "Croisé", "Écarté"] },
      { name: "African Music", words: ["Afrobeat", "Highlife", "Jùjú", "Mbaqanga", "Makossa", "Bongo flava", "Soukous"] },
      { name: "Pottery Types", words: ["Earthenware", "Stoneware", "Porcelain", "Terracotta", "Celadon", "Majolica"] },
      { name: "Kiln", words: ["Fire", "Pottery", "Clay", "Heat"] },
      { name: "Glaze", words: ["Pottery", "Shiny", "Color", "Fire"] },
      { name: "Throw", words: ["Wheel", "Clay", "Pottery", "Spin"] },
      { name: "Bisque", words: ["First fire", "Pottery", "Unglazed", "White"] },
      { name: "Slip", words: ["Liquid clay", "Join", "Pottery", "Decoration"] },
      { name: "Coil", words: ["Clay", "Build", "Pottery", "Roll"] }
    ]
  },
  {
    level: 78,
    categories: [
      { name: "Oceans Zones", words: ["Sunlight zone", "Twilight zone", "Midnight zone", "Abyssal zone", "Hadal zone"] },
      { name: "Types of Beer", words: ["Pilsner", "Hefeweizen", "Dunkel", "Gose", "Kölsch", "Altbier", "Märzen", "Bock"] },
      { name: "Human Emotions Advanced", words: ["Schadenfreude", "Saudade", "Hygge", "Lagom", "Wabi-sabi", "Ikigai"] },
      { name: "Martial Arts Techniques", words: ["Sweep", "Submission", "Takedown", "Guard", "Mount", "Clinch", "Throw"] },
      { name: "Abyss", words: ["Deep", "Dark", "Ocean", "Bottomless"] },
      { name: "Trench", words: ["Mariana", "Deep", "Ocean", "War"] },
      { name: "Seamount", words: ["Underwater", "Mountain", "Volcanic", "Ocean"] },
      { name: "Atoll ring", words: ["Coral", "Lagoon", "Circle", "Island"] },
      { name: "Shelf", words: ["Continental", "Shallow", "Sea", "Edge"] },
      { name: "Slope", words: ["Continental", "Steep", "Descent", "Ocean"] }
    ]
  },
  {
    level: 79,
    categories: [
      { name: "Medieval Occupations", words: ["Blacksmith", "Miller", "Cooper", "Tanner", "Fletcher", "Wheelwright", "Chandler", "Thatcher"] },
      { name: "Types of Wine", words: ["Chardonnay", "Pinot Noir", "Cabernet", "Merlot", "Riesling", "Sauvignon Blanc", "Shiraz"] },
      { name: "Butterflies of Europe", words: ["Red admiral", "Brimstone", "Orange tip", "Speckled wood", "Small blue", "Hairstreak"] },
      { name: "Constellations Famous", words: ["Orion", "Big Dipper", "Cassiopeia", "Southern Cross", "Scorpius", "Virgo"] },
      { name: "Forge", words: ["Fire", "Smith", "Metal", "Hammer"] },
      { name: "Bellows", words: ["Blow", "Fire", "Air", "Leather"] },
      { name: "Tongs", words: ["Grip", "Hot", "Sugar", "Metal"] },
      { name: "Anvil", words: ["Strike", "Iron", "Black", "Heavy"] },
      { name: "Chisel", words: ["Carve", "Wood", "Stone", "Cut"] },
      { name: "Lathe", words: ["Turn", "Wood", "Metal", "Shape"] }
    ]
  },
  {
    level: 80,
    categories: [
      { name: "Phobias Advanced", words: ["Trypophobia", "Somniphobia", "Arithmophobia", "Chromophobia", "Ablutophobia", "Ergophobia"] },
      { name: "Japanese Terms", words: ["Kaizen", "Ikigai", "Wabi-sabi", "Mono no aware", "Kintsugi", "Shinrin-yoku", "Hanami"] },
      { name: "South American Animals", words: ["Puma", "Anaconda", "Piranha", "Vicuña", "Tapir", "Capybara", "Armadillo"] },
      { name: "Modern Art", words: ["Installation", "Performance", "Conceptual", "Land art", "Video art", "Street art", "Digital art"] },
      { name: "Kintsugi", words: ["Gold", "Repair", "Japanese", "Pottery"] },
      { name: "Origami", words: ["Fold", "Paper", "Japanese", "Crane"] },
      { name: "Ikebana", words: ["Flower", "Arrange", "Japanese", "Art"] },
      { name: "Washi", words: ["Paper", "Japanese", "Handmade", "Tape"] },
      { name: "Noren", words: ["Curtain", "Japanese", "Fabric", "Doorway"] },
      { name: "Furoshiki", words: ["Wrap", "Japanese", "Cloth", "Gift"] }
    ]
  },
  {
    level: 81,
    categories: [
      { name: "Economic Terms", words: ["GDP", "Inflation", "Deflation", "Recession", "Stagflation", "Unemployment", "Trade deficit"] },
      { name: "Fungi", words: ["Truffle", "Yeast", "Mold", "Mycelium", "Spore", "Lichen", "Fairy ring"] },
      { name: "Literary Devices", words: ["Metaphor", "Simile", "Allegory", "Irony", "Alliteration", "Hyperbole", "Oxymoron"] },
      { name: "Historical Periods", words: ["Bronze Age", "Iron Age", "Dark Ages", "Renaissance", "Enlightenment", "Industrial Age"] },
      { name: "Bronze", words: ["Age", "Statue", "Medal", "Alloy"] },
      { name: "Iron", words: ["Age", "Ore", "Cast", "Wrought"] },
      { name: "Copper", words: ["Mine", "Green", "Wire", "Roof"] },
      { name: "Tin", words: ["Can", "Mine", "Solder", "Plate"] },
      { name: "Lead", words: ["Heavy", "Pipe", "Mine", "Grey"] },
      { name: "Zinc", words: ["Galvanise", "White", "Mine", "Coat"] }
    ]
  },
  {
    level: 82,
    categories: [
      { name: "Types of Music Festivals", words: ["Glastonbury", "Coachella", "Burning Man", "Tomorrowland", "Lollapalooza", "Bonnaroo", "Ultra"] },
      { name: "Indian Spices", words: ["Fenugreek", "Asafoetida", "Ajwain", "Kalonji", "Amchur", "Chaat masala", "Panchphoron"] },
      { name: "Types of Poetry", words: ["Sonnet", "Haiku", "Limerick", "Ode", "Elegy", "Epic", "Ballad", "Villanelle"] },
      { name: "Garden Flowers", words: ["Hollyhock", "Foxglove", "Delphinium", "Lupin", "Echinacea", "Salvia", "Agapanthus"] },
      { name: "Verse", words: ["Poetry", "Bible", "Chorus", "Stanza"] },
      { name: "Stanza", words: ["Verse", "Poem", "Lines", "Group"] },
      { name: "Couplet", words: ["Two lines", "Rhyme", "Poetry", "End"] },
      { name: "Meter", words: ["Rhythm", "Poetry", "Syllable", "Beat"] },
      { name: "Rhyme", words: ["End", "Perfect", "Slant", "Near"] },
      { name: "Prose", words: ["Normal", "Writing", "Not poetry", "Flow"] }
    ]
  },
  {
    level: 83,
    categories: [
      { name: "Technology Terms", words: ["Algorithm", "Machine learning", "Blockchain", "Quantum", "Neural network", "Cloud computing", "API"] },
      { name: "Mediterranean Foods", words: ["Hummus", "Tzatziki", "Dolmades", "Tabbouleh", "Baba ghanoush", "Shakshuka", "Fattoush"] },
      { name: "Types of Cheese Rinds", words: ["Natural", "Washed", "Bloomy", "Cloth bound", "Wax", "Smoked"] },
      { name: "Architecture Terms", words: ["Rotunda", "Apse", "Nave", "Transept", "Clerestory", "Ambulatory"] },
      { name: "Server", words: ["Computer", "Restaurant", "File", "Web"] },
      { name: "Router", words: ["Network", "Internet", "Signal", "Wi-Fi"] },
      { name: "Firewall", words: ["Security", "Network", "Block", "Protection"] },
      { name: "Cache", words: ["Memory", "Web", "Store", "Fast"] },
      { name: "Protocol", words: ["Network", "Rules", "HTTP", "Handshake"] },
      { name: "Bandwidth", words: ["Speed", "Internet", "Wide", "Data"] }
    ]
  },
  {
    level: 84,
    categories: [
      { name: "Philosophy Concepts", words: ["Dialectic", "Empiricism", "Rationalism", "Determinism", "Nihilism", "Stoicism", "Epicureanism"] },
      { name: "Cocktail Flavors", words: ["Bitter", "Sweet", "Sour", "Savory", "Umami", "Herbaceous", "Smoky", "Floral"] },
      { name: "Climate Zones", words: ["Tropical", "Arid", "Semi-arid", "Mediterranean", "Temperate", "Subarctic", "Tundra"] },
      { name: "Soccer Formations", words: ["4-4-2", "4-3-3", "3-5-2", "4-2-3-1", "5-3-2", "3-4-3"] },
      { name: "Stoic", words: ["Calm", "Greek", "Reason", "Philosophy"] },
      { name: "Epicurean", words: ["Pleasure", "Simple", "Greek", "Life"] },
      { name: "Cynic", words: ["Virtue", "Diogenes", "Simple life", "Greek"] },
      { name: "Platonic", words: ["Ideas", "Ideal", "Plato", "Forms"] },
      { name: "Aristotelian", words: ["Logic", "Reason", "Ethics", "Aristotle"] },
      { name: "Socratic", words: ["Question", "Method", "Wisdom", "Dialogue"] }
    ]
  },
  {
    level: 85,
    categories: [
      { name: "Musical Periods", words: ["Baroque", "Classical", "Romantic", "Impressionist", "Modernist", "Contemporary", "Medieval"] },
      { name: "Global Street Food", words: ["Döner kebab", "Elote", "Arepas", "Takoyaki", "Falafel", "Churros", "Banh mi"] },
      { name: "Types of Novels", words: ["Gothic", "Epistolary", "Picaresque", "Bildungsroman", "Dystopian", "Utopian", "Metafiction"] },
      { name: "Sailing Knots", words: ["Bowline", "Cleat hitch", "Sheet bend", "Reef knot", "Clove hitch", "Figure eight"] },
      { name: "Knot", words: ["Tie", "Sailor", "Hair", "Rate"] },
      { name: "Splice", words: ["Rope", "Join", "Tuck", "Eye"] },
      { name: "Lash", words: ["Rope", "Tie", "Secure", "Eyelash"] },
      { name: "Hitch", words: ["Knot", "Ride", "Lift", "Attach"] },
      { name: "Belay", words: ["Rope", "Climb", "Anchor", "Secure"] },
      { name: "Rappel", words: ["Descend", "Rope", "Cliff", "Control"] }
    ]
  },
  {
    level: 86,
    categories: [
      { name: "Indigenous Cultures", words: ["Inuit", "Maori", "Aboriginal", "Navajo", "Zulu", "Maya", "Inca", "Aztec"] },
      { name: "Types of Noodles", words: ["Udon", "Soba", "Ramen", "Pad see ew", "Lo mein", "Laksa noodle", "Rice vermicelli", "Glass noodles"] },
      { name: "Constellations Southern", words: ["Crux", "Centaurus", "Carina", "Vela", "Puppis", "Hydra", "Lupus"] },
      { name: "Scientific Methods", words: ["Hypothesis", "Variable", "Control", "Observation", "Data", "Conclusion"] },
      { name: "Totem", words: ["Pole", "Animal", "Symbol", "Native"] },
      { name: "Dreamtime", words: ["Aboriginal", "Story", "Spirit", "Land"] },
      { name: "Haka", words: ["Maori", "War dance", "New Zealand", "Rugby"] },
      { name: "Koru", words: ["Fern", "Maori", "Spiral", "Symbol"] },
      { name: "Moko", words: ["Tattoo", "Maori", "Face", "Pattern"] },
      { name: "Tā moko", words: ["Maori", "Traditional", "Tattoo", "Story"] }
    ]
  },
  {
    level: 87,
    categories: [
      { name: "Types of Clouds", words: ["Stratus", "Cumulus", "Cirrus", "Nimbostratus", "Cumulonimbus", "Altostratus", "Cirrostratus"] },
      { name: "Musical Instruments String", words: ["Sitar", "Koto", "Oud", "Balalaika", "Dulcimer", "Zither", "Mandolin"] },
      { name: "Greek Letters", words: ["Alpha", "Beta", "Gamma", "Delta", "Epsilon", "Zeta", "Eta", "Theta"] },
      { name: "Extreme Environments", words: ["Hadal zone", "Thermal vent", "Polar ice", "Hot desert", "Dead zone", "Karst cave"] },
      { name: "Alpha", words: ["First", "Leader", "Greek", "Wolf"] },
      { name: "Beta", words: ["Second", "Test", "Greek", "Version"] },
      { name: "Gamma", words: ["Ray", "Third", "Greek", "Radiation"] },
      { name: "Delta", words: ["River", "Greek", "Change", "Fourth"] },
      { name: "Omega", words: ["Last", "Watch", "Greek", "End"] },
      { name: "Sigma", words: ["Sum", "Greek", "Letter", "Standard deviation"] }
    ]
  },
  {
    level: 88,
    categories: [
      { name: "Empires of History", words: ["Roman", "Ottoman", "Mongol", "British", "Persian", "Chinese", "Byzantine", "Mughal"] },
      { name: "Types of Curry", words: ["Tikka masala", "Vindaloo", "Korma", "Jalfrezi", "Balti", "Dhansak", "Dopiaza", "Pasanda"] },
      { name: "Mathematics Terms", words: ["Theorem", "Axiom", "Proof", "Lemma", "Corollary", "Conjecture", "Variable"] },
      { name: "Ocean Currents", words: ["Gulf Stream", "Kuroshio", "Humboldt", "Benguela", "Antarctic Circumpolar", "Agulhas"] },
      { name: "Axiom", words: ["Truth", "Math", "Self-evident", "Base"] },
      { name: "Theorem", words: ["Proof", "Math", "Statement", "Pythagorean"] },
      { name: "Variable", words: ["Unknown", "X", "Algebra", "Change"] },
      { name: "Coefficient", words: ["Number", "Multiply", "Front", "Variable"] },
      { name: "Exponent", words: ["Power", "Raised", "Square", "Cube"] },
      { name: "Logarithm", words: ["Log", "Inverse", "Power", "Base"] }
    ]
  },
  {
    level: 89,
    categories: [
      { name: "Coastal Landforms", words: ["Headland", "Bay", "Spit", "Tombolo", "Stack", "Stump", "Cave", "Arch"] },
      { name: "Types of Ham", words: ["Prosciutto", "Serrano", "Jamón ibérico", "Parma", "Black Forest", "Bayonne", "Virginia"] },
      { name: "Philosophical Schools", words: ["Existentialism", "Pragmatism", "Phenomenology", "Structuralism", "Hermeneutics"] },
      { name: "Contemporary Music", words: ["Indie", "EDM", "K-pop", "Afropop", "Lo-fi", "Hyperpop", "Bedroom pop"] },
      { name: "Erosion", words: ["Water", "Wind", "Slow", "Wear"] },
      { name: "Deposition", words: ["Sediment", "Build", "River", "Delta"] },
      { name: "Weathering", words: ["Chemical", "Physical", "Rock", "Break"] },
      { name: "Abrasion", words: ["Sand", "Wear", "Scratch", "Smooth"] },
      { name: "Attrition", words: ["Rounding", "Collision", "Pebble", "Reduce"] },
      { name: "Hydraulic", words: ["Water", "Power", "Pressure", "Force"] }
    ]
  },
  {
    level: 90,
    categories: [
      { name: "Types of Meditation", words: ["Breath focus", "Body scan", "Mantra", "Visualization", "Walking", "Loving-kindness", "Chakra"] },
      { name: "Architectural Orders", words: ["Doric", "Ionic", "Corinthian", "Composite", "Tuscan"] },
      { name: "Historical Treaties", words: ["Versailles", "Westphalia", "Utrecht", "Vienna", "Paris", "Ghent", "Tordesillas"] },
      { name: "Noodles Global", words: ["Somen", "Shirataki", "Jajangmyeon", "Kalguksu", "Biang biang", "Knife-cut", "Pulled"] },
      { name: "Ionic", words: ["Scroll", "Column", "Greek", "Capital"] },
      { name: "Doric", words: ["Plain", "Column", "Greek", "Sturdy"] },
      { name: "Corinthian", words: ["Ornate", "Column", "Acanthus", "Greek"] },
      { name: "Capital", words: ["Column top", "City", "Letter", "Money"] },
      { name: "Entablature", words: ["Beam", "Column top", "Architecture", "Classical"] },
      { name: "Pediment", words: ["Triangle", "Temple", "Front", "Gable"] }
    ]
  },
  {
    level: 91,
    categories: [
      { name: "Types of Government", words: ["Democracy", "Monarchy", "Republic", "Oligarchy", "Theocracy", "Dictatorship", "Anarchy"] },
      { name: "Spices of India", words: ["Coriander", "Cumin", "Mustard seed", "Curry leaf", "Turmeric", "Red chili", "Black pepper"] },
      { name: "Dances of the World", words: ["Bhangra", "Capoeira", "Hula", "Polka", "Hora", "Tarantella", "Saman"] },
      { name: "Types of Columns", words: ["Freestanding", "Engaged", "Pilaster", "Clustered", "Caryatid", "Atlante"] },
      { name: "Democracy", words: ["Vote", "People", "Rights", "Election"] },
      { name: "Monarchy", words: ["King", "Queen", "Hereditary", "Crown"] },
      { name: "Republic", words: ["President", "Elected", "Constitution", "Citizens"] },
      { name: "Oligarchy", words: ["Few", "Powerful", "Elite", "Rule"] },
      { name: "Theocracy", words: ["God", "Religion", "Divine", "Priest"] },
      { name: "Anarchy", words: ["No rules", "Chaos", "Free", "Punk"] }
    ]
  },
  {
    level: 92,
    categories: [
      { name: "Art Materials", words: ["Acrylic", "Gouache", "Tempera", "Encaustic", "Fresco", "Ink", "Charcoal", "Pastel"] },
      { name: "Coffee Drinks", words: ["Affogato", "Ristretto", "Cortado", "Macchiato", "Flat white", "Lungo", "Doppio"] },
      { name: "Types of Fishing", words: ["Fly fishing", "Ice fishing", "Deep sea", "Trolling", "Spearfishing", "Net", "Crab pot"] },
      { name: "Economic Systems", words: ["Capitalism", "Socialism", "Communism", "Mixed economy", "Feudalism", "Mercantilism"] },
      { name: "Canvas", words: ["Paint", "Stretch", "Art", "White"] },
      { name: "Easel", words: ["Stand", "Paint", "Art", "Hold"] },
      { name: "Palette", words: ["Mix", "Colors", "Art", "Thumb"] },
      { name: "Pigment", words: ["Color", "Paint", "Natural", "Mineral"] },
      { name: "Varnish", words: ["Finish", "Protect", "Shiny", "Paint"] },
      { name: "Gesso", words: ["Primer", "White", "Canvas", "Base"] }
    ]
  },
  {
    level: 93,
    categories: [
      { name: "Endangered Plants", words: ["Corpse flower", "Ghost orchid", "Snowdrop", "Western lily", "Dragon blood tree", "Franklin tree"] },
      { name: "Types of Sushi", words: ["Temaki", "Chirashi", "Oshizushi", "Inari", "Omakase", "Futomaki", "Hosomaki"] },
      { name: "Mountain Ranges", words: ["Alps", "Rockies", "Andes", "Himalayas", "Caucasus", "Urals", "Appalachians", "Atlas"] },
      { name: "Historical Figures Female", words: ["Cleopatra", "Boudicca", "Joan of Arc", "Catherine the Great", "Hypatia", "Wu Zetian"] },
      { name: "Glacier", words: ["Ice", "Slow", "Carve", "Melt"] },
      { name: "Moraine", words: ["Debris", "Glacier", "Ridge", "Ice left"] },
      { name: "Cirque", words: ["Bowl", "Glacier", "Mountain", "Erosion"] },
      { name: "Tarn", words: ["Lake", "Mountain", "Glacial", "Cold"] },
      { name: "Arête", words: ["Ridge", "Sharp", "Mountain", "Glacial"] },
      { name: "Horn", words: ["Mountain peak", "Sharp", "Matterhorn", "Glacial"] }
    ]
  },
  {
    level: 94,
    categories: [
      { name: "Types of Pasta Sauces", words: ["Arrabbiata", "Amatriciana", "Cacio e pepe", "Carbonara", "Norma", "Bolognese", "Puttanesca"] },
      { name: "Classic Games", words: ["Pac-Man", "Tetris", "Space Invaders", "Donkey Kong", "Pong", "Asteroids", "Frogger"] },
      { name: "Psychology Terms", words: ["Projection", "Transference", "Repression", "Sublimation", "Regression", "Denial", "Rationalization"] },
      { name: "Types of Knives", words: ["Chef knife", "Paring knife", "Bread knife", "Boning", "Fillet", "Nakiri", "Santoku"] },
      { name: "Ladle", words: ["Soup", "Scoop", "Kitchen", "Pour"] },
      { name: "Spatula", words: ["Flip", "Turner", "Scraper", "Rubber"] },
      { name: "Whisk", words: ["Eggs", "Cream", "Beat", "Wire"] },
      { name: "Tongs", words: ["Grip", "Salad", "Barbecue", "Turn"] },
      { name: "Colander", words: ["Drain", "Pasta", "Holes", "Rinse"] },
      { name: "Mandoline", words: ["Slice", "Thin", "Careful", "Julienne"] }
    ]
  },
  {
    level: 95,
    categories: [
      { name: "Gems and Minerals", words: ["Lapis lazuli", "Malachite", "Azurite", "Tiger's eye", "Moonstone", "Labradorite", "Sunstone"] },
      { name: "Types of Runs", words: ["Sprint", "Marathon", "Relay", "Hurdles", "Steeplechase", "Cross country", "Ultra"] },
      { name: "Middle Eastern Food", words: ["Shawarma", "Kibbeh", "Mansaf", "Fatteh", "Muhallabia", "Knafeh", "Ma'amoul"] },
      { name: "Cloud Formations", words: ["Lenticular", "Mammatus", "Noctilucent", "Iridescent", "Pileus", "Asperitas"] },
      { name: "Opal", words: ["Fire", "Rainbow", "Gem", "October"] },
      { name: "Pearl", words: ["Oyster", "White", "Necklace", "June"] },
      { name: "Amber", words: ["Fossil", "Yellow", "Tree resin", "Insect trapped"] },
      { name: "Jet", words: ["Black", "Gem", "Fossil wood", "Victorian"] },
      { name: "Coral gem", words: ["Red", "Sea", "Gem", "Carve"] },
      { name: "Garnet", words: ["Red", "Gem", "January", "Ring"] }
    ]
  },
  {
    level: 96,
    categories: [
      { name: "Scientific Theories", words: ["Evolution", "Relativity", "Big Bang", "Plate tectonics", "Germ theory", "Quantum mechanics", "Heliocentric"] },
      { name: "Types of Wine Glasses", words: ["Bordeaux", "Burgundy", "Champagne flute", "Decanter", "Coupe", "Port glass", "Riesling"] },
      { name: "Global Desserts", words: ["Baklava", "Mochi", "Gulab jamun", "Churros", "Stroopwafel", "Loukoumades", "Klepon"] },
      { name: "Architecture of East Asia", words: ["Pagoda", "Torii", "Hanok", "Riad", "Ger", "Siheyuan", "Machiya"] },
      { name: "Relativity", words: ["Einstein", "Space-time", "Light speed", "E=mc²"] },
      { name: "Evolution", words: ["Darwin", "Natural selection", "Species", "Adapt"] },
      { name: "Heliocentric", words: ["Sun center", "Copernicus", "Planets orbit", "Solar"] },
      { name: "Gravity", words: ["Newton", "Pull", "Mass", "Orbit"] },
      { name: "Germ", words: ["Pasteur", "Bacteria", "Disease", "Microscope"] },
      { name: "Quantum", words: ["Particle", "Wave", "Uncertainty", "Bohr"] }
    ]
  },
  {
    level: 97,
    categories: [
      { name: "Types of Dumplings", words: ["Pierogi", "Momo", "Har gow", "Xiao long bao", "Mandu", "Khinkali", "Pelmeni", "Potsticker"] },
      { name: "Ancient Texts", words: ["Iliad", "Odyssey", "Mahabharata", "Ramayana", "Gilgamesh", "Vedas", "Torah", "Upanishads"] },
      { name: "Garden Tools", words: ["Pruning shears", "Cultivator", "Dibber", "Kneeler", "Bulb planter", "Weeder", "Trowel"] },
      { name: "Tropical Birds", words: ["Macaw", "Cockatoo", "Lorikeet", "Resplendent quetzal", "Bird of paradise", "Hornbill"] },
      { name: "Trowel", words: ["Garden", "Dig", "Small spade", "Soil"] },
      { name: "Hoe", words: ["Weed", "Row", "Garden", "Push-pull"] },
      { name: "Rake", words: ["Leaves", "Garden", "Comb", "Level"] },
      { name: "Fork", words: ["Garden", "Dig", "Loosen", "Prongs"] },
      { name: "Spade", words: ["Dig", "Heavy", "Square", "Garden"] },
      { name: "Secateurs", words: ["Cut", "Pruning", "Sharp", "Spring"] }
    ]
  },
  {
    level: 98,
    categories: [
      { name: "Historical Revolutions", words: ["French", "American", "Russian", "Industrial", "Cuban", "Iranian", "Haitian", "Chinese"] },
      { name: "Types of Coffee Beans", words: ["Arabica", "Robusta", "Liberica", "Excelsa", "Geisha", "Kona", "Blue Mountain"] },
      { name: "Architectural Periods", words: ["Romanesque", "Gothic", "Renaissance", "Baroque", "Neoclassical", "Art Nouveau", "Brutalist"] },
      { name: "Social Media", words: ["Algorithm", "Trending", "Engagement", "Viral", "Influencer", "Hashtag", "Feed"] },
      { name: "Brutalist", words: ["Concrete", "Raw", "Bold", "Modern"] },
      { name: "Art Nouveau", words: ["Organic", "Flowing", "Nature", "Curving"] },
      { name: "Baroque", words: ["Ornate", "Dramatic", "Light", "Shadow"] },
      { name: "Gothic", words: ["Pointed arch", "Dark", "Medieval", "Gargoyle"] },
      { name: "Romanesque", words: ["Round arch", "Heavy", "Simple", "Medieval"] },
      { name: "Neoclassical", words: ["Greek revival", "Column", "Symmetry", "Formal"] }
    ]
  },
  {
    level: 99,
    categories: [
      { name: "Biomes", words: ["Tropical rainforest", "Savanna", "Desert", "Temperate forest", "Boreal", "Tundra", "Wetland", "Coral reef"] },
      { name: "Types of Cheese Processes", words: ["Aged", "Washed rind", "Fresh", "Pressed", "Brined", "Smoked", "Blue veined"] },
      { name: "Psychological Theories", words: ["Behaviorism", "Cognitivism", "Humanistic", "Psychoanalytic", "Gestalt", "Constructivism"] },
      { name: "East African Music", words: ["Benga", "Taarab", "Afrobeats", "Genge", "Singeli", "Coupé-décalé", "Ndombolo"] },
      { name: "Biome", words: ["Ecosystem", "Climate", "Plants", "Animals"] },
      { name: "Savanna", words: ["Grass", "Africa", "Dry", "Lions"] },
      { name: "Tundra", words: ["Frozen", "Arctic", "Permafrost", "Cold"] },
      { name: "Wetland", words: ["Marsh", "Swamp", "Water", "Reeds"] },
      { name: "Taiga", words: ["Pine", "Russia", "Cold", "Forest"] },
      { name: "Steppe", words: ["Grass", "Dry", "Russia", "Flat"] }
    ]
  },
  {
    level: 100,
    categories: [
      { name: "Human History Milestones", words: ["Fire", "Wheel", "Writing", "Printing press", "Steam engine", "Electricity", "Internet", "Space travel"] },
      { name: "Luxury Brands", words: ["Hermès", "Chanel", "Louis Vuitton", "Rolex", "Cartier", "Bulgari", "Dior", "Burberry"] },
      { name: "Philosophical Questions", words: ["What is real", "Why do we exist", "What is good", "What is truth", "What is beauty", "What is justice"] },
      { name: "Legendary Musicians", words: ["Bach", "Mozart", "Beethoven", "Hendrix", "Miles Davis", "Coltrane", "Billie Holiday"] },
      { name: "Milestone", words: ["Achievement", "Marker", "Celebrate", "Journey"] },
      { name: "Legacy", words: ["History", "Remember", "Impact", "Leave behind"] },
      { name: "Discovery", words: ["New", "Explore", "Find", "Uncover"] },
      { name: "Innovation", words: ["New idea", "Create", "Technology", "Change"] },
      { name: "Progress", words: ["Move forward", "Better", "Develop", "Grow"] },
      { name: "Journey", words: ["Travel", "Path", "Experience", "Explore"] }
    ]
  }
];
