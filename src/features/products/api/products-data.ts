import type { Product } from "../types"

const PRODUCTS: Product[] = [
  {
    id: "p-bag-1",
    collectionSlug: "bagasse-containers",
    name: "9\" Clamshell 1-compartment",
    pricePkr: 1850,
    imageSrc:
      "https://images.unsplash.com/photo-1604908177099-34e9d1e6ac84?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Clamshell food container",
    inStock: true,
    featured: true,
  },
  {
    id: "p-bag-2",
    collectionSlug: "bagasse-containers",
    name: "16oz Bowl with lid (50 pack)",
    pricePkr: 4200,
    imageSrc:
      "https://images.unsplash.com/photo-1585238341710-4d3ff284fadd?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Paper bowl stack",
    inStock: true,
    featured: false,
  },
  {
    id: "p-bag-3",
    collectionSlug: "bagasse-containers",
    name: "3-compartment tray catering",
    pricePkr: 2650,
    imageSrc:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Catering tray with compartments",
    inStock: false,
    featured: false,
  },
  {
    id: "p-bag-4",
    collectionSlug: "bagasse-containers",
    name: "Sugarcane soup bowl 12oz",
    pricePkr: 3100,
    imageSrc:
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Soup bowl with garnish",
    inStock: true,
    featured: true,
  },
  {
    id: "p-pch-1",
    collectionSlug: "black-pouches",
    name: "Matte black 250g coffee pouch",
    pricePkr: 1150,
    imageSrc:
      "https://images.unsplash.com/photo-1610889556528-9a770e77b9df?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Black coffee bag",
    inStock: true,
    featured: true,
  },
  {
    id: "p-pch-2",
    collectionSlug: "black-pouches",
    name: "Stand-up pouch 500g valve",
    pricePkr: 11200,
    imageSrc:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Coffee beans in packaging",
    inStock: true,
    featured: false,
  },
  {
    id: "p-pch-3",
    collectionSlug: "black-pouches",
    name: "Flat bottom pouch 1kg",
    pricePkr: 15400,
    imageSrc:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Coffee pouches on counter",
    inStock: false,
    featured: false,
  },
  {
    id: "p-pch-4",
    collectionSlug: "black-pouches",
    name: "Sample trio pouch set",
    pricePkr: 2400,
    imageSrc:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Small coffee sample bags",
    inStock: true,
    featured: true,
  },
  {
    id: "p-brw-1",
    collectionSlug: "brownie-boxes",
    name: "9-piece brownie window box",
    pricePkr: 5200,
    imageSrc:
      "https://images.unsplash.com/photo-1607920591413-4ec007e7007b?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Brownies in a box",
    inStock: true,
    featured: true,
  },
  {
    id: "p-brw-2",
    collectionSlug: "brownie-boxes",
    name: "Sliding sleeve rigid box",
    pricePkr: 7800,
    imageSrc:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Chocolate dessert packaging",
    inStock: true,
    featured: false,
  },
  {
    id: "p-brw-3",
    collectionSlug: "brownie-boxes",
    name: "Kraft mailer for 6 brownies",
    pricePkr: 3600,
    imageSrc:
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Brownie stack",
    inStock: true,
    featured: false,
  },
  {
    id: "p-brw-4",
    collectionSlug: "brownie-boxes",
    name: "Magnetic gift box (deep)",
    pricePkr: 9900,
    imageSrc:
      "https://images.unsplash.com/photo-1548848221-0c2e497ed557?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Gift box with ribbon",
    inStock: false,
    featured: true,
  },
  {
    id: "p-cake-1",
    collectionSlug: "cake-boards",
    name: "10\" round drum white",
    pricePkr: 1450,
    imageSrc:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Cake on white board",
    inStock: true,
    featured: true,
  },
  {
    id: "p-cake-2",
    collectionSlug: "cake-boards",
    name: "12\" gold scalloped drum",
    pricePkr: 2100,
    imageSrc:
      "https://images.unsplash.com/photo-1535254973040-607b474bbe50?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Decorated cake",
    inStock: true,
    featured: false,
  },
  {
    id: "p-cake-3",
    collectionSlug: "cake-boards",
    name: "14\" square masonite board",
    pricePkr: 2800,
    imageSrc:
      "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Square cake",
    inStock: true,
    featured: false,
  },
  {
    id: "p-cake-4",
    collectionSlug: "cake-boards",
    name: "Tier separator set (3 heights)",
    pricePkr: 4500,
    imageSrc:
      "https://images.unsplash.com/photo-1562440499-64c9a111713d?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Tiered wedding cake",
    inStock: false,
    featured: true,
  },
]

export function getAllProducts(): Product[] {
  return PRODUCTS
}

export function getProductsByCollectionSlug(collectionSlug: string): Product[] {
  return PRODUCTS.filter((p) => p.collectionSlug === collectionSlug)
}
