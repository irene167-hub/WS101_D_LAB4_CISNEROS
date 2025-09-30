// Function to compute average
function average(grades) {
    return grades.reduce((a, b) => a + b, 0) / grades.length;
}

// Initial student data
let students = [
    { name: "Alice", grades: [85, 90, 88] },
    { name: "Bob", grades: [60, 70, 65] },
    { name: "Charlie", grades: [95, 92, 93] },
    { name: "Diana", grades: [80, 75, 78] }
];

// Simulate fetching new student records asynchronously (like API call)
function fetchNewStudents() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                { name: "Ethan", grades: [70, 72, 68] },
                { name: "Fiona", grades: [88, 91, 85] }
            ]);
        }, 2000); // simulate 2 sec delay
    });
}

// Main program
async function main() {
    console.log("📊 Student Records Analyzer\n");

    // Step 1: Show average per student
    console.log("Average Grades:");
    students.forEach(s => {
        console.log(`${s.name}: ${average(s.grades).toFixed(2)}`);
    });
    console.log("");

    // Step 2: Highest & Lowest scoring student
    const highest = students.reduce((a, b) => average(a.grades) > average(b.grades) ? a : b);
    const lowest = students.reduce((a, b) => average(a.grades) < average(b.grades) ? a : b);
    console.log("Highest:", highest.name);
    console.log("Lowest:", lowest.name);
    console.log("");

    // Step 3: Pass or Fail (≥ 75 pass)
    console.log("Pass:");
    students.filter(s => average(s.grades) >= 75).forEach(s => console.log(s.name));
    console.log("Fail:");
    students.filter(s => average(s.grades) < 75).forEach(s => console.log(s.name));
    console.log("");

    // Step 4: Fetch new students and merge
    console.log("Fetching additional student records...\n");
    const newStudents = await fetchNewStudents();
    students = students.concat(newStudents);

    console.log("✅ New Students Merged!\n");

    // Step 5: Show updated list with averages
    console.log("Updated Average Grades:");
    students.forEach(s => {
        console.log(`${s.name}: ${average(s.grades).toFixed(2)}`);
    });
}

// Run program
main();