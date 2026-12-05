// Section 5 – Advanced Logic Challenges

// 25. Password Authentication System

console.log("");
console.log(
    "=================== 25. Password Authentication System ======================"
);
console.log("");

let username = 'Admin'
let password = 'Admin1234'
let accountStatus = 'active'
let attemptToFailed = 3;

if (attemptToFailed > 3) {
    console.log('Your account has been blocked, please contact support team.')
} else {
    if (username === 'Admin' && password === 'Admin1234') {
        if (accountStatus === 'active') {
            console.log('Welcome to the Dashboard');
        } else {
            console.log('Your account has been deactivated, please contact support team.');
        }
    } else if (username !== 'Admin' || password !== 'Admin1234') {
        console.log('Invalid username or password.');
    }
}

// 26. Flight Ticket Booking System 

console.log("");
console.log(
    "=================== 26. Flight Ticket Booking System ======================"
);
console.log("");

let passengerAge = 12;
let ticketClass = 'Economy';
let travelDistance = 10000;
let studentStatus = true;

let childrenDiscount = 0;
let studentDiscount;
let RateKm = 0;
let finalTicketPrice = 0;

console.log('Passenger Age : ' + passengerAge);
console.log('Ticket Status : ' + ticketClass);
console.log('Travel Distance : ' + travelDistance + ' Km');

if (ticketClass === 'Economy') {
    RateKm = travelDistance * 15
} else if (ticketClass === 'Business') {
    RateKm = travelDistance * 30
} else if (ticketClass === 'First Class') {
    RateKm = travelDistance * 50
}

if (passengerAge < 12) {
    childrenDiscount = RateKm * 20 / 100;
    console.log('Children Discount : ' + childrenDiscount);

    if (travelDistance > 1000) {
        finalTicketPrice = childrenDiscount + 2000;
    }
} else {
    console.log('Child Discount Does not Applied')
}

if (studentStatus === true) {
    studentDiscount = RateKm * 10 / 100;
    console.log('Student Discount : ' + studentDiscount);

    if (travelDistance > 1000) {
        finalTicketPrice = studentDiscount + 2000;
    }
} else {
    console.log('Student Discount Does not Applied')
}

if (passengerAge >= 12 && studentStatus === false) {

    if (travelDistance > 1000) {
        finalTicketPrice = finalTicketPrice + 2000;
    }
}

console.log('Final Ticket Price : LKR ' + finalTicketPrice);

// 27. Insurance Premium Calculator 

console.log("");
console.log(
    "=================== 27. Insurance Premium Calculator ======================"
);
console.log("");

let customerAge = 40;
let annualIncome = 210000;
let coverageAmount = 10000;
let claimHistory = 4;

let insurancePremium = 0;
let claimDiscount = 0;
let discount = 0;

let annualPremium = 0;

if (customerAge === 0) {
    console.log("Please enter correct age");

} else {
    console.log("Customer Annual Income LKR :" + annualIncome);
    console.log("Customer coverage Amount LKR :" + coverageAmount);

    if (customerAge < 25) {
        insurancePremium = coverageAmount * 15 / 100;
    } else if (customerAge >= 25 && customerAge <= 40) {
        insurancePremium = coverageAmount * 10 / 100;
    } else if (customerAge > 40) {
        insurancePremium = coverageAmount * 12 / 100;
    }

    annualPremium = insurancePremium + annualIncome + coverageAmount

    console.log("You got discount LKR :" + insurancePremium);

    console.log("You get Age Category wise Discount LKR :" + (annualIncome + insurancePremium))

    if (claimHistory > 3) {
        console.log("Claim History : " + claimHistory);
        claimDiscount = coverageAmount * 5 / 100
        annualPremium = coverageAmount + insurancePremium + claimDiscount + annualIncome
        console.log(`More than 3 previous claims adds 5% Discount LKR : ${claimDiscount} 
Your Total Amount is LKR: ${annualPremium}`);

    }

    if (annualIncome > 200000 && claimHistory > 3) {
        claimDiscount = coverageAmount * 5 / 100;
        discount = coverageAmount * 5 / 100;
        annualPremium = coverageAmount + insurancePremium + claimDiscount + annualIncome + discount
        console.log(`You are claim 10% Discount LKR: ${claimDiscount + discount} 
Your Total Amount is LKR: ${annualPremium}`);
    }

    if (annualIncome > 200000) {
        discount = coverageAmount * 5 / 100;
        annualPremium = annualIncome + insurancePremium + discount + coverageAmount
        console.log(`2 Million Annual Income Discount LKR : ${discount} 
Your Total Amount is LKR: ${annualPremium}`);
    }
}

// 28. Online Exam Eligibility System

console.log("");
console.log(
    "=================== 28. Online Exam Eligibility System ======================"
);
console.log("");

let studentAttendance = 80;
let assignmentCompletion = 90;
let examFeeStatus = true;
let accountStatus1 = 'active';

let examEligibility = true;

console.log('Student Attendance : ' + studentAttendance + '%');
console.log('Assignment Completion : ' + assignmentCompletion + '%');
console.log('Exam Fee Paid : ' + examFeeStatus);
console.log('Account Status : ' + accountStatus1);

if (studentAttendance < 75) {
    console.log('Rejected Reason : Attendance must be at least 75%.');
    examEligibility = false;
}

if (assignmentCompletion < 80) {
    console.log('Rejected Reason : Assignment completion must be at least 80%.');
    examEligibility = false;
}

