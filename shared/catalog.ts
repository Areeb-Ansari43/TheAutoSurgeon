export const business = {
  name: "The Auto Surgeon",
  phone: "07767 909397",
  tel: "tel:07767909397",
  whatsapp: "https://wa.me/447767909397",
  email: "admin@theautosurgeon.co.uk",
  address: "Unit 3 Squirrels Trading Estate, Viveash Close, Hayes UB3 4RZ",
  maps: "https://www.google.com/maps/search/?api=1&query=Unit+3+Squirrels+Trading+Estate+Viveash+Close+Hayes+UB3+4RZ",
  payment: "We accept all types of payment, whichever is easiest for you.",
};

/** Official social profiles. Used in the UI and as schema.org `sameAs`. */
export const socials = [
  {
    id: "tiktok",
    name: "TikTok",
    handle: "@theautosurgeon",
    url: "https://www.tiktok.com/@theautosurgeon",
    blurb: "Short repair videos and quick car-care tips from the workshop.",
  },
  {
    id: "instagram",
    name: "Instagram",
    handle: "@theautosurgeon.uk",
    url: "https://www.instagram.com/theautosurgeon.uk/",
    blurb: "Reels and photos of the cars and repairs in our Hayes workshop.",
  },
  {
    id: "facebook",
    name: "Facebook",
    handle: "The Auto Surgeon",
    url: "https://www.facebook.com/profile.php?id=61595972917406",
    blurb: "Workshop news, Mercedes specialist work and local updates.",
  },
] as const;

export type SocialId = (typeof socials)[number]["id"];

export type Service = {
  slug: string;
  name: string;
  bookingName: string;
  short: string;
  image: string;
  /** Labour price in GBP, or null when the job is quoted after inspection. */
  price: number | null;
  priceLabel: string;
  timing: string;
  tag: string;
  intro: string;
  symptoms: string[];
  includes: string[];
  process: string[];
  faqs: { question: string; answer: string }[];
  /** Optional longer sections rendered under "Our approach". */
  details?: {
    heading: string;
    paragraphs: string[];
    link?: { href: string; label: string };
  }[];
};

export function servicePriceText(service: Pick<Service, "price">) {
  return service.price === null ? "Quoted on inspection" : `£${service.price}`;
}

