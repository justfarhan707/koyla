// Demo locations only. Replace names, descriptions, photos and map destinations
// with verified outlet details before publishing.
export const outlets = [
  { name: 'Mumbra', note: 'A little tribute to the streets where our story began.', area: 'Mumbra, Maharashtra' },
  { name: 'Mira Road', note: 'Same fire. A fresh corner of the city to call home.', area: 'Mira Road, Maharashtra' },
  { name: 'Thane', note: 'Your next catch-up deserves a shawarma stop.', area: 'Thane, Maharashtra' },
  { name: 'Kurla', note: 'For big appetites in the middle of the city buzz.', area: 'Kurla, Mumbai' },
  { name: 'Andheri', note: 'Clock out. Drop by. Let the good rolls begin.', area: 'Andheri, Mumbai' },
  { name: 'Bandra', note: 'Good company. A warm roll. An evening well spent.', area: 'Bandra, Mumbai' },
  { name: 'Bhiwandi', note: 'Bring your people. Bring your appetite.', area: 'Bhiwandi, Maharashtra' },
  { name: 'Kalyan', note: 'A little char for your everyday cravings.', area: 'Kalyan, Maharashtra' },
  { name: 'Borivali', note: 'Make room for a new favourite shawarma ritual.', area: 'Borivali, Mumbai' },
].map((outlet, index) => ({ ...outlet, id: index + 1, photo: '', directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(outlet.area)}` }));
