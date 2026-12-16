// Test data
const students = [
  { name: "Hana", score: 90, track: "Frontend" },
  { name: "Dawit", score: 72, track: "Backend" },
  { name: "Sara", score: 85, track: "Frontend" },
  { name: "Samuel", score: 58, track: "Backend" }
];

// 1. Calculate Grade
const calculateGrade = (score) => {
  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else {
    return "F";
  }
};

// 2. Filter Students
const filterStudents = (students, minScore) => {
  const result = students.filter((student) => {
    return student.score >= minScore;
  });

  return result;
};

// 3. Average Score
const averageScore = (students) => {
  if (students.length === 0) {
    return 0;
  }

  const scores = students.map((s) => s.score);
  const total = scores.reduce((sum, n) => sum + n, 0);
  const average = total / students.length;

  return Number(average.toFixed(2));
};

// 4. Search By Name
const searchByName = (students, query) => {
  const searchText = query.toLowerCase();

  const matches = students.filter((student) => {
    const studentName = student.name.toLowerCase();
    return studentName.includes(searchText);
  });

  return matches;
};

// 5. Get Summary
const getSummary = (students) => {
  const scores = students.map((s) => s.score);
  const total = students.length;
  const average = averageScore(students);
  const highest = Math.max(...scores);
  const lowest = Math.min(...scores);

  // Stretch goal: passRate (students with score 70 or more)
  const passedStudents = filterStudents(students, 70);
  const passRate = Number(((passedStudents.length / total) * 100).toFixed(2));

  return {
    total: total,
    average: average,
    highest: highest,
    lowest: lowest,
    passRate: passRate
  };
};

// Test the functions in the console
console.log(calculateGrade(85));
console.log(filterStudents(students, 80));
console.log(averageScore(students));
console.log(searchByName(students, "sam"));
console.log(getSummary(students));