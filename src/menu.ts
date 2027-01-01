// Edit names and prices here when the menu changes. Prices are in INR.
// Transcribed from the menu image supplied by the user.
export type MenuItem = { name: string; prices: number[] };
export type MenuCategory = { id: string; label: string; title: string; note: string; columns: string[]; items: MenuItem[] };
export const menu: MenuCategory[] = [
  { id: 'shawarma', label: 'Shawarma', title: 'ROLL WITH THE GOOD STUFF.', note: 'Two sizes. Plenty of ways to find your favourite.', columns: ['6 inch', '8 inch'], items: [
    { name: 'Signature Koyla Shawarma', prices: [70, 120] },
    { name: 'Cheese Koyla Shawarma', prices: [80, 130] },
    { name: 'Rumali Roti Shawarma', prices: [90, 140] },
    { name: 'BBQ Chicken Shawarma', prices: [90, 140] },
    { name: 'Mexican Koyla Shawarma', prices: [90, 140] },
    { name: 'Makhani Chicken Shawarma', prices: [100, 150] },
    { name: 'Chicken Tikka Shawarma (Rumali)', prices: [100, 150] },
    { name: 'Peri Peri Chicken Shawarma', prices: [100, 150] },
    { name: 'Chipotle Cheese Shawarma', prices: [100, 150] },
    { name: 'Rumali Cheese Chicken Shawarma', prices: [100, 150] },
    { name: 'New York Style Shawarma', prices: [110, 160] },
    { name: 'Butter Chicken Shawarma', prices: [120, 170] },
    { name: 'Schezwan Chicken Shawarma', prices: [120, 170] },
    { name: 'Death by Cheese Shawarma', prices: [120, 170] },
    { name: 'Al Bait Shawarma (Arabic)', prices: [130, 180] },
    { name: 'Overload Chicken Shawarma', prices: [130, 180] },
  ] },
  { id: 'salads', label: 'Chicken Salads', title: 'BIG FLAVOUR. BY THE BOWL.', note: 'Your chicken favourites, with a different kind of crunch.', columns: ['Price'], items: [
    { name: 'Roasted Chicken Salad', prices: [150] },
    { name: 'Yoghurt Chicken Salad', prices: [160] },
    { name: 'Tandoori Chicken Salad', prices: [170] },
    { name: 'Peri Peri Chicken Salad', prices: [180] },
    { name: 'Schezwan Chicken Salad', prices: [180] },
    { name: 'BBQ Chicken Salad', prices: [180] },
    { name: 'Makhani Chicken Salad', prices: [180] },
    { name: 'Chipotle Chicken Salad', prices: [180] },
    { name: 'No Fat Salad', prices: [200] },
  ] },
  { id: 'platters', label: 'Platters', title: 'GOOD THINGS COME IN TWOS.', note: 'Serves 2. Bring someone with a good appetite.', columns: ['Price'], items: [
    { name: 'Signature Chicken Platter', prices: [250] },
    { name: 'Peri Peri Chicken Platter', prices: [260] },
    { name: 'Mexican Chicken Platter', prices: [270] },
    { name: 'BBQ Chicken Platter', prices: [270] },
    { name: 'Cheesy Chipotle Chicken Platter', prices: [270] },
    { name: 'Cheesy Jalepeno Chicken Platter', prices: [270] },
    { name: 'Schezwan Chicken Platter', prices: [270] },
    { name: 'Makhani Chicken Platter', prices: [270] },
    { name: 'Tandoori Chicken Platter', prices: [270] },
    { name: 'Butter Chicken Platter', prices: [280] },
  ] },
];
