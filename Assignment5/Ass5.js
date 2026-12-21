const students = [
    {
     id: 1,
    name: "Rahul Patil",
    email: "rahul@gmail.com",
    course: "MERN Stack",
    marks: 85,
    city: "Pune",
    isActive: true
    },

    {
    id: 2,
    name: "Priya Sharma",
    email: "priya@gmail.com",
    course: "Java",
    marks: 92,
    city: "Mumbai",
    isActive: true
        
    },

    { 
    id: 3,
    name: "Amit Deshmukh",
    email: "amit@gmail.com",
    course: "Python",
    marks: 68,
    city: "Pune",
    isActive: false

    },

    {
    id: 4,
    name: "Sneha Joshi",
    email: "sneha@gmail.com",
    course: "MERN Stack",
    marks: 75,
    city: "Nashik",
    isActive: true

    },

    {
    id: 5,
    name: "Rohan Shinde",
    email: "rohan@gmail.com",
    course: "Java",
    marks: 55,
    city: "Mumbai",
    isActive: true
  },

  {
    id: 6,
    name: "Neha Pawar",
    email: "neha@gmail.com",
    course: "Python",
    marks: 88,
    city: "Pune",
    isActive: true
  }
];

//Display all student records.
console.log("All Student Records:");
console.log(students);

//2.Display only the name, email and course of each student using the map() method
console.log("\nName, Email, and Course of Each Student:");
const studentDetails = students.map(student => ({
    name:student.name,
    email:student.email,
    course:student.course

}));
console.log(studentDetails);

//3-Display all students enrolled in the MERN Stack course using the filter() method.
console.log("\nStudents Enrolled in MERN Stack Course:");
const mernStackStudents = students.filter(student => student.course == "MERN Stack");
console.log(mernStackStudents);

//4-Display all students with marks above 75 using the filter() method.
console.log("\nStudents with Marks Above 75:");
const aboveAverageStudents = students.filter( s=> s.marks >75);
console.log(aboveAverageStudents);

//5-Find the student whose ID is 3 using the find() method
console.log("\nStudent with ID 3:");
const findStudentById = students.find((student)=>{ 
    return student.id === 3;
});
console.log(findStudentById);

//6-Sort students by their marks in descending order using the sort() method.
console.log("\nStudents sorted by marks in descending order:");
const sortedStudents = students.sort((a,b) => {
return b.marks - a.marks;
});
console.log(sortedStudents);


//7-Display the names of all students in uppercase using the map() method.
const upperNames = students.map((student) => {
    return student.name.toUpperCase();
});
console.log(upperNames);