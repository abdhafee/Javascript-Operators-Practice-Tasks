// Section 4 – Real-World Decision Systems

// 19. Hospital Patient Priority System

console.log("");
console.log(
    "=================== 19. Hospital Patient Priority System ======================"
);
console.log("");

let patientAge = 65;
let bodyTemperature = 39;
let heartRate = 120;
let oxygenLevel = 92;

let priority = '';

console.log('Patient Age : ' + patientAge);
console.log('Body Temperature : ' + bodyTemperature + ' C');
console.log('Heart Rate : ' + heartRate);
console.log('Oxygen Level : ' + oxygenLevel + '%');

if (patientAge > 0) {

    if (bodyTemperature >= 40 || heartRate >= 130 || oxygenLevel <= 90) {

        priority = 'Emergency';

    } else if (bodyTemperature >= 38.5 || heartRate >= 110 || oxygenLevel <= 94) {

        priority = 'High Priority';

    } else {

        priority = 'Normal Priority';
    }

    if (patientAge >= 65 && priority === 'High Priority') {
        console.log('Additional Age Risk Alert');
    }

    console.log('Patient Priority : ' + priority);

} else {

    console.log('Invalid Patient Age');
}

// 20. Internet Data Package System

console.log("");
console.log(
    "=================== 20. Internet Data Package System ======================"
);
console.log("");


let customerPackage = 'Unlimited 20GB';
let dataUsage = 25;
let monthlyPackageLimit = 20;

let usagePercentage = 0;
let extraUsage = 0;
let extraCharge = 0;

console.log('Customer Package : ' + customerPackage);
console.log('Data Usage : ' + dataUsage + ' GB');
console.log('Monthly Package Limit : ' + monthlyPackageLimit + ' GB');

usagePercentage = (dataUsage / monthlyPackageLimit) * 100;

if (usagePercentage < 50) {

    console.log('Normal Usage');

} else if (usagePercentage <= 80) {

    console.log('Warning! Data Usage is getting higher.');

} else {

    console.log('Critical Warning! Data Usage is very high.');
}

if (dataUsage > monthlyPackageLimit) {

    extraUsage = dataUsage - monthlyPackageLimit;
    extraCharge = extraUsage * 100;

    console.log('Extra Data Usage : ' + extraUsage + ' GB');
    console.log('Additional Charge : LKR ' + extraCharge + '/=');

} else {

    console.log('You are within your package limit.');
}

console.log('Usage Percentage : ' + usagePercentage + '%');


// 21. Hotel Room Booking System

console.log("");
console.log(
    "=================== 21. Hotel Room Booking System ======================"
);
console.log("");


let customerAge = 25;
let numberOfDays = 10;
let roomType = 'Luxury';
let availableRooms = 5;
let membership = 'Premium';

let roomRate = 0;
let totalAmount = 0;

let membershipDiscount = 0;
let bookingDiscount = 0;
let totalDiscount = 0;
let finalPayment = 0;

console.log('Customer Age : ' + customerAge);
console.log('Number of Days : ' + numberOfDays);
console.log('Room Type : ' + roomType);
console.log('Available Rooms : ' + availableRooms);
console.log('Membership : ' + membership);

if (customerAge < 18) {

    console.log('Booking Rejected. Customer must be 18 or above.');

} else if (availableRooms <= 0) {

    console.log('No Rooms Available.');

} else {

    if (roomType === 'Standard') {
        roomRate = 5000;

    } else if (roomType === 'Deluxe') {
        roomRate = 8000;

    } else if (roomType === 'Luxury') {
        roomRate = 15000;

    } else {
        console.log('Invalid Room Type');
    }

    if (roomRate > 0) {

        totalAmount = roomRate * numberOfDays;

        if (membership === 'Premium') {
            membershipDiscount = totalAmount * 10 / 100;
        }

        if (numberOfDays > 7) {
            bookingDiscount = totalAmount * 5 / 100;
        }

        totalDiscount = membershipDiscount + bookingDiscount;

        finalPayment = totalAmount - totalDiscount;

        console.log('Room Rate Per Day : LKR ' + roomRate);
        console.log('Total Amount : LKR ' + totalAmount + '/=');
        console.log('Membership Discount : LKR ' + membershipDiscount + '/=');
        console.log('Long Booking Discount : LKR ' + bookingDiscount + '/=');
        console.log('Total Discount : LKR ' + totalDiscount + '/=');
        console.log('Final Payment : LKR ' + finalPayment + '/=');
    }
}

