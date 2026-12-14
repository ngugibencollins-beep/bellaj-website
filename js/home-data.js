// ==========================================
// BELLAJ GLOBAL AGENCY - HOME PAGE CONTENT
// The words you edit most for the recruitment home page.
// The study abroad page has its own file: js/data.js
// ==========================================
window.BELLAJ = {
  // Places the globe's routes fly to. They have no names on purpose: the client
  // has not told us which countries they recruit for. Add a city name to show a label.
  countries: [
    [-0.13, 51.51], [55.27, 25.2], [-79.38, 43.65], [13.4, 52.52], [151.21, -33.87], [3.38, 6.52], [28.05, -26.2],
  ].map((coords) => ({ city: "", coords })),

  // The 8 job areas and their roles, from the client's document (15 Dec 2026)
  trades: [
    { id: "construction", name: "Construction and skilled trades", alt: "Electrician in a yellow hard hat fixing a power meter",
      roles: ["General construction worker", "Mason or bricklayer", "Carpenter", "Welder", "Electrician", "Plumber", "Painter", "Tiler", "Steel fixer", "Heavy equipment operator"] },
    { id: "hospitality", name: "Hospitality and catering", alt: "Baker's hands filling a piping bag",
      roles: ["Chef or cook", "Baker", "Waiter or waitress", "Kitchen assistant", "Housekeeping staff", "Hotel supervisor", "Barista", "Steward"] },
    { id: "drivers", name: "Drivers and transport", alt: "Driver standing beside a red truck",
      roles: ["Heavy truck driver", "Bus driver", "Delivery driver", "Forklift operator", "Personal or company driver", "Logistics and transport assistant"] },
    { id: "factory", name: "Manufacturing and factory", alt: "Worker in green overalls climbing a ladder in a plant",
      roles: ["Production operator", "Machine operator", "Assembly line worker", "Packaging staff", "Food processing worker", "Factory general worker", "Quality control assistant"] },
    { id: "warehouse", name: "Warehouse and logistics", alt: "Workers walking through a large warehouse",
      roles: ["Warehouse operative", "Picker or packer", "Storekeeper", "Loading and unloading staff", "Inventory assistant", "Forklift operator"] },
    { id: "farm", name: "Farming and food production", alt: "Farm worker in a wide hat",
      roles: ["Farm worker", "Greenhouse worker", "Fruit and vegetable picker", "Livestock worker", "Food processing worker", "Agricultural machine operator"] },
    { id: "cleaning", name: "Cleaning and facilities", alt: "Hotel cleaner with a housekeeping cart",
      roles: ["Cleaner", "Housekeeper", "Facility assistant", "Laundry attendant", "Maintenance assistant"] },
    { id: "care", name: "Care and support", alt: "Care worker in blue scrubs with a patient",
      roles: ["Care assistant", "Healthcare support worker", "Elderly care worker", "Home support worker"] },
  ],

  // Other words people type, so the search still finds the right job
  also: {
    "fundi": ["Mason or bricklayer", "Carpenter", "Electrician", "Plumber"], "mjengo": ["General construction worker", "Mason or bricklayer"],
    "dereva": ["Heavy truck driver", "Bus driver", "Delivery driver", "Personal or company driver"], "lorry": ["Heavy truck driver"],
    "mpishi": ["Chef or cook", "Kitchen assistant"], "nurse": ["Care assistant", "Healthcare support worker", "Elderly care worker"], "caregiver": ["Care assistant", "Elderly care worker", "Home support worker"],
    "carer": ["Care assistant", "Elderly care worker", "Home support worker"], "nanny": ["Home support worker"], "house help": ["Housekeeper", "Home support worker"], "househelp": ["Housekeeper", "Home support worker"],
    "stima": ["Electrician"], "wiring": ["Electrician"], "store": ["Storekeeper"], "shamba": ["Farm worker", "Greenhouse worker"], "farmer": ["Farm worker", "Greenhouse worker", "Livestock worker"],
    "excavator": ["Heavy equipment operator"], "crane": ["Heavy equipment operator"], "tractor": ["Agricultural machine operator"], "laundry": ["Laundry attendant"], "hotel": ["Hotel supervisor", "Housekeeping staff", "Waiter or waitress", "Steward"],
  },

  faq: [
    ["What kinds of jobs do you recruit for?", "Construction, hospitality, driving, factory work, warehouses, farming, cleaning and care. We also recruit senior managers, specialists, and staff for schools and universities. Jobs can be in Kenya or abroad."],
    ["Can you guarantee me a job?", "No, and be careful with anyone who does. The employer makes the final choice. What we do is check your skills, match you to suitable openings and help you apply well."],
    ["Which documents should I have ready?", "Your national ID, your certificates, and contacts of people you have worked for. A CV helps, but we can talk without one. For work abroad you also need a valid passport, and most employers ask for a Certificate of Good Conduct."],
    ["What will it cost me?", "Ask us before you pay for anything. We will tell you about any cost and what it is for, so you can decide with your family first."],
    ["I have skills but no certificate. Can I still apply?", "Yes, talk to us. Some employers accept experience, others need papers. Tell us what you do and how long you have done it, and we will tell you where you stand."],
    ["I am an employer. How do we start?", "Send us the role, how many people you need, where the job is and when it starts. We then look for candidates, screen them and introduce the ones who fit."],
    ["Where is your office?", "Luther Plaza, Ground Floor, Nyerere Road, Nairobi. Call 0717 741 400 before you come and we will be ready to meet you."],
  ],

  chatTopics: [
    { label: "I am looking for work in Kenya", msg: "Hello Bellaj, I am looking for work in Kenya. My skill is: " },
    { label: "I want to work abroad", msg: "Hello Bellaj, I want to work abroad. My skill is: " },
    { label: "I want to hire workers", msg: "Hello Bellaj, I am an employer. I need to hire: " },
    { label: "I need a senior manager or specialist", msg: "Hello Bellaj, we are looking for a senior or specialist person for this position: " },
    { label: "Help with my documents", msg: "Hello Bellaj, please tell me which documents I need to apply for work." },
    { label: "I want to study abroad", msg: "Hello Bellaj, I would like to study abroad. Please advise me." },
  ],
};
