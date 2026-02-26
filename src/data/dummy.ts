import type { Category, MenuItem } from '../types';

export const categories: Category[] = [
  { id: 'all', name: 'All', icon: 'Utensils' },
  { id: 'burger', name: 'Burgers', icon: 'Beef' },
  { id: 'pizza', name: 'Pizza', icon: 'Pizza' },
  { id: 'drinks', name: 'Drinks', icon: 'Coffee' },
  { id: 'dessert', name: 'Desserts', icon: 'IceCream' },
];

export const menuItems: MenuItem[] = [
  // Burgers
  {
    id: '1', name: 'Classic Cheeseburger',
    description: 'Angus beef patty, aged cheddar, butter lettuce, tomato, house sauce on a brioche bun.',
    price: 12.99, categoryId: 'burger',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&crop=center&w=600&h=450&q=80',
  },
  {
    id: '2', name: 'Double Bacon Smash',
    description: 'Two smashed beef patties, crispy applewood bacon, caramelized onions, melted provolone.',
    price: 15.49, categoryId: 'burger',
    image: 'https://images.unsplash.com/photo-1624900043496-eefdb73dadf6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?auto=format&fit=crop&crop=center&w=600&h=450&q=80',
  },
  {
    id: '8', name: 'Spicy Crispy Chicken',
    description: 'Buttermilk fried chicken breast, spicy slaw, pickles, hot honey glaze.',
    price: 13.50, categoryId: 'burger',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&crop=center&w=600&h=450&q=80',
  },
  // Pizzas
  {
    id: '3', name: 'Margherita Rustica',
    description: 'San Marzano tomato base, fresh buffalo mozzarella, basil leaves, extra virgin olive oil.',
    price: 14.00, categoryId: 'pizza',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&crop=center&w=600&h=450&q=80',
  },
  {
    id: '4', name: 'Pepperoni Feast',
    description: 'Loaded with double spicy pepperoni, mozzarella blend, and a hot honey drizzle.',
    price: 16.50, categoryId: 'pizza',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&crop=center&w=600&h=450&q=80',
  },
  {
    id: '9', name: 'Truffle Mushroom',
    description: 'White garlic base, roasted wild mushrooms, truffle oil, parmesan shavings.',
    price: 18.00, categoryId: 'pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&crop=center&w=600&h=450&q=80',
  },
  // Drinks
  {
    id: '5', name: 'Iced Caramel Latte',
    description: 'Freshly pulled espresso over ice, whole milk, and rich caramel syrup.',
    price: 4.50, categoryId: 'drinks',
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&crop=center&w=600&h=450&q=80',
  },
  {
    id: '6', name: 'Mixed Berry Smoothie',
    description: 'Strawberries, blueberries, raspberries blended with greek yogurt and agave.',
    price: 5.99, categoryId: 'drinks',
    image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&crop=center&w=600&h=450&q=80',
  },
  {
    id: '10', name: 'Matcha Green Tea',
    description: 'Ceremonial grade matcha whisked with oat milk and a touch of vanilla.',
    price: 5.50, categoryId: 'drinks',
    image: 'https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?auto=format&fit=crop&crop=center&w=600&h=450&q=80',
  },
  // Desserts
  {
    id: '7', name: 'Chocolate Lava Cake',
    description: 'Warm dark chocolate cake with a molten center, dusted with powdered sugar.',
    price: 7.99, categoryId: 'dessert',
    image: 'https://images.unsplash.com/photo-1673551490812-eaee2e9bf0ef?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?auto=format&fit=crop&crop=center&w=600&h=450&q=80',
  },
  {
    id: '11', name: 'New York Cheesecake',
    description: 'Classic rich cream cheese filling on a buttery graham cracker crust.',
    price: 6.50, categoryId: 'dessert',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&crop=center&w=600&h=450&q=80',
  },
];