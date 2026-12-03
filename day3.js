// =====================================================================
// day3.js: Refactor to modern JavaScript (Week 5, Day 3)
// Plain JavaScript only. Run it with:  node day3.js
// =====================================================================

// =====================================================================
// PART 1: Destructuring drills
// =====================================================================
console.log("===== PART 1: Destructuring =====")

// 1. Array destructuring: pick values by POSITION
const rgb = [255, 128, 0]
const [red, green, blue] = rgb
console.log("1.", { red, green, blue })

// 2. The top three, and "the rest" collected with ...others (rest must be last)
const ranking = ["gold", "silver", "bronze", "4th", "5th"]
const [first, second, third, ...others] = ranking
console.log("2. top three:", first, second, third, "| others:", others)

// 3. Object destructuring: pick values by NAME, with renaming, nesting and a default
const movie = { title: "Inkotanyi", year: 2023, rating: { imdb: 8.1 } }
const {
  title,
  year: releaseYear, // rename: the variable is releaseYear
  rating: { imdb }, // nested: reach inside rating
  director = "Unknown", // default: movie has no director
} = movie
console.log("3.", { title, releaseYear, imdb, director })

// 4. Destructuring in the PARAMETERS of a function
// The `= {}` at the end means describePlace() with no argument does not crash.
function describePlace({ name, district, population = "unknown" } = {}) {
  return `${name} is in ${district} district (population: ${population})`
}
console.log("4.", describePlace({ name: "Huye", district: "Huye", population: 328000 }))
console.log("   ", describePlace({ name: "Rubavu", district: "Rubavu" })) // default used
console.log("    no argument at all:", describePlace()) // does not throw

// 5. Object.entries + destructuring inside for...of
const scores = { math: 80, english: 92, science: 75 }
console.log("5. scores:")
for (const [subject, score] of Object.entries(scores)) {
  console.log(`   ${subject}: ${score}`)
}

// 6. Swap two variables with destructuring
// (the semicolon on the line above matters: a line starting with [ continues the previous line)
let p = 1,
  q = 2;
[p, q] = [q, p]
console.log("6. after the swap: p =", p, ", q =", q)

// =====================================================================
// PART 2: Spread / rest drills
// =====================================================================
console.log("\n===== PART 2: Spread and rest =====")

// 7. Merge two arrays and remove duplicates (Set keeps only unique values)
const list1 = [1, 2, 3, 3]
const list2 = [3, 4, 5, 5]
const merged = [...new Set([...list1, ...list2])]
console.log("7.", merged)

// 8. Merge objects: the LATER spread wins, so user preferences override defaults
const defaults = { theme: "light", lang: "en", pageSize: 10 }
const userPrefs = { theme: "dark" }
const settings = { ...defaults, ...userPrefs }
console.log("8.", settings)

// 9. Remove a property WITHOUT delete: collect "everything except password" with rest
const user = { name: "Aline", email: "a@x.rw", password: "secret" }
const { password, ...safeUser } = user // `password` is taken out and not used again
console.log("9. safeUser:", safeUser, "| original untouched:", user)

// 10. Immutable task helpers: each one is ONE line and returns a NEW array
const addTask = (tasks, text) => [...tasks, { id: Math.max(0, ...tasks.map((t) => t.id)) + 1, text, done: false }]
const removeTask = (tasks, id) => tasks.filter((t) => t.id !== id)
const toggleTask = (tasks, id) => tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
const renameTask = (tasks, id, text) => tasks.map((t) => (t.id === id ? { ...t, text } : t))

const start = [
  { id: 1, text: "Read about objects", done: false },
  { id: 2, text: "Practise destructuring", done: true },
]
const afterAdd = addTask(start, "Learn spread")
const afterToggle = toggleTask(afterAdd, 1)
const afterRename = renameTask(afterToggle, 3, "Learn spread and rest")
const afterRemove = removeTask(afterRename, 2)

console.log("10. start:       ", start.map((t) => `${t.id}:${t.text}:${t.done}`))
console.log("    after add:   ", afterAdd.map((t) => `${t.id}:${t.text}:${t.done}`))
console.log("    after toggle:", afterToggle.map((t) => `${t.id}:${t.text}:${t.done}`))
console.log("    after rename:", afterRename.map((t) => `${t.id}:${t.text}:${t.done}`))
console.log("    after remove:", afterRemove.map((t) => `${t.id}:${t.text}:${t.done}`))
console.log("    start is still the same?", start.length === 2 && start[0].done === false)

// 11. Rest PARAMETERS: collect any number of arguments into an array
function average(...nums) {
  if (nums.length === 0) return 0 // avoid dividing by zero
  return nums.reduce((sum, n) => sum + n, 0) / nums.length
}
console.log("11. average(80, 92, 75) =", average(80, 92, 75).toFixed(2))
console.log("    average(10) =", average(10), "| average() =", average())

// Spread and rest look the same (...) but do opposite jobs:
//   const [a, ...others] = [...list1, ...list2]
//   rest (collect) ^         ^ spread (expand)