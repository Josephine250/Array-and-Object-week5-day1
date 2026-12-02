const products = [
  { id: 1, name: "Avocado", category: "fruit", price: 200, stock: 120, rating: 4.6 },
  { id: 2, name: "Mango", category: "fruit", price: 300, stock: 0, rating: 4.8 },
  { id: 3, name: "Irish potato", category: "vegetable", price: 600, stock: 300, rating: 4.1 },
  { id: 4, name: "Beans", category: "grain", price: 1200, stock: 80, rating: 4.4 },
  { id: 5, name: "Tomato", category: "vegetable", price: 800, stock: 45, rating: 3.9 },
  { id: 6, name: "Banana", category: "fruit", price: 150, stock: 200, rating: 4.2 },
  { id: 7, name: "Rice", category: "grain", price: 1500, stock: 0, rating: 4.0 },
  { id: 8, name: "Cabbage", category: "vegetable", price: 400, stock: 60, rating: 3.7 },
]

// 1. Print every product name
products.forEach((product) => console.log(product.name))

// 2. Make an array of names in uppercase
const upperNames = products.map((product) => product.name.toUpperCase())
console.log("Uppercase names:", upperNames)

// 3. Get all fruits
const fruits = products.filter((product) => product.category === "fruit")
console.log("Fruits:", fruits)

// 4. Get products that are out of stock
const outOfStock = products.filter((product) => product.stock === 0)
console.log("Out of stock:", outOfStock)

// 5. Find the product with id 5
const productWithIdFive = products.find((product) => product.id === 5)
console.log("Product id 5:", productWithIdFive)

// 6. Find the index of Beans
const beansIndex = products.findIndex((product) => product.name === "Beans")
console.log("Beans index:", beansIndex)

// 7. Is any product priced over 1,400 RWF?
const hasProductOver1400 = products.some((product) => product.price > 1400)
console.log("Any product over 1,400 RWF:", hasProductOver1400)

// 8. Do all products have a rating above 3.5?
const allRatingsAbove35 = products.every((product) => product.rating > 3.5)
console.log("All ratings above 3.5:", allRatingsAbove35)

// 9. Total stock of all products
const totalStock = products.reduce((total, product) => total + product.stock, 0)
console.log("Total stock:", totalStock)

// 10. Total value of stock
const stockValue = products.reduce(
  (total, product) => total + product.price * product.stock,
  0,
)
console.log("Total stock value:", stockValue)

// 11. Average rating, rounded to 2 decimals
const averageRating =
  products.reduce((total, product) => total + product.rating, 0) / products.length
console.log("Average rating:", Number(averageRating.toFixed(2)))

// 12. Products sorted by price, cheapest first
const cheapestFirst = products.toSorted((a, b) => a.price - b.price)
console.log("Cheapest first:", cheapestFirst)

// 13. Count products per category
const productCountByCategory = products.reduce((counts, product) => {
  counts[product.category] = (counts[product.category] ?? 0) + 1
  return counts
}, {})
console.log("Product count by category:", productCountByCategory)

if (typeof Object.groupBy === "function") {
  console.log("Object.groupBy:", Object.groupBy(products, (product) => product.category))
}

// 14. In-stock vegetables, sorted A-Z, as a comma-separated string
const inStockVegetables = products
  .filter((product) => product.category === "vegetable")
  .filter((product) => product.stock > 0)
  .toSorted((a, b) => a.name.localeCompare(b.name))
  .map((product) => product.name)
  .join(", ")
console.log("In-stock vegetables:", inStockVegetables)

// 15. New array with every price discounted by 10%
const discountedProducts = products.map((product) => ({
  ...product,
  price: Math.round(product.price * 0.9),
}))
console.log("Discounted products:", discountedProducts)
console.log("Original first product price:", products[0].price)

const searchProducts = (query) =>
  products.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase()),
  )

console.log("Search 'ma':", searchProducts("ma"))
