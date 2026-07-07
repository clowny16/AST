import { db } from '@/lib/db';

interface ProductInput {
  title: string;
  description: string;
  price: number;
  sizes: string;
  category: string;
  rating: number;
  reviewCount: number;
  image: string;
  isFeatured: boolean;
  isNew: boolean;
  isBestSeller: boolean;
}

const products: ProductInput[] = [
  { title: "Classic Crew Neck T-Shirt", description: "Soft cotton everyday crew neck t-shirt for casual wear.", price: 19.99, sizes: "XS-XL", category: "Womens", rating: 4.2, reviewCount: 18, image: "/images/products/womens-crew-neck-tshirt.png", isFeatured: false, isNew: false, isBestSeller: true },
  { title: "High-Waist Skinny Jeans", description: "Stretch denim jeans with a flattering high-rise fit.", price: 49.99, sizes: "26-34", category: "Womens", rating: 4.5, reviewCount: 32, image: "/images/products/womens-skinny-jeans.png", isFeatured: true, isNew: false, isBestSeller: true },
  { title: "Oversized Hoodie", description: "Cozy fleece-lined hoodie with kangaroo pocket.", price: 39.99, sizes: "S-XL", category: "Womens", rating: 4.7, reviewCount: 45, image: "/images/products/womens-oversized-hoodie.png", isFeatured: true, isNew: false, isBestSeller: true },
  { title: "Cropped Ribbed Tank Top", description: "Stretch ribbed crop top for everyday styling.", price: 17.99, sizes: "XS-L", category: "Womens", rating: 4.1, reviewCount: 12, image: "/images/products/womens-cropped-tank.png", isFeatured: false, isNew: true, isBestSeller: false },
  { title: "Denim Jacket", description: "Classic button-up denim jacket with front pockets.", price: 59.99, sizes: "S-XL", category: "Womens", rating: 4.6, reviewCount: 28, image: "/images/products/womens-denim-jacket.png", isFeatured: true, isNew: false, isBestSeller: false },
  { title: "Floral Wrap Dress", description: "Lightweight wrap dress with floral print.", price: 54.99, sizes: "XS-XL", category: "Womens", rating: 4.4, reviewCount: 21, image: "/images/products/womens-floral-dress.png", isFeatured: false, isNew: true, isBestSeller: false },
  { title: "Pleated Mini Skirt", description: "Stylish pleated skirt for casual outings.", price: 34.99, sizes: "XS-L", category: "Womens", rating: 4.0, reviewCount: 15, image: "/images/products/womens-pleated-skirt.png", isFeatured: false, isNew: true, isBestSeller: false },
  { title: "Relaxed Fit Joggers", description: "Soft cotton joggers with elastic waistband.", price: 32.99, sizes: "S-XL", category: "Womens", rating: 4.3, reviewCount: 22, image: "/images/products/womens-joggers.png", isFeatured: false, isNew: false, isBestSeller: false },
  { title: "Satin Button-Up Shirt", description: "Elegant satin shirt for work or evening wear.", price: 44.99, sizes: "XS-XL", category: "Womens", rating: 4.5, reviewCount: 19, image: "/images/products/womens-satin-shirt.png", isFeatured: true, isNew: false, isBestSeller: false },
  { title: "Knit Cardigan", description: "Warm open-front knit cardigan.", price: 46.99, sizes: "S-XL", category: "Womens", rating: 4.6, reviewCount: 26, image: "/images/products/womens-knit-cardigan.png", isFeatured: false, isNew: false, isBestSeller: true },
  { title: "Wide-Leg Trousers", description: "Comfortable high-rise wide-leg pants.", price: 42.99, sizes: "26-34", category: "Womens", rating: 4.4, reviewCount: 17, image: "/images/products/womens-wide-leg-trousers.png", isFeatured: false, isNew: true, isBestSeller: false },
  { title: "Graphic Print Tee", description: "Trendy printed t-shirt with relaxed fit.", price: 21.99, sizes: "XS-XL", category: "Womens", rating: 4.1, reviewCount: 14, image: "/images/products/womens-graphic-tee.png", isFeatured: false, isNew: false, isBestSeller: false },
  { title: "Cargo Pants", description: "Functional cargo pants with multiple pockets.", price: 47.99, sizes: "26-34", category: "Womens", rating: 4.3, reviewCount: 20, image: "/images/products/womens-cargo-pants.png", isFeatured: false, isNew: false, isBestSeller: false },
  { title: "Puff Sleeve Blouse", description: "Elegant blouse with stylish puff sleeves.", price: 38.99, sizes: "XS-L", category: "Womens", rating: 4.5, reviewCount: 16, image: "/images/products/womens-puff-sleeve-blouse.png", isFeatured: true, isNew: true, isBestSeller: false },
  { title: "Athleisure Leggings", description: "High-stretch leggings for workouts and casual wear.", price: 29.99, sizes: "XS-XL", category: "Womens", rating: 4.7, reviewCount: 38, image: "/images/products/womens-leggings.png", isFeatured: false, isNew: false, isBestSeller: true },
  { title: "Zip-Up Sweatshirt", description: "Comfortable zip-front sweatshirt with soft lining.", price: 41.99, sizes: "S-XL", category: "Womens", rating: 4.2, reviewCount: 13, image: "/images/products/womens-zip-sweatshirt.png", isFeatured: false, isNew: false, isBestSeller: false },
  { title: "Linen Shorts", description: "Breathable linen shorts with drawstring waist.", price: 27.99, sizes: "XS-L", category: "Womens", rating: 4.3, reviewCount: 11, image: "/images/products/womens-linen-shorts.png", isFeatured: false, isNew: true, isBestSeller: false },
  { title: "Polo T-Shirt", description: "Smart casual polo with breathable cotton fabric.", price: 24.99, sizes: "S-XL", category: "Womens", rating: 4.0, reviewCount: 9, image: "/images/products/womens-polo-tshirt.png", isFeatured: false, isNew: false, isBestSeller: false },
  { title: "Quilted Puffer Vest", description: "Lightweight insulated vest for layering.", price: 52.99, sizes: "S-XL", category: "Womens", rating: 4.6, reviewCount: 24, image: "/images/products/womens-puffer-vest.png", isFeatured: false, isNew: true, isBestSeller: false },
  { title: "Maxi Summer Dress", description: "Flowing sleeveless maxi dress for warm weather.", price: 56.99, sizes: "XS-XL", category: "Womens", rating: 4.8, reviewCount: 30, image: "/images/products/womens-maxi-dress.png", isFeatured: true, isNew: true, isBestSeller: true },
  { title: "Essential Crew Neck T-Shirt", description: "Premium cotton t-shirt with classic fit.", price: 19.99, sizes: "S-XXL", category: "Mens", rating: 4.3, reviewCount: 35, image: "/images/products/mens-crew-neck-tshirt.png", isFeatured: false, isNew: false, isBestSeller: true },
  { title: "Slim Fit Jeans", description: "Modern slim-fit denim jeans with stretch fabric.", price: 54.99, sizes: "30-40", category: "Mens", rating: 4.5, reviewCount: 27, image: "/images/products/mens-slim-jeans.png", isFeatured: true, isNew: false, isBestSeller: true },
  { title: "Pullover Hoodie", description: "Warm fleece hoodie with adjustable drawstring.", price: 42.99, sizes: "S-XXL", category: "Mens", rating: 4.6, reviewCount: 42, image: "/images/products/mens-pullover-hoodie.png", isFeatured: true, isNew: false, isBestSeller: true },
  { title: "Polo Shirt", description: "Smart casual polo shirt with breathable fabric.", price: 29.99, sizes: "S-XXL", category: "Mens", rating: 4.2, reviewCount: 18, image: "/images/products/mens-polo-shirt.png", isFeatured: false, isNew: false, isBestSeller: false },
  { title: "Bomber Jacket", description: "Lightweight bomber jacket with zip closure.", price: 69.99, sizes: "S-XXL", category: "Mens", rating: 4.7, reviewCount: 31, image: "/images/products/mens-bomber-jacket.png", isFeatured: true, isNew: false, isBestSeller: false },
  { title: "Chino Pants", description: "Classic cotton chinos suitable for work or casual wear.", price: 49.99, sizes: "30-40", category: "Mens", rating: 4.4, reviewCount: 23, image: "/images/products/mens-chino-pants.png", isFeatured: false, isNew: false, isBestSeller: true },
  { title: "Cargo Shorts", description: "Durable cargo shorts with utility pockets.", price: 34.99, sizes: "30-40", category: "Mens", rating: 4.1, reviewCount: 16, image: "/images/products/mens-cargo-shorts.png", isFeatured: false, isNew: false, isBestSeller: false },
  { title: "Flannel Shirt", description: "Soft plaid flannel shirt for cooler days.", price: 39.99, sizes: "S-XXL", category: "Mens", rating: 4.5, reviewCount: 20, image: "/images/products/mens-flannel-shirt.png", isFeatured: false, isNew: false, isBestSeller: false },
  { title: "Denim Jacket", description: "Timeless denim jacket with button closure.", price: 64.99, sizes: "S-XXL", category: "Mens", rating: 4.6, reviewCount: 25, image: "/images/products/mens-denim-jacket.png", isFeatured: true, isNew: false, isBestSeller: false },
  { title: "Athletic Joggers", description: "Stretch joggers with tapered fit.", price: 36.99, sizes: "S-XXL", category: "Mens", rating: 4.3, reviewCount: 19, image: "/images/products/mens-joggers.png", isFeatured: false, isNew: false, isBestSeller: false },
  { title: "Graphic Hoodie", description: "Casual hoodie featuring modern graphic print.", price: 44.99, sizes: "S-XXL", category: "Mens", rating: 4.2, reviewCount: 14, image: "/images/products/mens-graphic-hoodie.png", isFeatured: false, isNew: true, isBestSeller: false },
  { title: "V-Neck Sweater", description: "Soft knit sweater perfect for layering.", price: 47.99, sizes: "S-XXL", category: "Mens", rating: 4.5, reviewCount: 22, image: "/images/products/mens-vneck-sweater.png", isFeatured: false, isNew: false, isBestSeller: false },
  { title: "Linen Shirt", description: "Breathable linen shirt for summer comfort.", price: 41.99, sizes: "S-XXL", category: "Mens", rating: 4.4, reviewCount: 17, image: "/images/products/mens-linen-shirt.png", isFeatured: false, isNew: true, isBestSeller: false },
  { title: "Crew Neck Sweatshirt", description: "Everyday sweatshirt with brushed fleece interior.", price: 35.99, sizes: "S-XXL", category: "Mens", rating: 4.3, reviewCount: 21, image: "/images/products/mens-crew-sweatshirt.png", isFeatured: false, isNew: false, isBestSeller: false },
  { title: "Utility Overshirt", description: "Heavyweight overshirt with chest pockets.", price: 51.99, sizes: "S-XXL", category: "Mens", rating: 4.6, reviewCount: 15, image: "/images/products/mens-overshirt.png", isFeatured: false, isNew: true, isBestSeller: false },
  { title: "Performance T-Shirt", description: "Moisture-wicking athletic performance tee.", price: 27.99, sizes: "S-XXL", category: "Mens", rating: 4.1, reviewCount: 10, image: "/images/products/mens-performance-tee.png", isFeatured: false, isNew: false, isBestSeller: false },
  { title: "Relaxed Fit Shorts", description: "Comfortable cotton shorts with elastic waistband.", price: 28.99, sizes: "S-XXL", category: "Mens", rating: 4.0, reviewCount: 12, image: "/images/products/mens-relaxed-shorts.png", isFeatured: false, isNew: false, isBestSeller: false },
  { title: "Quilted Vest", description: "Lightweight insulated vest for outdoor wear.", price: 55.99, sizes: "S-XXL", category: "Mens", rating: 4.5, reviewCount: 18, image: "/images/products/mens-quilted-vest.png", isFeatured: false, isNew: true, isBestSeller: false },
  { title: "Henley Long Sleeve T-Shirt", description: "Classic three-button Henley in soft cotton.", price: 31.99, sizes: "S-XXL", category: "Mens", rating: 4.2, reviewCount: 13, image: "/images/products/mens-henley.png", isFeatured: false, isNew: false, isBestSeller: false },
  { title: "Puffer Jacket", description: "Warm insulated jacket for winter weather.", price: 89.99, sizes: "S-XXL", category: "Mens", rating: 4.8, reviewCount: 35, image: "/images/products/mens-puffer-jacket.png", isFeatured: true, isNew: true, isBestSeller: true },
  { title: "Kids Graphic T-Shirt", description: "Fun printed cotton t-shirt for everyday wear.", price: 14.99, sizes: "2Y-10Y", category: "Kids", rating: 4.4, reviewCount: 22, image: "/images/products/kids-graphic-tshirt.png", isFeatured: false, isNew: false, isBestSeller: true },
  { title: "Kids Denim Overalls", description: "Durable denim overalls with adjustable straps.", price: 29.99, sizes: "2Y-10Y", category: "Kids", rating: 4.6, reviewCount: 18, image: "/images/products/kids-denim-overalls.png", isFeatured: true, isNew: false, isBestSeller: true },
  { title: "Kids Hoodie", description: "Soft fleece hoodie with front pocket.", price: 24.99, sizes: "2Y-10Y", category: "Kids", rating: 4.5, reviewCount: 25, image: "/images/products/kids-hoodie.png", isFeatured: false, isNew: false, isBestSeller: true },
  { title: "Kids Jogger Pants", description: "Comfortable cotton joggers with elastic cuffs.", price: 21.99, sizes: "2Y-10Y", category: "Kids", rating: 4.3, reviewCount: 15, image: "/images/products/kids-joggers.png", isFeatured: false, isNew: false, isBestSeller: false },
  { title: "Kids Polo Shirt", description: "Smart casual polo for school and outings.", price: 18.99, sizes: "2Y-10Y", category: "Kids", rating: 4.2, reviewCount: 11, image: "/images/products/kids-polo.png", isFeatured: false, isNew: false, isBestSeller: false },
  { title: "Kids Denim Jacket", description: "Classic denim jacket with button front.", price: 34.99, sizes: "2Y-10Y", category: "Kids", rating: 4.7, reviewCount: 20, image: "/images/products/kids-denim-jacket.png", isFeatured: true, isNew: false, isBestSeller: false },
  { title: "Kids Leggings", description: "Stretch leggings for active play.", price: 16.99, sizes: "2Y-10Y", category: "Kids", rating: 4.4, reviewCount: 17, image: "/images/products/kids-leggings.png", isFeatured: false, isNew: true, isBestSeller: false },
  { title: "Kids Puffer Vest", description: "Lightweight quilted vest for layering.", price: 27.99, sizes: "2Y-10Y", category: "Kids", rating: 4.5, reviewCount: 13, image: "/images/products/kids-puffer-vest.png", isFeatured: false, isNew: true, isBestSeller: false },
  { title: "Kids Sweatshirt", description: "Cozy crew neck sweatshirt for everyday comfort.", price: 22.99, sizes: "2Y-10Y", category: "Kids", rating: 4.3, reviewCount: 19, image: "/images/products/kids-sweatshirt.png", isFeatured: false, isNew: false, isBestSeller: false },
  { title: "Kids Shorts Set", description: "Matching t-shirt and shorts outfit for summer.", price: 26.99, sizes: "2Y-10Y", category: "Kids", rating: 4.6, reviewCount: 24, image: "/images/products/kids-shorts-set.png", isFeatured: true, isNew: true, isBestSeller: true },
];

async function seed() {
  console.log("Seeding database...");
  await db.product.deleteMany();
  for (const product of products) {
    await db.product.create({ data: product });
  }
  console.log("Seeded " + products.length + " products");
  const count = await db.product.count();
  console.log("Total products in DB: " + count);
}

seed()
  .catch(console.error)
  .finally(() => process.exit(0));