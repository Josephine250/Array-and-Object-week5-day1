// =====================================================================
// day2.js: Student Records, objects in practice (Week 5, Day 2)
// Plain JavaScript only. Run it with:  node day2.js
// =====================================================================

// =====================================================================
// PART 1: A single object
// =====================================================================
console.log("===== PART 1: Single object =====")

// 1. Create a profile object (change the values to your own details)
const profile = {
  name: "Josephine",
  age: 22,
  city: "Kigali",
  skills: ["HTML", "CSS", "JavaScript","git&&github"], // an array inside an object
  social: {
    // an object inside an object (nested)
    github: "github.com/your-username",
    linkedin: "linkedin.com/in/your-name",
  },
  // A method = a function stored as a property.
  // `this` means "the object before the dot when the method is called".
  // Here we call profile.introduce(), so this === profile.
  introduce() {
    return `Hi, I'm ${this.name}, I'm ${this.age} years old and I live in ${this.city}.`
  },
}

console.log(profile.introduce())

// 2. Add a phone property, update the age, delete linkedin
profile.phone = "0788000000" // add
profile.age = 23 // update
delete profile.social.linkedin // remove (linkedin is inside social)

console.log("After add / update / delete:")
console.log(profile)

// 3. Print every key and value with Object.entries
// Object.entries(profile) gives [["name", "Your Name"], ["age", 23], ...]
// and `const [key, value]` unpacks each pair.
console.log("Every key and value:")
for (const [key, value] of Object.entries(profile)) {
  // We pass `value` as a second argument so objects and arrays print properly
  console.log(`${key}:`, value)
}

// 4. Read a property using a variable key (needs brackets, not a dot)
const wanted = "city"
console.log(`profile[wanted] (wanted = "city") ->`, profile[wanted])
console.log(`profile.wanted (wrong, looks for a key called "wanted") ->`, profile.wanted)

// =====================================================================
// PART 2: Array of objects
// =====================================================================
console.log("\n===== PART 2: Array of objects =====")

// A function that builds the data. We use a function so that Part 3 can
// get a fresh, untouched copy whenever it needs one.
function makeCohort() {
  return [
    { id: 1, name: "Aline", scores: { html: 90, css: 85, js: 70 }, city: "Kigali" },
    { id: 2, name: "Eric", scores: { html: 70, css: 60, js: 88 }, city: "Huye" },
    { id: 3, name: "Grace", scores: { html: 95, css: 92, js: 94 }, city: "Kigali" },
    { id: 4, name: "Jean", scores: { html: 55, css: 65, js: 50 }, city: "Musanze" },
  ]
}

const cohort = makeCohort()

// 5. getAverage(student) using Object.values
// Object.values(student.scores) -> [90, 85, 70]
function getAverage(student) {
  const scores = Object.values(student.scores)
  const total = scores.reduce((sum, score) => sum + score, 0)
  return total / scores.length
}

console.log("Aline's average:", getAverage(cohort[0]).toFixed(2))

// 6. New array where each student has an `average` property, WITHOUT changing cohort
// { ...student, average: ... } makes a new object: a copy plus one extra property.
const cohortWithAverage = cohort.map((student) => ({
  ...student,
  average: getAverage(student),
}))

console.log("cohortWithAverage:")
for (const s of cohortWithAverage) {
  console.log(`  ${s.name}: ${s.average.toFixed(2)}`)
}
console.log("Original cohort[0].average is still:", cohort[0].average) // undefined = not mutated

// 7. Find the top student (highest average)
const topStudent = cohortWithAverage.reduce((best, student) =>
  student.average > best.average ? student : best
)
console.log(`Top student: ${topStudent.name} (${topStudent.average.toFixed(2)})`)

// 8. Group students by city (with reduce)
// Result shape: { Kigali: [student, student], Huye: [student], ... }
const byCity = cohort.reduce((groups, student) => {
  if (!groups[student.city]) {
    groups[student.city] = [] // first student from this city: start a list
  }
  groups[student.city].push(student)
  return groups
}, {}) // {} is the starting value (an empty object)

console.log("Grouped by city (names only):")
for (const [city, students] of Object.entries(byCity)) {
  console.log(`  ${city}:`, students.map((s) => s.name))
}

// Modern shortcut: Object.groupBy (only in new Node / browsers, so we check first)
if (typeof Object.groupBy === "function") {
  const grouped = Object.groupBy(cohort, (student) => student.city)
  console.log("Object.groupBy gives the same groups:", Object.keys(grouped))
} else {
  console.log("Object.groupBy is not available in this version, the reduce version above works everywhere.")
}

// 9. Lookup object { 1: "Aline", 2: "Eric", ... } with Object.fromEntries
// map makes pairs [[1, "Aline"], [2, "Eric"], ...], fromEntries turns pairs into an object
const nameById = Object.fromEntries(cohort.map((student) => [student.id, student.name]))
console.log("Lookup object:", nameById)
console.log("Who is student 3?", nameById[3])


// PART 3: References (the most important idea today)

console.log("\n===== PART 3: References =====")

// 10. The reference bug: `=` does NOT copy the object, it copies the ADDRESS
{
  const students = makeCohort() // fresh data so earlier parts don't affect this
  const copy = students[0] // same object, two names
  copy.city = "Musanze"
  console.log("10. Changed the 'copy' city to Musanze.")
  console.log("    Original city is now:", students[0].city, "<- the original changed too!")
  console.log("    Same object?", copy === students[0]) // true
}

// 11. Fix it with spread (shallow copy), but nested objects are still shared
{
  const original = makeCohort()[0]
  const copy = { ...original } // a NEW object with the same properties

  copy.city = "Musanze"
  console.log("11. After changing copy.city, original city is:", original.city, "(safe)")

  copy.scores.js = 0 // scores is a nested object, and spread did NOT copy it
  console.log("    After changing copy.scores.js = 0, original.scores.js is:", original.scores.js, "<- changed!")
  console.log("    Same scores object?", copy.scores === original.scores) // true: shared
}

// 12. Fix it for real with structuredClone (deep copy)
{
  const original = makeCohort()[0]
  const deep = structuredClone(original) // copies every level

  deep.city = "Musanze"
  deep.scores.js = 0
  console.log("12. After changing the deep copy:")
  console.log("    original city:", original.city, "| original js score:", original.scores.js)
  console.log("    deep copy city:", deep.city, "| deep copy js score:", deep.scores.js)
  console.log("    Same scores object?", deep.scores === original.scores) // false
}

// 13. updateScore(student, subject, value) returns a NEW student, original untouched
function updateScore(student, subject, value) {
  return {
    ...student, // copy the top level
    scores: { ...student.scores, [subject]: value }, // copy scores too, then override one subject
    // [subject] is a computed key: its value comes from the variable
  }
}

{
  const original = makeCohort()[0]
  const updated = updateScore(original, "js", 100)

  console.log("13. updateScore(original, 'js', 100)")
  console.log("    original scores:", original.scores)
  console.log("    updated scores: ", updated.scores)
  console.log("    Same object?", updated === original, "| Same scores object?", updated.scores === original.scores)
}