import { safeRequest } from './client';

const mockLocations = [
  { id: '1', name: 'Mumbai, Maharashtra', lat: 19.076, lon: 72.877, country: 'India' },
  { id: '2', name: 'Pune, Maharashtra', lat: 18.520, lon: 73.856, country: 'India' },
  { id: '3', name: 'Delhi, India', lat: 28.704, lon: 77.102, country: 'India' },
  { id: '4', name: 'New Delhi, India', lat: 28.613, lon: 77.209, country: 'India' },
  { id: '5', name: 'Bangalore, Karnataka', lat: 12.971, lon: 77.594, country: 'India' },
  { id: '6', name: 'Hyderabad, Telangana', lat: 17.385, lon: 78.486, country: 'India' },
  { id: '7', name: 'Chennai, Tamil Nadu', lat: 13.082, lon: 80.270, country: 'India' },
  { id: '8', name: 'Goa, India', lat: 15.299, lon: 74.124, country: 'India' },
  { id: '9', name: 'Agra, Uttar Pradesh', lat: 27.176, lon: 78.008, country: 'India' },
  { id: '10', name: 'Dubai, UAE', lat: 25.204, lon: 55.270, country: 'UAE' },
  { id: '11', name: 'Bangkok, Thailand', lat: 13.756, lon: 100.501, country: 'Thailand' },
  { id: '12', name: 'Singapore', lat: 1.352, lon: 103.819, country: 'Singapore' },
  { id: '13', name: 'London, UK', lat: 51.507, lon: -0.127, country: 'UK' },
  { id: '14', name: 'Paris, France', lat: 48.856, lon: 2.352, country: 'France' }
];

export async function searchLocations(searchText) {
  if (!searchText || searchText.trim().length < 2) return [];

  return new Promise((resolve) => {
    setTimeout(() => {
      const lowerSearch = searchText.toLowerCase();
      const results = mockLocations.filter(loc => loc.name.toLowerCase().includes(lowerSearch));
      resolve(results);
    }, 300);
  });
}
