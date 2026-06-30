import { Car } from '../types/car';

export const INDIAN_CARS_DATA: Car[] = [
  // HATCHBACKS
  {
    id: 'maruti-swift',
    make: 'Maruti Suzuki',
    model: 'Swift',
    variant: 'ZXi Manual / AMT',
    price: 8.29, // Lakhs
    mileage: 24.8, // kmpl
    safetyRating: 3,
    fuelType: 'Petrol',
    transmission: 'Both',
    seatingCapacity: 5,
    bodyType: 'Hatchback',
    features: ['LED Projector Headlamps', '9-inch SmartPlay Pro+ Touchscreen', 'Wireless Charging', '6 Airbags', 'Automatic Climate Control'],
    pros: ['Excellent fuel economy', 'Light and easy city driving', 'Very low maintenance costs', 'Outstanding resale value'],
    cons: ['Average high-speed highway stability', 'Cabin plastics feel budget-grade'],
    userReviewSummary: 'Buyers love its nimble handling and exceptional mileage, noting it is the perfect daily city commuter, though some wish the highway ride felt more planted.',
    resaleValue: 'Excellent',
    maintenance: 'Low',
    performance: 'Medium'
  },
  {
    id: 'maruti-baleno',
    make: 'Maruti Suzuki',
    model: 'Baleno',
    variant: 'Alpha Petrol',
    price: 9.88, // Lakhs
    mileage: 22.35, // kmpl
    safetyRating: 3,
    fuelType: 'Petrol',
    transmission: 'Both',
    seatingCapacity: 5,
    bodyType: 'Hatchback',
    features: ['360 View Camera', 'Head Up Display (HUD)', 'SmartPlay Pro+ Infotainment', 'Arkamys Sound System', '6 Airbags'],
    pros: ['Superb cabin space and comfort', 'Loaded with premium segment-first tech', 'Excellent fuel efficiency'],
    cons: ['Soft suspension gets bouncy at high loads', 'Thin body panel sheet metal feel'],
    userReviewSummary: 'Highly praised for its spacious backseat, loaded features list, and fuel efficiency. A very popular premium family hatchback in India.',
    resaleValue: 'Excellent',
    maintenance: 'Low',
    performance: 'Medium'
  },
  {
    id: 'maruti-wagonr',
    make: 'Maruti Suzuki',
    model: 'WagonR',
    variant: 'LXi CNG',
    price: 6.45, // Lakhs
    mileage: 34.05, // km/kg CNG
    safetyRating: 2,
    fuelType: 'CNG',
    transmission: 'Manual',
    seatingCapacity: 5,
    bodyType: 'Hatchback',
    features: ['Smartplay Dock Infotainment', 'Dual Front Airbags', 'ABS with EBD', 'Rear Parking Sensors'],
    pros: ['Unmatched running cost on CNG', 'Incredible headroom and tall-boy entry', 'Highly practical cabin storage'],
    cons: ['Extremely low highway safety confidence', 'Boxy styling is functional, not premium'],
    userReviewSummary: 'Commuters choose it strictly for its legendary CNG running economy and easy ingress. Regarded as a reliable workhorse for city traffic.',
    resaleValue: 'Excellent',
    maintenance: 'Low',
    performance: 'Eco'
  },
  {
    id: 'tata-altroz',
    make: 'Tata',
    model: 'Altroz',
    variant: 'XZ+ i-Turbo',
    price: 10.10, // Lakhs
    mileage: 18.5, // kmpl
    safetyRating: 5,
    fuelType: 'Petrol',
    transmission: 'Both',
    seatingCapacity: 5,
    bodyType: 'Hatchback',
    features: ['5-Star GNCAP Safety Rating', 'Harman Sound System', 'Express Cool AC', 'Ambient Cabin Lighting', 'Rain Sensing Wipers'],
    pros: ['Rock-solid build and high safety', 'Excellent high-speed chassis stability', 'Premium European look and feel'],
    cons: ['Unrefined 3-cylinder engine noise', 'Tata dealership service experience is hit-or-miss'],
    userReviewSummary: 'Safety-conscious buyers admire the heavy build quality and styling. Long-distance drivers appreciate the stellar highway manners and audio setup.',
    resaleValue: 'Good',
    maintenance: 'Medium',
    performance: 'Medium'
  },
  {
    id: 'hyundai-i20',
    make: 'Hyundai',
    model: 'i20',
    variant: 'Asta (O) IVT',
    price: 11.21, // Lakhs
    mileage: 19.7, // kmpl
    safetyRating: 3,
    fuelType: 'Petrol',
    transmission: 'Both',
    seatingCapacity: 5,
    bodyType: 'Hatchback',
    features: ['Electric Sunroof', 'Bose Premium 7-Speaker Sound', '10.25-inch Touchscreen', 'BlueLink Connected Tech', 'Wireless Charger'],
    pros: ['Very premium interior layout', 'Silky smooth automatic transmission', 'Extremely refined engine refinement'],
    cons: ['Quite expensive top trims', 'Rear seat headroom is average for taller passengers'],
    userReviewSummary: 'Laated for its high-tech cabin, quiet engine, and premium design language. Most owners agree it is the most modern hatchback inside.',
    resaleValue: 'Good',
    maintenance: 'Medium',
    performance: 'Medium'
  },
  {
    id: 'tata-tiago',
    make: 'Tata',
    model: 'Tiago',
    variant: 'XZ+ iCNG',
    price: 8.20, // Lakhs
    mileage: 26.49, // km/kg CNG
    safetyRating: 4,
    fuelType: 'CNG',
    transmission: 'Both',
    seatingCapacity: 5,
    bodyType: 'Hatchback',
    features: ['Twin Cylinder CNG Tech (No Boot Compromise)', 'Harman Infotainment', 'Projector Headlamps', 'Automatic Climate Control', '4 Stars GNCAP Safety'],
    pros: ['Full boot space utility on CNG', 'Robust 4-star safety build', 'First automatic CNG option in segment'],
    cons: ['Sluggish climb on steep flyovers under full load', 'Vibrations at low idle speed'],
    userReviewSummary: 'Praised heavily for solving the CNG boot-space crisis with twin-cylinders. Buyers are very happy with the robust safety and daily ease of driving.',
    resaleValue: 'Good',
    maintenance: 'Medium',
    performance: 'Eco'
  },

  // SEDANS
  {
    id: 'honda-city',
    make: 'Honda',
    model: 'City',
    variant: 'ZX Petrol CVT',
    price: 16.35, // Lakhs
    mileage: 18.4, // kmpl
    safetyRating: 5,
    fuelType: 'Petrol',
    transmission: 'Both',
    seatingCapacity: 5,
    bodyType: 'Sedan',
    features: ['Honda Sensing ADAS Suite', 'LaneWatch Camera', 'Electric Sunroof', '8-Speaker Premium Sound', 'Soft-touch Dashboard'],
    pros: ['Iconic 1.5L i-VTEC engine refinement', 'Supreme rear seat comfort (couch-like)', 'Reliable ADAS and safety aids'],
    cons: ['Soft rear suspension can scrape tall speed bumps', 'Relatively noisy CVT under heavy throttle'],
    userReviewSummary: 'The gold standard of executive sedans. Buyers love the back seat legroom, high-speed ride plushness, and smooth power delivery.',
    resaleValue: 'Excellent',
    maintenance: 'Medium',
    performance: 'High'
  },
  {
    id: 'hyundai-verna',
    make: 'Hyundai',
    model: 'Verna',
    variant: 'SX (O) 1.5 Turbo DCT',
    price: 17.42, // Lakhs
    mileage: 20.6, // kmpl
    safetyRating: 5,
    fuelType: 'Petrol',
    transmission: 'Both',
    seatingCapacity: 5,
    bodyType: 'Sedan',
    features: ['Level 2 ADAS Suite', 'Heated & Ventilated Front Seats', 'Dual 10.25-inch Screens', 'Switchable Infotainment Control', 'Smart Sunroof'],
    pros: ['Blistering 160hp turbo performance', 'Extremely spacious cabin space upgrade', 'High tech features list'],
    cons: ['Polarizing futuristic exterior styling', 'Low seating stance can be difficult for seniors'],
    userReviewSummary: 'Enthusiasts are thrilled by the turbo engine acceleration and DCT speed. Tech lovers appreciate the ventilated seats and extensive ADAS features.',
    resaleValue: 'Good',
    maintenance: 'Medium',
    performance: 'High'
  },
  {
    id: 'skoda-slavia',
    make: 'Skoda',
    model: 'Slavia',
    variant: 'Style 1.5 TSI DSG',
    price: 18.83, // Lakhs
    mileage: 19.36, // kmpl
    safetyRating: 5,
    fuelType: 'Petrol',
    transmission: 'Both',
    seatingCapacity: 5,
    bodyType: 'Sedan',
    features: ['10-inch Touchscreen Infotainment', 'Ventilated Front Seats', '8-Speaker Sound with Subwoofer', 'Electronic Stability Control', 'High Ground Clearance (179mm)'],
    pros: ['Phenomenal handling and driving dynamics', 'Excellent ground clearance for Indian roads', 'Sturdy European build quality'],
    cons: ['High long-term maintenance costs', 'DSG gearbox has historical reliability concerns in heavy traffic'],
    userReviewSummary: 'Enthusiasts rate this as the best handling car in its budget. Owners praise the suspension tuning and solid door thud, but note servicing requires deep pockets.',
    resaleValue: 'Average',
    maintenance: 'High',
    performance: 'High'
  },
  {
    id: 'vw-virtus',
    make: 'Volkswagen',
    model: 'Virtus',
    variant: 'GT Plus 1.5 DSG',
    price: 19.15, // Lakhs
    mileage: 19.4, // kmpl
    safetyRating: 5,
    fuelType: 'Petrol',
    transmission: 'Both',
    seatingCapacity: 5,
    bodyType: 'Sedan',
    features: ['8-inch Digital Cockpit', 'GT Branding & Styling', 'Electric Sunroof', 'Ventilated Seats', 'Wireless Phone App Connect'],
    pros: ['Stunning, clean European design', 'Exceptional straight-line high-speed stability', 'Huge 521L boot capacity'],
    cons: ['DSG transmission can lag in slow crawling city traffic', 'Relatively firm ride over broken patches'],
    userReviewSummary: 'Praised for its gorgeous, classic sedan styling and fast engine response. Highly rated for highway highway touring with maximum safety.',
    resaleValue: 'Average',
    maintenance: 'High',
    performance: 'High'
  },

  // COMPACT SUVS
  {
    id: 'tata-nexon',
    make: 'Tata',
    model: 'Nexon',
    variant: 'Creative+ S Petrol',
    price: 12.20, // Lakhs
    mileage: 17.44, // kmpl
    safetyRating: 5,
    fuelType: 'Petrol',
    transmission: 'Both',
    seatingCapacity: 5,
    bodyType: 'Compact SUV',
    features: ['10.25-inch Touchscreen by Harman', 'Voice Assisted Electric Sunroof', '360 degree Camera', 'Blind View Monitor', 'GNCAP 5-Star Safety'],
    pros: ['Top-notch passenger safety', 'Plush ride quality over potholes', 'Commanding driver sitting position'],
    cons: ['AMT gearbox is jerky; DCT variant is pricey', 'Inconsistent software bugs in infotainment screen'],
    userReviewSummary: 'India\'s highly popular crossover. Users appreciate the stellar safety ratings and tank-like build, though minor electronic bugs are frequently reported.',
    resaleValue: 'Good',
    maintenance: 'Medium',
    performance: 'Medium'
  },
  {
    id: 'hyundai-venue',
    make: 'Hyundai',
    model: 'Venue',
    variant: 'SX (O) Turbo DCT',
    price: 13.48, // Lakhs
    mileage: 17.7, // kmpl
    safetyRating: 4,
    fuelType: 'Petrol',
    transmission: 'Both',
    seatingCapacity: 5,
    bodyType: 'Compact SUV',
    features: ['Smart Electric Sunroof', 'Connected Car Tech (Bluelink)', 'Powered Driver Seat', '6 Airbags', 'Paddle Shifters'],
    pros: ['Easy to park and maneuver in city', 'Highly refined and reliable engine options', 'Excellent dealer service network'],
    cons: ['Rear seat space is narrow for three adults', 'Stiffer ride on deep potholes'],
    userReviewSummary: 'Highly popular with city buyers who want a reliable compact SUV experience. Refinement and hassle-free ownership are its core strengths.',
    resaleValue: 'Good',
    maintenance: 'Medium',
    performance: 'Medium'
  },
  {
    id: 'kia-sonet',
    make: 'Kia',
    model: 'Sonet',
    variant: 'HTX+ Turbo iMT',
    price: 13.69, // Lakhs
    mileage: 18.7, // kmpl
    safetyRating: 4,
    fuelType: 'Petrol',
    transmission: 'Both',
    seatingCapacity: 5,
    bodyType: 'Compact SUV',
    features: ['Bose Premium 7-Speaker Sound', 'Level 1 ADAS Suite', 'Ventilated Front Seats', '10.25-inch Touchscreen', 'LED Sound Mood Lights'],
    pros: ['Styling and premium cockpit features', 'Extremely smooth turbo DCT transmission', 'Huge feature list'],
    cons: ['Rear passenger legroom is limited', 'Stiff sport-oriented suspension setup'],
    userReviewSummary: 'Lauded by tech lovers and style-focused drivers. The Bose audio and ventilated seats are segments favourites, but passengers complain about tight legroom.',
    resaleValue: 'Good',
    maintenance: 'Medium',
    performance: 'High'
  },
  {
    id: 'maruti-brezza',
    make: 'Maruti Suzuki',
    model: 'Brezza',
    variant: 'ZXi+ Petrol AT',
    price: 13.98, // Lakhs
    mileage: 19.89, // kmpl
    safetyRating: 4,
    fuelType: 'Petrol',
    transmission: 'Both',
    seatingCapacity: 5,
    bodyType: 'Compact SUV',
    features: ['Head Up Display (HUD)', 'Electric Sunroof', '360 degree View Camera', 'SmartPlay Pro+ Audio', '6 Airbags'],
    pros: ['Very high fuel efficiency with Smart Hybrid', 'Wide and spacious rear seat', 'Hassle-free ownership and cheap maintenance'],
    cons: ['Interior dashboard plastics look dated', 'No punchy turbo-petrol or diesel motor option'],
    userReviewSummary: 'Considered the safest bet in its segment. Practical, reliable, highly fuel-efficient, and offers bulletproof Maruti resale values.',
    resaleValue: 'Excellent',
    maintenance: 'Low',
    performance: 'Medium'
  },
  {
    id: 'mahindra-xuv3xo',
    make: 'Mahindra',
    model: 'XUV 3XO',
    variant: 'AX7 L Turbo Petrol',
    price: 13.99, // Lakhs
    mileage: 20.1, // kmpl
    safetyRating: 5,
    fuelType: 'Petrol',
    transmission: 'Both',
    seatingCapacity: 5,
    bodyType: 'Compact SUV',
    features: ['First-in-segment Skyroof (Panoramic Sunroof)', 'Level 2 ADAS Suite', 'Dual Zone Climate Control', 'Harman Kardon Audio', 'Electronic Parking Brake'],
    pros: ['Massive cabin width and legroom', 'Category-leading performance engines', 'Level 2 ADAS at a great price'],
    cons: ['Small trunk capacity (boot space)', 'Front design styling can be polarizing'],
    userReviewSummary: 'The new feature disruptor in India. Buyers are blown away by the panoramic sunroof in a compact car and the powerful performance, although boot space is cramped.',
    resaleValue: 'Good',
    maintenance: 'Medium',
    performance: 'High'
  },

  // MID SUVS
  {
    id: 'hyundai-creta',
    make: 'Hyundai',
    model: 'Creta',
    variant: 'SX (O) 1.5 Petrol CVT',
    price: 18.73, // Lakhs
    mileage: 17.7, // kmpl
    safetyRating: 5,
    fuelType: 'Petrol',
    transmission: 'Both',
    seatingCapacity: 5,
    bodyType: 'Mid SUV',
    features: ['Panoramic Sunroof', 'Bose Premium Sound System', 'Level 2 ADAS Suite', 'Dual Zone Automatic AC', 'Ventilated Front Seats'],
    pros: ['Supreme suspension ride comfort', 'Extremely high resale demand', 'Premium and silent cabin insulation'],
    cons: ['Facelifted look has high waiting lists', 'A bit generic on Indian roads due to massive sales'],
    userReviewSummary: 'India\'s ultimate mid-SUV. Celebrated for its ultimate ride comfort, premium dashboard, resale value, and complete feature suite.',
    resaleValue: 'Excellent',
    maintenance: 'Medium',
    performance: 'Medium'
  },
  {
    id: 'kia-seltos',
    make: 'Kia',
    model: 'Seltos',
    variant: 'HTX+ 1.5 Diesel AT',
    price: 19.40, // Lakhs
    mileage: 19.1, // kmpl Diesel
    safetyRating: 4,
    fuelType: 'Diesel',
    transmission: 'Both',
    seatingCapacity: 5,
    bodyType: 'Mid SUV',
    features: ['Dual Panoramic Screen Layout', 'Level 2 ADAS Suite', '360 degree View Camera', 'Ventilated Front Seats', 'Panoramic Sunroof'],
    pros: ['Very sporty handling dynamics', 'Punchy and highly efficient Diesel engine option', 'Extremely modern cabin design'],
    cons: ['Ride quality is on the firmer side', 'Struggles slightly on very steep off-roads'],
    userReviewSummary: 'Great choice for diesel highway cruisers. The sharp looks and twin screen cockpit win customers, but the stiff suspension needs careful slowing over speed bumps.',
    resaleValue: 'Excellent',
    maintenance: 'Medium',
    performance: 'High'
  },
  {
    id: 'honda-elevate',
    make: 'Honda',
    model: 'Elevate',
    variant: 'ZX Petrol CVT',
    price: 16.20, // Lakhs
    mileage: 16.9, // kmpl
    safetyRating: 5,
    fuelType: 'Petrol',
    transmission: 'Both',
    seatingCapacity: 5,
    bodyType: 'Mid SUV',
    features: ['Honda Sensing ADAS', 'Huge 458L Boot Space', '220mm Ground Clearance', '10.25-inch Touchscreen', 'Lanewatch Camera'],
    pros: ['Extremely comfortable seats (Honda cushions)', 'High road clearance wipes out speed breakers', 'Utterly reliable engine ownership'],
    cons: ['No Panoramic Sunroof option', 'No fuel alternative options like diesel or hybrid'],
    userReviewSummary: 'No-nonsense choice for families. Praised for the elevated driving view, generous luggage space, and reliable mechanicals, despite missing a panoramic sunroof.',
    resaleValue: 'Good',
    maintenance: 'Low',
    performance: 'Medium'
  },
  {
    id: 'maruti-grand-vitara',
    make: 'Maruti Suzuki',
    model: 'Grand Vitara',
    variant: 'Zeta+ Strong Hybrid e-CVT',
    price: 18.43, // Lakhs
    mileage: 27.97, // kmpl Strong Hybrid
    safetyRating: 5,
    fuelType: 'Hybrid',
    transmission: 'Automatic',
    seatingCapacity: 5,
    bodyType: 'Mid SUV',
    features: ['Strong Hybrid System', 'Panoramic Sunroof', 'Head Up Display', 'Wireless Phone Charger', '6 Airbags'],
    pros: ['Diesel-beating fuel economy in city', 'Extremely smooth, silent electric start', 'Sturdy global platform safety'],
    cons: ['Very small boot due to battery placement', 'Engine gets noisy when climbing steep flyovers'],
    userReviewSummary: 'Extremely popular for high-running city buyers. Users consistently report getting 24-28 kmpl in heavy traffic, making running costs ridiculously low.',
    resaleValue: 'Excellent',
    maintenance: 'Low',
    performance: 'Medium'
  },
  {
    id: 'toyota-hyryder',
    make: 'Toyota',
    model: 'Urban Cruiser Hyryder',
    variant: 'G Strong Hybrid e-CVT',
    price: 18.69, // Lakhs
    mileage: 27.97, // kmpl Strong Hybrid
    safetyRating: 5,
    fuelType: 'Hybrid',
    transmission: 'Automatic',
    seatingCapacity: 5,
    bodyType: 'Mid SUV',
    features: ['Toyota Strong Hybrid Engine', 'Toyota i-Connect Tech', 'Head-Up Display', 'Auto Dimming IRVM', 'LED Headlamps'],
    pros: ['Legendary Toyota Hybrid durability', 'Stellar city fuel economy', 'Comfortable highway cruising ride'],
    cons: ['Trunk space is restricted by hybrid battery', 'Dashboard plastic fitments are average'],
    userReviewSummary: 'Highly trusted for its Toyota hybrid badge. Perfect for commuters looking for hybrid economy, automatic convenience, and stress-free long-term reliability.',
    resaleValue: 'Excellent',
    maintenance: 'Low',
    performance: 'Medium'
  },

  // PREMIUM SUVS
  {
    id: 'mahindra-scorpio-n',
    make: 'Mahindra',
    model: 'Scorpio N',
    variant: 'Z8 L Diesel AT 4WD',
    price: 24.54, // Lakhs
    mileage: 14.2, // kmpl
    safetyRating: 5,
    fuelType: 'Diesel',
    transmission: 'Both',
    seatingCapacity: 7,
    bodyType: 'Premium SUV',
    features: ['4XPLOR Intelligent Terrain Management', 'Sony 12-Speaker Audio', 'Commanding Stature (Ladder Frame)', 'Sunroof', 'Dual Zone AC'],
    pros: ['Unmatched road presence and height', 'True off-road 4x4 crawling capability', 'Ultra-powerful mHawk diesel engine'],
    cons: ['Heavy steering in crawling parking speeds', 'Third-row seating is cramped for adults'],
    userReviewSummary: 'The king of tough roads. Drivers adore the bulletproof diesel punch, command seating, and off-road ruggedness, though city parking can be a chore.',
    resaleValue: 'Excellent',
    maintenance: 'Medium',
    performance: 'High'
  },
  {
    id: 'mahindra-xuv700',
    make: 'Mahindra',
    model: 'XUV700',
    variant: 'AX7 L Diesel AT AWD',
    price: 26.99, // Lakhs
    mileage: 15.5, // kmpl
    safetyRating: 5,
    fuelType: 'Diesel',
    transmission: 'Both',
    seatingCapacity: 7,
    bodyType: 'Premium SUV',
    features: ['ADAS Level 2 Suite', 'Panoramic Skyroof', 'Dual 10.25-inch Screens', 'Smart Door Handles', 'Sony Audio with Subwoofer'],
    pros: ['Elite highway high-speed cruising stability', 'Highly powerful diesel engine', 'Extremely tech-heavy premium cabin'],
    cons: ['Massive booking waiting periods', 'Heavy city fuel consumption in stop-go traffic'],
    userReviewSummary: 'Considered the best family touring SUV under 30 Lakhs. Cruising at triple digits feels effortless, safe, and packed with comfort tech.',
    resaleValue: 'Excellent',
    maintenance: 'Medium',
    performance: 'High'
  },
  {
    id: 'tata-harrier',
    make: 'Tata',
    model: 'Harrier',
    variant: 'Fearless+ Diesel AT',
    price: 26.44, // Lakhs
    mileage: 16.8, // kmpl Diesel
    safetyRating: 5,
    fuelType: 'Diesel',
    transmission: 'Both',
    seatingCapacity: 5,
    bodyType: 'Premium SUV',
    features: ['ADAS Level 2 Suite', 'Panoramic Sunroof', 'JBL 9-Speaker Audio', 'Powered Tailgate with Gesture Control', 'Memory Seats'],
    pros: ['Stunning futuristic Land-Rover derived looks', 'Enormous cabin width and passenger space', '5-star crash test rating (highest score)'],
    cons: ['No petrol option available', 'Heavy hydraulic steering at crawling speeds'],
    userReviewSummary: 'Prized for its aggressive road stance and spacious interior. Highway cruising is incredibly stable, and the premium JBL audio is a major highlight.',
    resaleValue: 'Good',
    maintenance: 'Medium',
    performance: 'High'
  },
  {
    id: 'tata-safari',
    make: 'Tata',
    model: 'Safari',
    variant: 'Accomplished+ Diesel AT',
    price: 27.34, // Lakhs
    mileage: 16.3, // kmpl Diesel
    safetyRating: 5,
    fuelType: 'Diesel',
    transmission: 'Both',
    seatingCapacity: 7,
    bodyType: 'Premium SUV',
    features: ['Ventilated 1st & 2nd Row Seats', 'Panoramic Sunroof', 'JBL Audio with Sound Modes', 'Level 2 ADAS', 'Terrain Response Modes'],
    pros: ['Superb 3-row comfort (including adults)', 'Luxurious captain seats package available', 'Exceptional safety structure'],
    cons: ['Very large footprint is tough for tight city turns', 'High pricing in top trims'],
    userReviewSummary: 'Great for premium large family road trips. Cruising is comfortable, second row feels like business class, and safety rating is confidence-inspiring.',
    resaleValue: 'Good',
    maintenance: 'Medium',
    performance: 'High'
  },
  {
    id: 'mg-hector',
    make: 'MG',
    model: 'Hector',
    variant: 'Sharp Pro Petrol CVT',
    price: 22.15, // Lakhs
    mileage: 13.7, // kmpl
    safetyRating: 5,
    fuelType: 'Petrol',
    transmission: 'Both',
    seatingCapacity: 5,
    bodyType: 'Premium SUV',
    features: ['14-inch Portrait HD Touchscreen', 'Level 2 ADAS Suite', 'Dual Pane Panoramic Sunroof', 'Infinity Audio System', 'Powered Tailgate'],
    pros: ['Massive interior room and huge boot space', 'Softer suspension is very comfortable over bumps', 'Loaded with internet-connected features'],
    cons: ['High fuel consumption on petrol CVT', 'Handling is sluggish around twisty roads'],
    userReviewSummary: 'Highly popular with families who prioritize screen tech and lounge-like space. Riding comfort is top-tier, but fuel cost can pinch in cities.',
    resaleValue: 'Average',
    maintenance: 'Medium',
    performance: 'Medium'
  },

  // EVS
  {
    id: 'tata-punch-ev',
    make: 'Tata',
    model: 'Punch EV',
    variant: 'Empowered+ S Long Range',
    price: 15.49, // Lakhs
    mileage: 421, // km range
    safetyRating: 5,
    fuelType: 'EV',
    transmission: 'Automatic',
    seatingCapacity: 5,
    bodyType: 'EV',
    features: ['10.25-inch Infotainment & Instrument Cluster', '360 degree Camera', 'Electronic Parking Brake with Auto Hold', 'Ventilated Front Seats', 'Sunroof'],
    pros: ['Fantastic 5-star safety score', 'Compact width is ideal for congested city lanes', 'Extremely low daily charging running cost'],
    cons: ['Steep initial price over petrol Punch', 'Public fast charging network constraints in rural areas'],
    userReviewSummary: 'The best compact electric car for cities. Perfect for families looking for an EV with high safety, zero pollution, and rich modern features.',
    resaleValue: 'Good',
    maintenance: 'Low',
    performance: 'Medium'
  },
  {
    id: 'tata-nexon-ev',
    make: 'Tata',
    model: 'Nexon EV',
    variant: 'Empowered+ Long Range',
    price: 19.29, // Lakhs
    mileage: 465, // km range
    safetyRating: 5,
    fuelType: 'EV',
    transmission: 'Automatic',
    seatingCapacity: 5,
    bodyType: 'EV',
    features: ['V2L (Vehicle to Load) & V2V Charging', 'Cinematic 12.3-inch Touchscreen', 'JBL Sound System with Sound Modes', 'Blind Spot Monitor', 'Regenerative Paddle Shifters'],
    pros: ['India\'s highest-selling EV chassis', 'Instant pickup acceleration (0-100 in 8.9s)', 'Advanced utility like V2L charging (powers other appliances)'],
    cons: ['Real-world highway range drops to 300-320 km', 'Software screen glitches occasionally reported'],
    userReviewSummary: 'Praised for its lightning performance, quiet cabin, and advanced tech. Users love charging at home and the negligible maintenance expense.',
    resaleValue: 'Good',
    maintenance: 'Low',
    performance: 'High'
  },
  {
    id: 'mg-zs-ev',
    make: 'MG',
    model: 'ZS EV',
    variant: 'Exclusive Pro',
    price: 25.44, // Lakhs
    mileage: 461, // km range
    safetyRating: 5,
    fuelType: 'EV',
    transmission: 'Automatic',
    seatingCapacity: 5,
    bodyType: 'EV',
    features: ['Full Panoramic Sunroof', 'Level 2 ADAS Suite', 'PM 2.5 Air Filter', '360 degree Camera', 'Connected Car technology'],
    pros: ['Extremely refined and quiet motor performance', 'High-quality cabin materials and touch points', 'Consistent real-world range of ~340 km'],
    cons: ['No spare wheel space due to battery placement', 'Relatively expensive crossover option'],
    userReviewSummary: 'Users rate it as one of the most reliable and premium electric crossovers. Smooth ride, great build quality, and good real-world range accuracy.',
    resaleValue: 'Good',
    maintenance: 'Low',
    performance: 'High'
  },
  {
    id: 'mahindra-be-6',
    make: 'Mahindra',
    model: 'BE 6',
    variant: 'e-SUV Coupe',
    price: 24.90, // Lakhs
    mileage: 500, // km range
    safetyRating: 5,
    fuelType: 'EV',
    transmission: 'Automatic',
    seatingCapacity: 5,
    bodyType: 'EV',
    features: ['INGLO Platform Dedicated EV Architecture', 'Twin Screen Cockpit Layout', 'Level 2 ADAS Suite', 'Aero Alloys', 'Futuristic HUD'],
    pros: ['Striking futuristic SUV coupe styling', 'Dedicated EV floor architecture feels very roomy', 'Very fast 80kW DC charging support'],
    cons: ['Polarizing design is not for conservative buyers', 'Untested first-generation platform in monsoon seasons'],
    userReviewSummary: 'Attracts tech-forward buyers who want an EV that looks like a concept car. Acceleration is blistering, and charging is ultra-fast.',
    resaleValue: 'Average',
    maintenance: 'Low',
    performance: 'High'
  },
  {
    id: 'tata-curvv-ev',
    make: 'Tata',
    model: 'Curvv EV',
    variant: 'Empowered+ A 55kWh',
    price: 21.99, // Lakhs
    mileage: 585, // km range
    safetyRating: 5,
    fuelType: 'EV',
    transmission: 'Automatic',
    seatingCapacity: 5,
    bodyType: 'EV',
    features: ['Gesture Controlled Powered Tailgate', 'Panoramic Sunroof', 'Level 2 ADAS Suite', '12.3-inch Touchscreen', '18-inch Aero Alloys'],
    pros: ['Unique SUV-Coupe sloping roof design', 'Huge 500L cargo boot space', 'Largest battery pack under 25 Lakhs (55kWh)'],
    cons: ['Sloping roofline compromises rear headroom for tall passengers', 'Rear window visibility is restricted'],
    userReviewSummary: 'Highly appreciated for its striking coupe design and class-leading battery capacity. The real-world range of ~420km takes away highway anxiety.',
    resaleValue: 'Good',
    maintenance: 'Low',
    performance: 'High'
  }
];