// 22. Mobile Recharge System

console.log("");
console.log(
    "=================== 22. Mobile Recharge System ======================"
);
console.log("");


let currentBalance = 500;
let rechargeAmount = 1500;
let customerType = 'Premium';

let rechargeBonus = 0;
let membershipBonus = 0;
let totalBonus = 0;
let finalBalance = 0;

console.log('Current Balance : LKR ' + currentBalance);
console.log('Recharge Amount : LKR ' + rechargeAmount);
console.log('Customer Type : ' + customerType);

if (rechargeAmount <= 0) {

    console.log('Invalid Recharge Amount');

} else {

    if (rechargeAmount > 1000) {
        rechargeBonus = rechargeAmount * 10 / 100;

    } else if (rechargeAmount > 500) {
        rechargeBonus = rechargeAmount * 5 / 100;
    }

    if (customerType === 'Premium') {
        membershipBonus = rechargeAmount * 5 / 100;
    }

    totalBonus = rechargeBonus + membershipBonus;

    finalBalance = currentBalance + rechargeAmount + totalBonus;

    console.log('Recharge Bonus : LKR ' + rechargeBonus + '/=');
    console.log('Premium Bonus : LKR ' + membershipBonus + '/=');
    console.log('Total Bonus : LKR ' + totalBonus + '/=');
    console.log('Final Balance : LKR ' + finalBalance + '/=');
}


// 23. Traffic Fine Calculator

console.log("");
console.log(
    "=================== 23. Traffic Fine Calculator ======================"
);
console.log("");


let vehicleType = 'Car';
let speedLimit = 60;
let actualSpeed = 85;
let previousViolations = 4;

let excessSpeed = 0;
let fineAmount = 0;

console.log('Vehicle Type : ' + vehicleType);
console.log('Speed Limit : ' + speedLimit + ' km/h');
console.log('Actual Speed : ' + actualSpeed + ' km/h');
console.log('Previous Violations : ' + previousViolations);

if (actualSpeed <= speedLimit) {

    console.log('No Fine. You are within the speed limit.');

} else {

    excessSpeed = actualSpeed - speedLimit;

    if (excessSpeed <= 10) {
        fineAmount = 1000;

    } else if (excessSpeed <= 20) {
        fineAmount = 2000;

    } else {
        fineAmount = 5000;
    }

    console.log('Excess Speed : ' + excessSpeed + ' km/h');
    console.log('Traffic Fine : LKR ' + fineAmount + '/=');
}

if (previousViolations > 3) {

    console.log('High Risk Driver');

} else {

    console.log('Normal Driver');
}


// 24. Employee Promotion System

console.log("");
console.log(
    "=================== 24. Employee Promotion System ======================"
);
console.log("");


let yearsOfExperience = 5;
let performanceScore = 95;
let attendancePercentage = 96;
let completedProjects = 8;

let promotionStatus = '';

console.log('Years of Experience : ' + yearsOfExperience);
console.log('Performance Score : ' + performanceScore);
console.log('Attendance Percentage : ' + attendancePercentage + '%');
console.log('Completed Projects : ' + completedProjects);

if (yearsOfExperience >= 2) {

    if (performanceScore >= 75) {

        if (attendancePercentage >= 90) {

            if (completedProjects >= 5) {

                if (performanceScore > 90) {

                    promotionStatus = 'Senior Promotion';

                } else if (performanceScore > 80) {

                    promotionStatus = 'Team Leader Promotion';

                } else {

                    promotionStatus = 'Junior Promotion Eligible';
                }

                console.log('Promotion Status : ' + promotionStatus);

            } else {

                console.log('Not Eligible. Complete at least 5 projects.');
            }

        } else {

            console.log('Not Eligible. Attendance must be 90% or above.');
        }

    } else {

        console.log('Not Eligible. Performance score must be 75 or above.');
    }

} else {

    console.log('Not Eligible. Experience must be at least 2 years.');
}