if (examFeeStatus === false) {
    console.log('Rejected Reason : Exam fee has not been paid.');
    examEligibility = false;
}

if (accountStatus1 !== 'active') {
    console.log('Rejected Reason : Your account is not active.');
    examEligibility = false;
}

if (examEligibility === true) {
    console.log('Congratulations! You are eligible for the examination.');
} else {
    console.log('Sorry! You are not eligible for the examination.');
}

// 29. Supermarket Billing System

console.log("");
console.log(
    "=================== 29. Supermarket Billing System ======================"
);
console.log("");

let productPrice1 = 2000;
let productPrice2 = 3000;
let productPrice3 = 1500;

let productQuantity1 = 2;
let productQuantity2 = 3;
let productQuantity3 = 1;

let customerMembership = 'Premium';
let paymentMethod = 'Card';

let productTotal1 = productPrice1 * productQuantity1;
let productTotal2 = productPrice2 * productQuantity2;
let productTotal3 = productPrice3 * productQuantity3;

let subtotal = productTotal1 + productTotal2 + productTotal3;

let discount2 = 0;
let membershipDiscount = 0;
let cardCharge = 0;
let finalBill = 0;

console.log('Product 1 Total : LKR ' + productTotal1);
console.log('Product 2 Total : LKR ' + productTotal2);
console.log('Product 3 Total : LKR ' + productTotal3);

console.log('Subtotal : LKR ' + subtotal);

if (subtotal > 10000) {
    discount2 = subtotal * 10 / 100;
    console.log('10% Discount : LKR ' + discount);

} else if (subtotal > 5000) {
    discount2 = subtotal * 5 / 100;
    console.log('5% Discount : LKR ' + discount);

} else {
    console.log('No Subtotal Discount Applied');
}

if (customerMembership === 'Premium') {
    membershipDiscount = subtotal * 5 / 100;
    console.log('Premium Membership Discount : LKR ' + membershipDiscount);
} else {
    console.log('No Membership Discount Applied');
}

let totalAfterDiscount = subtotal - discount2 - membershipDiscount;

if (paymentMethod === 'Card') {
    cardCharge = totalAfterDiscount * 2 / 100;
    console.log('Card Payment Charge : LKR ' + cardCharge);
} else {
    console.log('No Card Payment Charge Applied');
}

finalBill = totalAfterDiscount + cardCharge;

console.log('Final Bill : LKR ' + finalBill);


if (productTotal1 > productTotal2 && productTotal1 > productTotal3) {
    console.log('Most Expensive Product : Product 1');
    console.log('Product Amount : LKR ' + productTotal1);

} else if (productTotal2 > productTotal1 && productTotal2 > productTotal3) {
    console.log('Most Expensive Product : Product 2');
    console.log('Product Amount : LKR ' + productTotal2);

} else if (productTotal3 > productTotal1 && productTotal3 > productTotal2) {
    console.log('Most Expensive Product : Product 3');
    console.log('Product Amount : LKR ' + productTotal3);

} else {
    console.log('Two or more products have the same highest total.');
}

// 30. Complete Banking Management Simulation

console.log("");
console.log(
    "=================== 30. Complete Banking Management Simulation ======================"
);
console.log("");

let accountName = "ROBOT JOHN"

let accountBalance = 100000;
let transactionType = 'Transfer';

let withdrawalAmount = 10000;
let transactionAmount = 5000;

let addAmount = 0;
let accountStatus2 = 'Active';

let transactionCount = 6;
let transferFee = 100;

let depositAmount = 5000;

console.log("Account Holder :"+accountName);
console.log("Account Remaining Balance :"+accountBalance);
console.log("Account Status :"+accountStatus2);
console.log("Transaction Type :"+transactionType);

if (accountStatus2 === 'Inactive') {
    console.log("Account is Inactive Please Call Hotline : 011 321 3210");
    console.log("Transactions are not allowed.");

}  else if(accountBalance === 0 && accountBalance >= 100) {
        console.log("Invalid amounts must be rejected.");
        
    }else{
        if(transactionType === 'Deposit'){
            addAmount = depositAmount + accountBalance;
            console.log('Your Balance : '+addAmount);

            if(depositAmount > 50000){
            console.log('Daily Deposit Limit Exceeds! Require Verification Please Visit Nearest Bank');

            }else if(depositAmount === 0 && depositAmount <= 100){
                console.log("Invalid amounts must be rejected.");
            }

        }else if(transactionType === 'Withdrawal'){

            if (withdrawalAmount <= 0) {
                console.log("Invalid withdrawal amount.");

            }else if(withdrawalAmount > accountBalance){
                console.log('Warning! Please Update Your Account Balance');

            }else{
                withdrawalAmount = accountBalance - withdrawalAmount;
                console.log('Your Balance : '+withdrawalAmount);
            }

            if(withdrawalAmount >= 200000 || transactionCount > 5){
                console.log('Daily Withdrawal Limit Exceeds!');
                console.log('Require Verification Please Visit Nearest Bank')
            }


        }else if(transactionType === 'Transfer'){
            if(accountBalance < 25){
                console.log("Transaction is Failed!");
                console.log("Insufficient balance to complete the transaction.");

            }else{
                accountBalance = accountBalance - (transactionAmount + transferFee);
                console.log("Transaction Amount : LKR "+transactionAmount)
                console.log("Transfer Fee: LKR "+transferFee);
                console.log("Account Balance: LKR "+accountBalance);
                console.log("Transaction is Successfully Completed")
            }
        }
    }