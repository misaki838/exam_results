export default [
  {
    name: "Ken the Ninja",
    grade: 2,
    points: {Japanese: 82, Mathematics: 72, Physics: 80},
  },
  {
    name: "Ben the Baby Ninja",
    grade: 1,
    points: {Japanese: 80, Mathematics: 72, Physics: 56},
  },
  {
    name: "Andrew",
    grade: 2,
    points: {Japanese: 80, Mathematics: 72, Physics: 76},
  },
  {
    name: "Chloe",
    grade: 1,
    points: {Japanese: 73, Mathematics: 95, Physics: 67},
  },
];
const filterByGrade = (results, grade) => {
  const filteredResults = []; // 1
  for (let i = 0; i < results.length; i++) { // 2
    const result = results[i];
    if (result.grade === grade) { // 3
      filteredResults.push(result); // 4
    }
  }
  return filteredResults;
};
import allResults from "./results.js";
// ...

const filterByGrade = (results, grade) => {
  // ...
}

console.log("grade2", filterByGrade(allResults, 2));
