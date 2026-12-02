//Section 1 – Student Management System

// 1. Student Examination Result

console.log("=================== 1. Student Examination Result ======================")
console.log('')

let maths = 90;
let physics = 90;
let chemistry = 90;

let totalMarks = maths + physics + chemistry;
let averageMarks = totalMarks / 3;
console.log(averageMarks);

if(averageMarks >= 90 && averageMarks <= 100) {
    console.log("Excellent Performance");
}else if(averageMarks >= 75 && averageMarks < 90) {
    console.log("Distinction");
}else if(averageMarks >= 60 && averageMarks < 75) {
    console.log("Credit");
}else if(averageMarks >= 50 && averageMarks < 60) {
    console.log("Pass");
}else {
    console.log("Fail");
}

// 2. University Admission Eligibility

console.log('')
console.log("================== 2. University Admission Eligibility =======================")
console.log('')

const age = 16;
let MathematicsMarks = 10;
let EnglishMarks = 43;
let ScienceMarks = 80;

let averageAdmissionMarks = (MathematicsMarks + EnglishMarks + ScienceMarks) / 3;

if(age >= 18){
    if(averageAdmissionMarks >= 80) {
        console.log('Scholarship eligible');
    }else if(averageAdmissionMarks >= 65 && averageAdmissionMarks < 80) {
        console.log('Direct admission');
    }else{
        console.log('Normal admission');
    }
}else{
    console.log('Your age is below the required limit for admission eligibility and your marks are ' + averageAdmissionMarks + ' not eligible for direct or normal admission');
}


// 3. Student Attendance System

console.log('')
console.log("================== 3. Student Attendance System ========================")
console.log('')

let totalWorkingDays = 100;
let attendedDays = 90;
let assignmentPercentage = 85;

let attendancePercentage = (attendedDays / totalWorkingDays) * 100;

console.log("Attendance Percentage:", attendancePercentage + "%");

if (attendancePercentage >= 90) {
    if (assignmentPercentage >= 80) {
        console.log("Excellent");
    } else {
        console.log("Eligible for examination");
    }
} else if (attendancePercentage >= 75) {
    console.log("Eligible for examination");
} else if (attendancePercentage >= 60) {
    console.log("Warning");
} else {
    console.log("Not eligible");
}

// 4. Student Scholarship System

console.log('')
console.log("================== 4. Student Scholarship System ========================")
console.log('')

let mathematics = 90;
let science = 85;
let english = 80;
let familyIncome = 90000;

let average = (mathematics + science + english) / 3;

console.log("Average Marks:", average);

if (average >= 85 && familyIncome < 100000) {
    console.log("100% Scholarship");
} else if (average >= 75 && familyIncome < 150000) {
    console.log("50% Scholarship");
} else {
    console.log("Scholarship Rejected");
}

// 5. Course Selection System

console.log('')
console.log("=================== 5. Course Selection System =======================")
console.log('')

let age1 = 18;
let educationLevel = "A/L";
let programmingExperience = true;
let AdvanceProgramFee = 20000;
let BasicProgramFee = 10000;


if(age1 >= 18){
    if(educationLevel === "A/L" && programmingExperience === true){
        if(AdvanceProgramFee === 20000){
            console.log("Your Eligible For Advance Programming")
        }else if(AdvanceProgramFee <= 20000){
            console.log("Your Due Amount is settled before the Advance course start")
        }
    }else if(educationLevel === "O/L" && programmingExperience === false){
        if(BasicProgramFee === 10000){
            console.log("Your Eligible For Basic Programming")
        }else if(BasicProgramFee <= 10000){
            console.log("Your Due Amount is settled before the Beginner course start")
        }
    }
}else if(age1 < 16){
    console.log('Your Rejected for the course because your age is below the required limit');
}

// 6. Student Ranking System

console.log('')
console.log("=================== 6. Student Ranking System =======================")
console.log('')

let student1 = 95;
let student2 = 85;
let student3 = 95;

let highest = Math.max(student1, student2, student3);

let lowest = Math.min(student1, student2, student3);

let average1 = (student1 + student2 + student3) / 3;

console.log("Highest Marks:", highest);
console.log("Lowest Marks:", lowest);
console.log("Average Marks:", average1);

if(student1 === student2 || student1 === student3 || student2 === student3){
    console.log("tie");
}

if(highest > 90){
    console.log("Outstanding Class");
}

if(average1 < 40){
    console.log("Class Needs Improvement");
}