// ==========================================
// Step 2: Implement Arrays
// ==========================================

// Subtask 2.1: Create Arrays
let colors = ["Red", "Green", "Blue"];

// Subtask 2.2: Array Methods
colors.push("Yellow");    // Add to end
colors.unshift("Purple"); // Add to start
console.log("After push/unshift:", colors);

colors.pop();             // Remove from end
colors.shift();           // Remove from start
console.log("After pop/shift:", colors);
console.log("Array length is:", colors.length);


// ==========================================
// Step 3: Implement Objects
// ==========================================

// Subtask 3.1: Create Objects
let car = {
    brand: "Toyota",
    model: "Corolla",
    year: 2022
};

// Subtask 3.2: Access and Modify Properties
car.year = 2024;            // Dot notation
car["model"] = "Camry";     // Bracket notation
console.log("Updated Car Object:", car);


// ==========================================
// Step 4: Use Built-in Methods
// ==========================================

// Subtask 4.2: Combine Objects and Arrays (Array of Objects)
let students = [
    { name: "Jae", grade: 90 },
    { name: "Alex", grade: 85 },
    { name: "Sam", grade: 75 }
];

// Subtask 4.1: Processing Methods
console.log("\n--- Array Processing ---");

// .forEach - Iterating through data
students.forEach(s => console.log("Student Name:", s.name));

// .map - Transforming data (creating an array of just names)
let studentNames = students.map(s => s.name);
console.log("Names only:", studentNames);

// .filter - Filtering data (students with grade > 80)
let topStudents = students.filter(s => s.grade > 80);
console.log("Top Students:", topStudents);