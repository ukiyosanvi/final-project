import { safeRequest } from './client';
import { mapCollectionToDestinations, mapOffersToCards } from '../mock-data/results';

const destinationCollections = {
  flight: [
    {
      id: 'flight-paris',
      name: 'Paris, France',
      caption: 'The city of light awaits. Non-stop flights available daily with premium cabin options for a luxurious journey.',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'flight-tokyo',
      name: 'Tokyo, Japan',
      caption: 'Experience the perfect blend of tradition and future. High frequency flights available for all seasons.',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'flight-ny',
      name: 'New York, USA',
      caption: 'The city that never sleeps. Explore flexible fare options and multi-city connectivity to the east coast.',
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'flight-maldives',
      name: 'Malé, Maldives',
      caption: 'Your tropical getaway is just a flight away. Exclusive deals on morning departures for early check-ins.',
      image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'flight-london',
      name: 'London, UK',
      caption: 'Direct flights to Heathrow and Gatwick. Compare saver fares for your next European vacation or business trip.',
      image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'flight-dubai',
      name: 'Dubai, UAE',
      caption: 'Quick getaways with multiple daily frequencies. Ideal for shopping festivals and weekend breaks.',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'flight-sydney',
      name: 'Sydney, Australia',
      caption: 'Discover the land down under with comfortable long-haul options and premium layover experiences.',
      image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8d7af?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'flight-bali',
      name: 'Bali, Indonesia',
      caption: 'Direct connectivity to paradise. Book flexible tickets to enjoy the beautiful beaches and culture.',
      image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?auto=format&fit=crop&w=900&q=80',
    },
  ],
  hotel: [
    {
      id: 'hotel-goa',
      name: 'Goa',
      caption: 'Beach resorts, boutique stays, and North Goa nightlife hotspots.',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'hotel-dubai',
      name: 'Dubai',
      caption: 'Luxury hotels, skyline views, and family-friendly city breaks.',
      image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'hotel-manali',
      name: 'Manali',
      caption: 'Mountain retreats, riverside resorts, and cool-weather stays.',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'hotel-jaipur',
      name: 'Jaipur',
      caption: 'Heritage hotels, palace-inspired stays, and old-city access.',
      image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'hotel-ooty',
      name: 'Ooty',
      caption: 'Hill cottages, scenic tea-estate views, and quiet family stays.',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'hotel-mumbai',
      name: 'Mumbai',
      caption: 'Business districts, airport hotels, and seafront premium stays.',
      image: 'https://images.unsplash.com/photo-1562979314-bee7453e911c?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'hotel-bangkok',
      name: 'Bangkok',
      caption: 'Budget city hotels, shopping access, and nightlife-focused localities.',
      image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'hotel-singapore',
      name: 'Singapore',
      caption: 'Clean city-center stays with excellent metro access and premium service.',
      image: 'https://images.unsplash.com/photo-1496939376851-89342e90adcd?auto=format&fit=crop&w=900&q=80',
    },
  ],
  villa: [
    {
      id: 'villa-alibaug',
      name: 'Alibaug',
      caption: 'Private pool villas, weekend homes, and coastal group stays.',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'villa-lonavala',
      name: 'Lonavala',
      caption: 'Monsoon escapes with hillside villas and easy group getaway options.',
      image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'villa-udaipur',
      name: 'Udaipur',
      caption: 'Lake-view homes, heritage villas, and romantic private stays.',
      image: 'https://images.unsplash.com/photo-1599661046827-dacde6976540?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'villa-coorg',
      name: 'Coorg',
      caption: 'Coffee-estate retreats and nature-rich family homestays.',
      image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'villa-mussoorie',
      name: 'Mussoorie',
      caption: 'Mountain cottages with cool weather and scenic valley views.',
      image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'villa-goa',
      name: 'North Goa Villas',
      caption: 'Beach-near villas that work well for friend groups and celebrations.',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'villa-kasol',
      name: 'Kasol',
      caption: 'Cabin-style homestays and laid-back mountain escapes.',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'villa-pondi',
      name: 'Pondicherry',
      caption: 'French-quarter homes and stylish weekend rentals near the coast.',
      image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80',
    },
  ],
  packages: [
    {
      id: 'pkg-swiss',
      name: 'Swiss Alps Expedition',
      caption: '7 Days. Experience the majestic Alps, scenic train rides, and premium alpine resorts. Flights and stays included.',
      image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'pkg-maldives',
      name: 'Romantic Maldives',
      caption: '5 Days. Overwater villas, private dining, and snorkeling adventures. Perfect for couples and honeymooners.',
      image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'pkg-japan',
      name: 'Best of Japan',
      caption: '10 Days. Bullet trains, cherry blossoms, and cultural tours spanning Tokyo, Kyoto, and Osaka.',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'pkg-egypt',
      name: 'Mysteries of Egypt',
      caption: '8 Days. Guided tours of the Pyramids, Nile river cruise, and luxury stays in Cairo and Luxor.',
      image: 'https://images.unsplash.com/photo-1539667468225-eebb663053e6?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'pkg-greece',
      name: 'Greek Island Hopping',
      caption: '9 Days. Explore Athens, Santorini, and Mykonos with seamless ferry transfers and sunset experiences.',
      image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'pkg-safari',
      name: 'Kenya Wildlife Safari',
      caption: '6 Days. Thrilling game drives in Masai Mara, luxury tented camps, and hot air balloon rides.',
      image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'pkg-vietnam',
      name: 'Vietnam Discovery',
      caption: '8 Days. Ha Long Bay cruise, vibrant city tours, and authentic culinary experiences. Highly rated for families.',
      image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'pkg-dubai',
      name: 'Dubai Luxury Escape',
      caption: '4 Days. Burj Khalifa access, desert safari with BBQ dinner, and stays at premium downtown hotels.',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
    },
  ],
  cab: [
    {
      id: 'cab-mumbai',
      name: 'Mumbai to Pune',
      caption: 'One of the busiest outstation cab routes with sedan, SUV, and premium ride demand.',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'cab-delhi',
      name: 'Delhi to Agra',
      caption: 'Popular for same-day sightseeing, airport pickups, and quick family road trips.',
      image: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'cab-blr',
      name: 'Bengaluru Local',
      caption: 'Strong hourly rental demand for meetings, errands, and city-day plans.',
      image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'cab-hyd',
      name: 'Hyderabad Airport',
      caption: 'Airport transfers with fixed pickup windows and reliable terminal drop options.',
      image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'cab-jaipur',
      name: 'Jaipur to Udaipur',
      caption: 'Longer scenic road route often booked for couples and family holidays.',
      image: 'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'cab-goa',
      name: 'Goa Airport Transfer',
      caption: 'Frequent airport pickup and hotel drop demand for beach arrivals.',
      image: 'https://images.unsplash.com/photo-1502161254066-6c74afbf07aa?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'cab-chennai',
      name: 'Chennai Hourly Rental',
      caption: 'Best for business meetings, city use, and same-day local travel plans.',
      image: 'https://images.unsplash.com/photo-1517142089942-ba376ce32a2e?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'cab-kolkata',
      name: 'Kolkata City Transfer',
      caption: 'Useful for station pickups, family travel, and local transfer convenience.',
      image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80',
    },
  ],
  attraction: [
    {
      id: 'att-dubai',
      name: 'Dubai Attractions',
      caption: 'Burj Khalifa, desert safari, theme parks, and family city passes.',
      image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'att-singapore',
      name: 'Singapore Thrills',
      caption: 'Universal Studios, Gardens by the Bay, and Sentosa attraction bundles.',
      image: 'https://images.unsplash.com/photo-1496939376851-89342e90adcd?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'att-rome',
      name: 'Historic Rome',
      caption: 'Colosseum, Vatican museums, and skip-the-line attraction planning.',
      image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'att-paris',
      name: 'Paris Romance',
      caption: 'Eiffel Tower access, Louvre passes, and river cruises.',
      image: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'att-london',
      name: 'London Essentials',
      caption: 'London Eye, Madame Tussauds, and classic hop-on city tours.',
      image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'att-bali',
      name: 'Bali Culture',
      caption: 'Temple visits, water activities, and scenic island day tours.',
      image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?auto=format&fit=crop&w=900&q=80',
    },
  ],
  visa: [
    {
      id: 'visa-usa',
      name: 'United States',
      caption: 'B1/B2 tourist and business visa assistance. Comprehensive interview prep included.',
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'visa-schengen',
      name: 'Schengen Europe',
      caption: 'Single visa for 27 European countries. End-to-end documentation support.',
      image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'visa-uk',
      name: 'United Kingdom',
      caption: 'Standard visitor visa processing for tourism, business, and family visits.',
      image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'visa-australia',
      name: 'Australia',
      caption: 'Subclass 600 e-visa processing. Simple online application and fast turnaround.',
      image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8d7af?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'visa-japan',
      name: 'Japan',
      caption: 'Tourist e-visa assistance. Experience cherry blossoms and cultural wonders.',
      image: 'https://images.unsplash.com/photo-1492571350019-22de08371fd3?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'visa-canada',
      name: 'Canada',
      caption: 'Visitor visa and eTA processing. Complete application tracking and updates.',
      image: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=900&q=80',
    },
  ],
  train: [],
  bus: [],
  cruise: [
    {
      id: 'cruise-mediterranean',
      name: 'Mediterranean Magic',
      caption: '7 Nights. Sail through Italy, Greece, and Spain with premium dining and shore excursions.',
      image: 'https://images.unsplash.com/photo-1599640842225-85d111c60e6b?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'cruise-caribbean',
      name: 'Caribbean Getaway',
      caption: '5 Nights. Explore pristine beaches and tropical islands on a luxury ocean liner.',
      image: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'cruise-alaska',
      name: 'Alaskan Glaciers',
      caption: '10 Nights. Witness breathtaking glaciers and wildlife from the comfort of a heated observation deck.',
      image: 'https://images.unsplash.com/photo-1569949615597-152e00e0081e?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'cruise-dubai',
      name: 'Arabian Gulf Odyssey',
      caption: '4 Nights. Luxury port stops, shopping-friendly itineraries, and warm-season sailings out of Dubai.',
      image: 'https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&w=900&q=80',
    },
  ],
  forex: [],
  insurance: [],
};

export async function getOffers(category) {
  const data = await safeRequest(
    {
      method: 'GET',
      url: 'https://dummyjson.com/posts',
      params: {
        limit: 12,
        skip: category.length,
      },
    },
    () => ({ posts: [] }),
  );

  return mapOffersToCards(data.posts || [], category);
}

export async function getDestinationCollections(type) {
  if (destinationCollections[type]?.length) {
    return destinationCollections[type];
  }

  const data = await safeRequest(
    {
      method: 'GET',
      url: 'https://dummyjson.com/products',
      params: {
        limit: 12,
        skip: type.length,
      },
    },
    () => ({ products: [] }),
  );

  return mapCollectionToDestinations(
    (data.products || []).map((item) => ({
      title: item.title,
      body: item.description,
    })),
    type,
  );
}
