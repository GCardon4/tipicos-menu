import type { StaticImageData } from "next/image";
import type { Locale } from "@/lib/i18n/config";
import babyBeefImg from "@/public/images/baby-beef.png";
import bandejaPaisaImg from "@/public/images/bandeja-paisa.png";
import entradasImg from "@/public/images/screen.png";
import polloImg from "@/public/images/crispy.png";
import pescadosImg from "@/public/images/sea-bass.png";

export type Localized = Record<Locale, string>;

export interface MenuItem {
  id: string;
  /** Precio en COP, sin formato. */
  price: number;
  name: Localized;
  /** Ingredientes u opciones del plato. */
  details?: Localized;
}

export interface MenuCategory {
  id: string;
  name: Localized;
  /** Nota común a toda la categoría (ej. acompañamientos). */
  note?: Localized;
  /** Foto de portada de la sección (solo si muestra un plato real de la carta). */
  image?: { src: StaticImageData; alt: Localized };
  items: MenuItem[];
}

const L = (es: string, en: string, fr: string): Localized => ({ es, en, fr });
/** Mismo texto en los tres idiomas (nombres propios). */
const same = (text: string): Localized => L(text, text, text);

const juiceFlavors = L(
  "Guanábana, Mango, Mora o Maracuyá",
  "Soursop, Mango, Andean Blackberry or Passion Fruit",
  "Corossol, Mangue, Mûre des Andes ou Fruit de la Passion",
);