export const services: Service[] = [
  {
    slug: "tyre-fitting",
    name: "Tyre Fitting",
    bookingName: "Tyre Fitting",
    short:
      "From everyday journeys to performance driving. The right tyres, fitted properly.",
    image: "tyre-dunlop-dark",
    price: 10,
    priceLabel: "Puncture repair from",
    timing: "Time confirmed with your quote",
    tag: "EVERY BUDGET",
    intro:
      "Your tyres are the only part of your car touching the road. We help you choose the right size, load rating and tyre type for your vehicle, then fit and balance them in-house. Choose budget, mid-range, premium, performance or run-flat options.",
    symptoms: [
      "Tread wearing low or unevenly",
      "A slow puncture or repeated pressure loss",
      "Cracks, cuts or a bulge in the sidewall",
      "Vibration after a tyre change",
    ],
    includes: [
      "Tyre size and specification check",
      "Advice on the options for your driving and budget",
      "Professional fitting and wheel balancing",
      "Valve and pressure checks",
      "Puncture assessment where suitable",
    ],
    process: [
      "We inspect your tyre and confirm the correct specification.",
      "You approve the tyre choice and full fitted quote before work begins.",
      "We fit, balance and set pressure to your vehicle's requirements.",
    ],
    faqs: [
      {
        question: "Can every puncture be repaired?",
        answer:
          "No. Repair depends on where the damage is, its size and the tyre's condition. Sidewall damage, bulges and some run-flat damage may need replacement. We inspect first.",
      },
      {
        question: "Does £10 include a new tyre?",
        answer:
          "No. £10 is the starting price for a suitable puncture repair. Replacement tyres are quoted by size, brand and specification.",
      },
    ],
  },
  {
    slug: "wheel-alignment",
    name: "Wheel Alignment",
    bookingName: "Wheel Alignment",
    short:
      "Precision four-wheel alignment. Straighter steering. More life from your tyres.",
    image: "wheel-alignment",
    price: 50,
    priceLabel: "Labour from",
    timing: "Typically around 45 minutes",
    tag: "PRECISION SETUP",
    intro:
      "A pothole, kerb impact or worn suspension can leave your wheels pointing in the wrong direction. Our four-wheel alignment checks your geometry against the vehicle's specification and helps restore predictable handling and even tyre wear.",
    symptoms: [
      "The car pulls to one side",
      "Steering wheel sits off-centre on a straight road",
      "Tyres wear more on one edge",
      "Recent pothole or kerb impact",
    ],
    includes: [
      "Initial tyre and suspension condition checks",
      "Four-wheel geometry measurement",
      "Adjustments within the vehicle's available settings",
      "Steering-centre check",
      "Explanation of any wear or seized components",
    ],
    process: [
      "We check for faults that could prevent a correct alignment.",
      "Wheel geometry is measured against the manufacturer's settings.",
      "We adjust what is available and explain the final result.",
    ],
    faqs: [
      {
        question: "Is alignment the same as balancing?",
        answer:
          "No. Alignment changes wheel angles; balancing corrects weight distribution around a wheel. Vibration and pulling can have different causes, so an inspection helps choose the right work.",
      },
      {
        question: "What if a suspension part is worn?",
        answer:
          "We will explain the fault and quote any necessary repair separately. Worn components may need replacement before the alignment can hold correctly.",
      },
    ],
  },
  {
    slug: "brake-service",
    name: "Brake Service",
    bookingName: "Brake Pads",
    short:
      "Pads, discs and thorough checks. Confidence every time you slow down.",
    image: "hero-orange-caliper",
    price: 30,
    priceLabel: "Labour from",
    timing: "Timing depends on vehicle and work",
    tag: "SAFETY FIRST",
    intro:
      "Brake work starts with understanding the fault, not just replacing parts. We inspect pads and discs, discuss suitable replacements and quote the labour and parts before carrying out the approved work.",
    symptoms: [
      "Squealing or grinding when braking",
      "Vibration through the pedal or steering",
      "A brake warning light",
      "A changed pedal feel or longer stopping distance",
    ],
    includes: [
      "Pad and disc condition inspection",
      "Front or rear pad replacement as quoted",
      "Disc and pad replacement where needed",
      "Checks for uneven wear or related faults",
      "Advice on bedding in new braking components",
    ],
    process: [
      "We inspect the braking system and identify what needs attention.",
      "We confirm the parts and labour quote with you.",
      "Approved components are replaced and the brake operation checked.",
    ],
    faqs: [
      {
        question: "What are the labour prices?",
        answer:
          "Brake pads start at £30 labour. Front discs and pads are £50 labour, and rear discs and pads are £50 labour. Parts are quoted separately.",
      },
      {
        question: "Is it safe to drive with a brake problem?",
        answer:
          "If braking performance changes, the pedal feels abnormal or you hear grinding, stop safely and seek professional advice. Do not rely on an online booking if the vehicle may be unsafe.",
      },
    ],
  },
  {
    slug: "engine-oil",
    name: "Engine Oil Service",
    bookingName: "Engine Oil Service",
    short:
      "Grade-correct oil and filter replacement. Protect what powers your drive.",
    image: "engine-oil-pour",
    price: 30,
    priceLabel: "Labour from",
    timing: "Timing confirmed for your vehicle",
    tag: "ENGINE CARE",
    intro:
      "Fresh oil helps protect the moving parts in your engine. We use the specification suitable for your vehicle rather than a one-grade-fits-all approach, and explain which oil-service option is appropriate before work begins.",
    symptoms: [
      "Oil service is due by time or mileage",
      "A service reminder on the dashboard",
      "Oil level regularly needs checking",
      "An uncertain maintenance history",
    ],
    includes: [
      "Vehicle-specific oil specification check",
      "Engine oil replacement as quoted",
      "Oil filter replacement within the agreed service",
      "Final oil-level check",
      "Explanation of the agreed service scope",
    ],
    process: [
      "We confirm your vehicle and the oil specification it needs.",
      "You receive a quote for labour, oil and filter.",
      "We complete the agreed service and check the final level.",
    ],
    faqs: [
      {
        question: "What does a full oil service include?",
        answer:
          "The original labour prices are £30 for engine oil service and £50 for full oil service. We confirm the exact checks, oil and filter supplied for your vehicle when quoting; this is not automatically a full manufacturer scheduled service.",
      },
      {
        question: "How often should oil be changed?",
        answer:
          "Follow the vehicle manufacturer's time and mileage schedule. Engine type, oil specification and driving conditions can change the interval.",
      },
    ],
  },
  {
    slug: "diagnostics",
    name: "Auto Diagnostics",
    bookingName: "Auto Diagnostics",
    short:
      "Warning light? Find the cause with fault-code scanning and live-data analysis.",
    image: "diagnostics-tablet",
    price: 30,
    priceLabel: "Diagnostic scan from",
    timing: "Depends on the fault investigation",
    tag: "KNOW THE CAUSE",
    intro:
      "A warning light is a starting point, not a diagnosis. We read available fault codes and live data to help identify the problem, discuss any further investigation needed and quote repairs separately.",
    symptoms: [
      "An engine or system warning light",
      "Rough running or hesitation",
      "An intermittent fault",
      "Unexpected loss of power",
    ],
    includes: [
      "OBD-II diagnostic scan where supported",
      "Fault-code reading and explanation",
      "Relevant live-data checks",
      "Advice on next diagnostic steps",
      "Separate quote before approved repairs",
    ],
    process: [
      "Tell us what happened, when it started and which warning appeared.",
      "We scan supported systems and compare the information with your symptoms.",
      "We explain findings and any further testing or repair options.",
    ],
    faqs: [
      {
        question: "Will a scan immediately identify the faulty part?",
        answer:
          "Not always. A code describes a detected condition and may have several causes. Further testing can be needed before a part should be replaced.",
      },
      {
        question: "Should I keep driving with a warning light?",
        answer:
          "Check your handbook. Stop safely for a red warning, overheating, oil-pressure warning or serious change in how the vehicle drives. Contact the workshop or roadside assistance rather than waiting for a booking response.",
      },
    ],
  },
  {
    slug: "tesla-alignment",
    name: "Tesla Specialist",
    bookingName: "Tesla Wheel Alignment",
    short:
      "Tesla wheel alignment, with the right settings and EV-aware workshop care.",
    image: "tesla-wheel",
    price: 60,
    priceLabel: "Alignment labour from",
    timing: "Timing confirmed for your model",
    tag: "EV-AWARE CARE",
    intro:
      "Tesla wheel alignment needs the correct vehicle-specific geometry and appropriate handling. We focus on tyres, steering geometry and the mechanical checks relevant to the alignment—not an unverified promise of high-voltage battery repair.",
    symptoms: [
      "Off-centre steering on a straight road",
      "Uneven tyre wear",
      "A change in handling after an impact",
      "New tyres needing a geometry check",
    ],
    includes: [
      "Tesla model and wheel specification check",
      "Tyre and relevant mechanical condition check",
      "Four-wheel alignment measurement",
      "Adjustment to the applicable settings",
      "Explanation of the results and limitations",
    ],
    process: [
      "We confirm your Tesla model and the reason for the visit.",
      "Tyres and geometry are checked before adjustments.",
      "We align to the applicable settings and discuss the result.",
    ],
    faqs: [
      {
        question: "Do you repair Tesla high-voltage batteries?",
        answer:
          "This website offers Tesla wheel alignment and related tyre or mechanical inquiries. High-voltage battery repairs and manufacturer authorisation are not represented as services here.",
      },
      {
        question: "What does the £60 price cover?",
        answer:
          "Tesla alignment labour starts at £60. Any worn parts or additional work are discussed and quoted separately before you approve them.",
      },
    ],
  },
  {
    slug: "car-servicing",
    name: "Car Servicing",
    bookingName: "Full Oil Service",
    short:
      "Interim and full car servicing in Hayes, matched to your car's schedule, quoted upfront.",
    image: "engine-oil-pour-wide",
    price: 50,
    priceLabel: "Labour from",
    timing: "Time confirmed when quoting",
    tag: "ROUTINE CARE",
    intro:
      "A car service is planned maintenance: fresh oil and filters, plus a set of checks that catch wear before it turns into a breakdown or a failed MOT. We start from your vehicle's own service schedule, agree the scope and the price with you, then carry out the work and explain what we found.",
    symptoms: [
      "A service reminder or spanner symbol on the dashboard",
      "It has been 12 months or your handbook mileage since the last service",
      "You have just bought a used car with an unclear service history",
      "An MOT or a long journey is coming up",
      "Oil looks dark, or the level drops between checks",
      "New noises, vibration or a change in how the car drives",
    ],
    includes: [
      "Vehicle-specific oil and filter specification check",
      "Engine oil and oil filter replacement",
      "Fluid level checks (coolant, brake, screenwash)",
      "Tyre tread, pressure and visible damage check",
      "Brake, steering and suspension visual inspection",
      "Lights, wipers and battery condition check",
      "Further filters, plugs or fluids where quoted",
      "A plain-English summary of anything that needs attention",
    ],
    process: [
      "You tell us the vehicle, mileage and when it was last serviced.",
      "We check the manufacturer's schedule and quote labour, oil and parts.",
      "We complete the agreed service and inspection checks.",
      "We explain what we found, what is urgent and what can wait.",
    ],
    details: [
      {
        heading: "Interim or full service?",
        paragraphs: [
          "An interim service is a lighter visit between full services, typically built around an oil and filter change with safety checks. It suits cars that cover high mileage or do lots of short, stop-start trips around Hayes, Heathrow and the A312.",
          "A full service goes further, following the items your vehicle's schedule lists for that interval, such as air, cabin or fuel filters, spark plugs or fluid changes. Every car's schedule is different, so we confirm exactly what is included in your quote rather than selling a fixed package.",
        ],
      },
      {
        heading: "Servicing and your warranty.",
        paragraphs: [
          "In the UK you do not have to go back to a main dealer to service a car that is still under warranty. What matters is that the work follows the manufacturer's schedule and uses parts and fluids of a matching specification. Check your warranty terms, and keep your invoices as a record of the work.",
        ],
      },
      {
        heading: "A service is not an MOT.",
        paragraphs: [
          "An MOT is a yearly legal test of roadworthiness and emissions for cars over three years old. A service is maintenance to keep the car healthy. Many drivers book a service shortly before the MOT so that worn tyres, brakes, bulbs or wipers are found and sorted in advance.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does a car service cost in Hayes?",
        answer:
          "Our listed labour prices are £30 for an engine oil service and £50 for a full oil service. Oil, filters and any other parts depend on your vehicle and are quoted before work begins, so you know the total in advance.",
      },
      {
        question: "How often should my car be serviced?",
        answer:
          "Most cars are due every 12 months or at a set mileage, whichever comes first, but intervals vary by make, engine and driving style. Your handbook or dashboard service reminder gives the schedule for your vehicle.",
      },
      {
        question: "Do you service hybrids, Teslas and premium cars?",
        answer:
          "We regularly work on Toyota hybrids, Mercedes-Benz and Tesla vehicles, as well as everyday cars. We check the vehicle-specific requirements before quoting. High-voltage battery repairs are not offered.",
      },
      {
        question: "How long does a service take?",
        answer:
          "It depends on the vehicle and the service scope. We confirm the expected time when you book, and contact you before doing anything outside the agreed quote.",
      },
    ],
  },
  {
    slug: "suspension-repair",
    name: "Suspension Repair",
    bookingName: "Suspension Repair",
    short:
      "Knocks, clunks or pulling? Suspension inspection and repair in Hayes, quoted upfront.",
    image: "workshop-lift",
    price: null,
    priceLabel: "Parts and labour",
    timing: "Inspection first; repair time depends on the parts",
    tag: "RIDE & HANDLING",
    intro:
      "Your suspension keeps the tyres in contact with the road, so it affects steering, braking and tyre wear as much as comfort. Potholes and speed bumps take a toll, and worn parts rarely announce themselves until the car starts knocking or pulling. We put the car on the lift, find the worn or damaged part, and quote parts and labour before any work starts.",
    symptoms: [
      "Knocking or clunking over bumps or potholes",
      "The car pulls to one side or the steering feels vague",
      "Excessive bouncing or body roll after a bump",
      "One corner sits lower than the others",
      "Uneven or rapid tyre wear on the inner or outer edge",
      "A clunk or creak when turning at low speed",
    ],
    includes: [
      "Lift inspection of springs, shock absorbers and mounts",
      "Control arm (wishbone) and bush checks",
      "Drop link, ball joint and track rod end checks",
      "Front and rear suspension arm replacement where quoted",
      "Coil spring and shock absorber replacement where quoted",
      "Advice on wheel alignment after steering or suspension work",
    ],
    process: [
      "We road-test where safe and inspect the suspension on the lift.",
      "We show or explain the worn part and quote parts and labour.",
      "Approved parts are fitted and fixings checked.",
      "We recommend an alignment check if the geometry may have changed.",
    ],
    details: [
      {
        heading: "Common suspension faults we see.",
        paragraphs: [
          "Broken coil springs are one of the most common faults on UK roads. A spring can snap after years of corrosion or a single hard pothole, often with a loud bang followed by a knock. Worn drop links cause a rattle over uneven surfaces, while tired control arm bushes make the steering feel loose and can wear the edge of a tyre.",
          "Leaking or worn shock absorbers make the car float and bounce, increase stopping distances on rough surfaces and can let the tyres skip in corners. Worn ball joints and track rod ends affect steering precision and, if ignored, can become dangerous.",
        ],
      },
      {
        heading: "After a pothole or kerb impact.",
        paragraphs: [
          "If you have hit a pothole or kerb hard and the steering wheel is now off-centre, the car pulls or there is a new noise, get it checked before the next long journey. Damage to an arm or track rod end can also knock the wheel alignment out, which wears tyres quickly.",
        ],
        link: {
          href: "/guides/after-a-pothole-or-kerb-hit",
          label: "What to check after a pothole or kerb hit",
        },
      },
      {
        heading: "Suspension and the MOT.",
        paragraphs: [
          "Broken springs, excessive play in joints or bushes, and leaking shock absorbers can all lead to an MOT failure. Getting the suspension inspected before the test gives you time to have parts quoted and fitted on your terms.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does suspension repair cost?",
        answer:
          "It depends on the part and the vehicle. Front and rear suspension arms, springs and shock absorbers are quoted for parts and labour after inspection, and nothing is replaced until you approve the price.",
      },
      {
        question:
          "Is it safe to drive with a broken spring or knocking suspension?",
        answer:
          "A broken spring can damage the tyre or affect handling, and a worn joint can affect steering. If you hear a sudden bang, the car leans or the steering changes, drive slowly to a safe place and call us on 07767 909397 for advice.",
      },
      {
        question: "Do I need wheel alignment after suspension work?",
        answer:
          "Often, yes. Replacing arms, track rod ends or other steering parts can change the geometry. Wheel alignment labour is £50, and we will tell you if it is recommended for your repair.",
      },
      {
        question: "Should springs and shock absorbers be replaced in pairs?",
        answer:
          "Usually, yes. Replacing them on both sides of the same axle keeps the car level and balanced. We explain the options when quoting.",
      },
    ],
  },
];

export const labourPrices = [
  { name: "Brake Pads", price: 30, service: "Brake Pads", note: "Labour only" },
  {
    name: "Front Brake Discs & Pads",
    price: 50,
    service: "Front Brake Discs & Pads",
    note: "Labour only · front axle",
  },
  {
    name: "Rear Brake Discs & Pads",
    price: 50,
    service: "Rear Brake Discs & Pads",
    note: "Labour only · rear axle",
  },
  {
    name: "Engine Oil Service",
    price: 30,
    service: "Engine Oil Service",
    note: "Labour only",
  },
  {
    name: "Full Oil Service",
    price: 50,
    service: "Full Oil Service",
    note: "Scope confirmed with quote",
  },
  {
    name: "Gearbox Service",
    price: null,
    service: "Gearbox Service",
    note: "Inspect first, quote before work",
  },
  {
    name: "Tyre Puncture Repair",
    price: 10,
    service: "Tyre Puncture Repair",
    note: "Subject to repair suitability",
  },
  {
    name: "Front Suspension Arm",
    price: null,
    service: "Suspension Repair",
    note: "Parts and labour quoted",
  },
  {
    name: "Rear Suspension Arm",
    price: null,
    service: "Suspension Repair",
    note: "Parts and labour quoted",
  },
  {
    name: "TPMS Sensor Change",
    price: 60,
    service: "TPMS Sensor Change",
    note: "Including the part",
  },
  {
    name: "Wheel Alignment",
    price: 50,
    service: "Wheel Alignment",
    note: "Labour only",
  },
  {
    name: "Tesla Wheel Alignment",
    price: 60,
    service: "Tesla Wheel Alignment",
    note: "Labour only",
  },
];
export const bookingServices = [
  "Tyre Fitting",
  "Tyre Puncture Repair",
  "Wheel Alignment",
  "Tesla Wheel Alignment",
  "Brake Pads",
  "Front Brake Discs & Pads",
  "Rear Brake Discs & Pads",
  "Engine Oil Service",
  "Full Oil Service",
  "Auto Diagnostics",
  "TPMS Sensor Change",
  "Gearbox Service",
  "Suspension Repair",
  "MOT Inquiry",
  "Other",
] as const;
export const preferredTimes = [
  "09:30",
  "10:30",
  "11:30",
  "13:00",
  "14:00",
  "15:30",
  "16:30",
];