export const menu: MenuCategory[] = [
  {
    id: "entradas",
    name: L("Entradas", "Starters", "Entrées"),
    image: {
      src: entradasImg,
      alt: L(
        "Empanadas y croquetas doradas con salsas sobre una pizarra",
        "Golden empanadas and croquettes with dipping sauces on a slate board",
        "Empanadas et croquettes dorées avec sauces sur une ardoise",
      ),
    },
    items: [
      {
        id: "ceviche-chicharron",
        price: 25000,
        name: L("Ceviche de Chicharrón", "Pork Rind Ceviche", "Ceviche de Couenne Croustillante"),
      },
      {
        id: "chorizo-arepa-hogao",
        price: 15000,
        name: L(
          "Chorizo con Arepa y Hogao",
          "Sausage with Arepa and Hogao",
          "Saucisse avec Arepa et Hogao",
        ),
      },
      {
        id: "ceviche-camaron",
        price: 27000,
        name: L("Ceviche de Camarón", "Shrimp Ceviche", "Ceviche de Crevettes"),
      },
      {
        id: "patacon-guacamole",
        price: 15000,
        name: L(
          "Patacón con Guacamole",
          "Patacón (Fried Plantain) with Guacamole",
          "Patacón (Banane Plantain Frite) au Guacamole",
        ),
      },
      {
        id: "morcilla-arepa-hogao",
        price: 17000,
        name: L(
          "Morcilla con Arepa y Hogao",
          "Blood Sausage with Arepa and Hogao",
          "Boudin Noir avec Arepa et Hogao",
        ),
      },
    ],
  },
  {
    id: "desayunos",
    name: L("Desayunos", "Breakfast", "Petits-déjeuners"),
    items: [
      {
        id: "calentao",
        price: 20000,
        name: same("Calentao"),
        details: L(
          "Res, Cerdo, Chorizo o Chicharrón (mismo precio)",
          "Beef, Pork, Sausage or Pork Rind (same price)",
          "Bœuf, Porc, Saucisse ou Couenne Croustillante (même prix)",
        ),
      },
      {
        id: "desayuno-americano",
        price: 15000,
        name: L("Desayuno Americano", "American Breakfast", "Petit-déjeuner Américain"),
        details: L(
          "Huevos al gusto, Salchicha, Jugo de Naranja, Arepa, Quesito",
          "Eggs any style, Sausage, Orange Juice, Arepa, Quesito (fresh cheese)",
          "Œufs au choix, Saucisse, Jus d'Orange, Arepa, Quesito (fromage frais)",
        ),
      },
      {
        id: "arepa-quesito-chocolate",
        price: 12000,
        name: L(
          "Arepa, Quesito, Chocolate",
          "Arepa, Cheese and Hot Chocolate",
          "Arepa, Fromage Frais et Chocolat Chaud",
        ),
      },
    ],
  },
  {
    id: "tipicos",
    name: L("Típicos", "Traditional Dishes", "Plats Typiques"),
    image: {
      src: bandejaPaisaImg,
      alt: L(
        "Bandeja paisa servida sobre mesa de madera",
        "Bandeja paisa served on a wooden table",
        "Bandeja paisa servie sur une table en bois",
      ),
    },
    items: [
      {
        id: "bandeja-paisa",
        price: 38000,
        name: same("Bandeja Paisa"),
        details: L(
          "Frijoles, Arroz, Ensalada, Huevo, Arepa, Chorizo, Tajada de Maduro, Chicharrón, Carne Molida, Aguacate",
          "Beans, Rice, Salad, Egg, Arepa, Sausage, Sweet Plantain Slice, Pork Rind, Ground Beef, Avocado",
          "Haricots, Riz, Salade, Œuf, Arepa, Saucisse, Tranche de Banane Plantain Mûre, Couenne Croustillante, Bœuf Haché, Avocat",
        ),
      },
      {
        id: "cazuela-frijoles",
        price: 38000,
        name: L("Cazuela de Frijoles", "Bean Casserole", "Cassolette de Haricots"),
      },
    ],
  },
  {
    id: "premium",
    name: same("Premium"),
    items: [
      {
        id: "parrilla-el-toro",
        price: 60000,
        name: same("Parrilla El Toro"),
        details: L(
          "Res, Cerdo, Pollo, Chicharrón, Chorizo, Papas Fritas",
          "Beef, Pork, Chicken, Pork Rind, Sausage, French Fries",
          "Bœuf, Porc, Poulet, Couenne Croustillante, Saucisse, Frites",
        ),
      },
      {
        id: "picada-dos",
        price: 75000,
        name: L("Picada para Dos", "Sharing Platter for Two", "Plateau à Partager pour Deux"),
      },
      {
        id: "picada-cuatro",
        price: 135000,
        name: L("Picada para Cuatro", "Sharing Platter for Four", "Plateau à Partager pour Quatre"),
      },
    ],
  },
  {
    id: "sancochos",
    name: L("Sancochos", "Hearty Soups", "Soupes et Sancochos"),
    items: [
      {
        id: "mondongo",
        price: 33000,
        name: L("Mondongo", "Mondongo (Tripe Soup)", "Mondongo (Soupe de Tripes)"),
      },
      {
        id: "sancocho-gallina",
        price: 33000,
        name: L("Sancocho de Gallina", "Hen Sancocho Stew", "Sancocho de Poule"),
      },
      {
        id: "ajiaco",
        price: 35000,
        name: L(
          "Ajiaco",
          "Ajiaco (Chicken and Potato Soup)",
          "Ajiaco (Soupe de Poulet et Pommes de Terre)",
        ),
      },
    ],
  },
  {
    id: "parrilla",
    name: L("Parrilla", "Grill", "Grillades"),
    image: {
      src: babyBeefImg,
      alt: L(
        "Corte de res a las brasas sobre la parrilla",
        "Beef cut over hot coals on the grill",
        "Pièce de bœuf sur la braise du gril",
      ),
    },
    note: L(
      "Acompañados de Papas a la Francesa, Chimichurri, Aguacate y Arepa con Mozzarella",
      "Served with French Fries, Chimichurri, Avocado and Arepa with Mozzarella",
      "Servis avec Frites, Chimichurri, Avocat et Arepa à la Mozzarella",
    ),
    items: [
      { id: "filet-mignon", price: 68000, name: same("Filet Mignon") },
      {
        id: "punta-de-anca",
        price: 58000,
        name: L("Punta de Anca", "Punta de Anca (Tri-Tip)", "Punta de Anca (Aiguillette de Rumsteck)"),
      },
      { id: "churrasco", price: 58000, name: same("Churrasco") },
      { id: "baby-beef", price: 65000, name: same("Baby Beef") },
      {
        id: "costillas-bbq",
        price: 63000,
        name: L("Costillas BBQ", "BBQ Ribs", "Travers de Porc BBQ"),
      },
    ],
  },
  {
    id: "pescados",
    name: L("Pescados", "Fish", "Poissons"),
    image: {
      src: pescadosImg,
      alt: L(
        "Filete de pescado a la parrilla con espárragos y salsa de limón",
        "Grilled fish fillet with asparagus and lemon butter sauce",
        "Filet de poisson grillé avec asperges et sauce au citron",
      ),
    },
    items: [
      {
        id: "trucha-guatapense",
        price: 60000,
        name: L("Trucha Guatapense", "Guatapé-style Trout", "Truite à la Mode de Guatapé"),
      },
      {
        id: "trucha-frita",
        price: 38000,
        name: L("Trucha Frita", "Fried Trout", "Truite Frite"),
      },
      {
        id: "trucha-ajillo",
        price: 38000,
        name: L("Trucha al Ajillo", "Garlic Trout", "Truite à l'Ail"),
      },
      {
        id: "salmon-guatapense",
        price: 70000,
        name: L("Salmón Guatapense", "Guatapé-style Salmon", "Saumon à la Mode de Guatapé"),
      },
      {
        id: "salmon-parrilla",
        price: 60000,
        name: L("Salmón a la Parrilla", "Grilled Salmon", "Saumon Grillé"),
      },
      {
        id: "salmon-ajillo",
        price: 60000,
        name: L("Salmón al Ajillo", "Garlic Salmon", "Saumon à l'Ail"),
      },
    ],
  },
  {
    id: "pollo",
    name: L("Pollo", "Chicken", "Poulet"),
    image: {
      src: polloImg,
      alt: L(
        "Pollo asado dorado con limón, ajo y hierbas sobre una tabla de madera",
        "Golden roast chicken with lemon, garlic and herbs on a wooden board",
        "Poulet rôti doré au citron, à l'ail et aux herbes sur une planche en bois",
      ),
    },
    note: L(
      "Acompañados de Papas a la Francesa, Ensalada y Patacón",
      "Served with French Fries, Salad and Patacón (Fried Plantain)",
      "Servis avec Frites, Salade et Patacón (Banane Plantain Frite)",
    ),
    items: [
      {
        id: "pechuga-champinones",
        price: 55000,
        name: L(
          "Pechuga en Salsa de Champiñones",
          "Chicken Breast in Mushroom Sauce",
          "Blanc de Poulet Sauce aux Champignons",
        ),
      },
      {
        id: "pechuga-gratinada",
        price: 55000,
        name: L("Pechuga Gratinada", "Chicken Breast au Gratin", "Blanc de Poulet Gratiné"),
      },
      {
        id: "pechuga-milanesa",
        price: 38000,
        name: L("Pechuga a la Milanesa", "Breaded Chicken Breast", "Blanc de Poulet Pané"),
      },
      {
        id: "pechuga-plancha",
        price: 38000,
        name: L("Pechuga a la Plancha", "Grilled Chicken Breast", "Blanc de Poulet à la Plancha"),
      },
      {
        id: "pechuga-camarones",
        price: 58000,
        name: L(
          "Pechuga en Camarones",
          "Chicken Breast with Shrimp",
          "Blanc de Poulet aux Crevettes",
        ),
      },
    ],
  },
  {
    id: "sopas",
    name: L("Sopas", "Soups", "Soupes"),
    items: [
      {
        id: "sopa-del-dia",
        price: 10000,
        name: L("Sopa del Día", "Soup of the Day", "Soupe du Jour"),
      },
      {
        id: "porcion-frijoles",
        price: 10000,
        name: L("Porción de Frijoles", "Side of Beans", "Portion de Haricots"),
      },
      {
        id: "consome-bagre",
        price: 10000,
        name: L("Consomé de Bagre", "Catfish Consommé", "Consommé de Poisson-chat"),
      },
    ],
  },
  {
    id: "bebidas",
    name: L("Bebidas", "Drinks", "Boissons"),
    items: [
      {
        id: "jugo-agua",
        price: 8000,
        name: L("Jugo Natural en Agua", "Fresh Juice with Water", "Jus Naturel à l'Eau"),
        details: juiceFlavors,
      },
      {
        id: "jugo-leche",
        price: 10000,
        name: L("Jugo Natural en Leche", "Fresh Juice with Milk", "Jus Naturel au Lait"),
        details: juiceFlavors,
      },
      { id: "milo", price: 12000, name: same("Milo") },
      {
        id: "limonada-natural",
        price: 8000,
        name: L("Limonada Natural", "Fresh Lemonade", "Citronnade Maison"),
      },
      {
        id: "limonada-coco",
        price: 12000,
        name: L("Limonada de Coco", "Coconut Lemonade", "Citronnade à la Noix de Coco"),
      },
      {
        id: "limonada-cereza",
        price: 12000,
        name: L("Limonada de Cereza", "Cherry Lemonade", "Citronnade à la Cerise"),
      },
      {
        id: "limonada-yerbabuena",
        price: 12000,
        name: L("Limonada de Yerbabuena", "Mint Lemonade", "Citronnade à la Menthe"),
      },
      {
        id: "guarapo",
        price: 5000,
        name: L("Guarapo", "Guarapo (Sugarcane Drink)", "Guarapo (Boisson à la Canne à Sucre)"),
      },
      {
        id: "jarra-guarapo",
        price: 25000,
        name: L("Jarra de Guarapo", "Pitcher of Guarapo", "Carafe de Guarapo"),
      },
      {
        id: "jarra-refajo",
        price: 40000,
        name: L(
          "Jarra de Refajo",
          "Pitcher of Refajo (Beer and Soda)",
          "Carafe de Refajo (Bière et Soda)",
        ),
      },
      {
        id: "jarra-limonada",
        price: 25000,
        name: L("Jarra de Limonada Natural", "Pitcher of Fresh Lemonade", "Carafe de Citronnade Maison"),
      },
      { id: "gaseosa", price: 5000, name: L("Gaseosa", "Soft Drink", "Soda") },
      {
        id: "cerveza-nacional",
        price: 7000,
        name: L("Cerveza Nacional", "Colombian Beer", "Bière Colombienne"),
      },
    ],
  },
  {
    id: "cocteles",
    name: L("Cocteles", "Cocktails", "Cocktails"),
    items: [
      { id: "mojito", price: 28000, name: same("Mojito") },
      { id: "margarita", price: 28000, name: same("Margarita") },
      { id: "tequila-sunrise", price: 28000, name: same("Tequila Sunrise") },
      {
        id: "tinto-de-verano",
        price: 30000,
        name: L(
          "Tinto de Verano",
          "Tinto de Verano (Red Wine and Lemon Soda)",
          "Tinto de Verano (Vin Rouge et Limonade)",
        ),
      },
      { id: "daiquiri", price: 28000, name: same("Daiquiri") },
    ],
  },
];
