// Section 2 – Banking & Financial Systems

// 7. ATM Withdrawal System

console.log(
  "=================== 7. ATM Withdrawal System ======================",
);
console.log("");

let accountBalance = 15000;
let withdrawalAmount = 5000;
let accountStatus = "Active";
let dailyWithdrawalLimit = 10000;

if (accountStatus === "Active") {
  if (withdrawalAmount > 0) {
    if (withdrawalAmount <= dailyWithdrawalLimit) {
      if (withdrawalAmount <= accountBalance) {
        let remainingBalance = accountBalance - withdrawalAmount;

        if (remainingBalance < 1000) {
          console.log("Warning: Your account balance is low!");
          console.log("Remaining Balance: LKR " + remainingBalance);
        } else {
          console.log("Withdrawal Successful!");
          console.log("Remaining Balance: LKR " + remainingBalance);
        }
      } else {
        console.log("Insufficient Account Balance");
      }
    } else {
      console.log("Your withdrawal amount exceeds the daily limit");
    }
  } else {
    console.log("Invalid withdrawal amount");
  }
} else {
  console.log("Your account is inactive. Withdrawal rejected.");
}

// 8. Loan Eligibility System

console.log("");
console.log(
  "================== 8. Loan Eligibility System ======================",
);
console.log("");

let age = 21;
let monthSalary = 50000;
let existingLoanAmount = 10000;
let requestedLoanAmount = 20000;

if (age >= 21 && age <= 60) {
  if (monthSalary >= 50000) {
    let existingLoanLimit = (monthSalary * 40) / 100;

    if (existingLoanAmount <= existingLoanLimit) {
      if (monthSalary > 150000) {
        console.log("Premium Loan Eligibility");
      } else if (monthSalary > 75000) {
        console.log("Standard Loan Eligibility");
      } else {
        console.log("Basic Loan Eligibility");
      }

      console.log("Your Existing Loan Limit: LKR " + existingLoanLimit);
      console.log("Your Requested Loan Amount: LKR " + requestedLoanAmount);
    } else {
      console.log(
        "Warning: Your existing monthly payments must not exceed 40% of salary",
      );
    }
  } else {
    console.log("Your salary must be at least LKR 50,000");
  }
} else {
  console.log("Your age must be between 21 and 60");
}

// 9. Electricity Bill Calculator

console.log("");
console.log(
  "================== 9. Electricity Bill Calculator ======================",
);
console.log("");

let electricityUnits = 120;
let electricityBill = 0;
let surcharge = 0;

if (electricityUnits < 0) {
  console.log("Invalid electricity units");
} else {
  if (electricityUnits <= 30) {
    electricityBill = electricityUnits * 8;
  } else if (electricityUnits <= 60) {
    electricityBill = 30 * 8 + (electricityUnits - 30) * 10;
  } else if (electricityUnits <= 100) {
    electricityBill = 30 * 8 + 30 * 10 + (electricityUnits - 60) * 16;
  } else {
    electricityBill =
      30 * 8 + 30 * 10 + 40 * 16 + (electricityUnits - 100) * 25;

    surcharge = (electricityBill * 10) / 100;
    electricityBill = electricityBill + surcharge;
  }

  console.log("Electricity Units:", electricityUnits);
  console.log("Electricity Bill: LKR " + electricityBill);

  if (electricityBill > 5000) {
    console.log("High Electricity Usage");
  }
}

// 10. Shopping Discount System

console.log("");
console.log(
  "================== 10. Shopping Discount System  ======================",
);
console.log("");

let purchaseAmount = 25000;
let customerType = "Premium";
let membershipStatus = true;

let discountAmount = 0;
let discount = 0;
let finalBill = 0;

if (purchaseAmount > 50000) {
  discountAmount = 15;
} else if (purchaseAmount > 25000) {
  discountAmount = 10;
} else if (purchaseAmount > 10000) {
  discountAmount = 5;
}

if (customerType === "Premium" && membershipStatus === true) {
  discountAmount = discountAmount + 5;
} else {
  console.log("Your are not the member to in this shop");
}

discount = (purchaseAmount * discountAmount) / 100;

finalBill = purchaseAmount - discountAmount;

console.log("Purchase Amount: LKR " + purchaseAmount);
console.log("Customer Type: " + customerType);
console.log("Membership Status: " + membershipStatus);
console.log("Discount Percentage: " + discount + "%");
console.log("Discount Amount: LKR " + discountAmount);
console.log("Final Bill: LKR " + finalBill);

// 11. Bank Interest Calculator

console.log("");
console.log(
  "================== 11. Bank Interest Calculator ======================",
);
console.log("");

let accountDepositAmount = 50000;
let accountType = "Fixed Deposit";
let depositPeriod = 12;

let interestRate = 0;

if (accountDepositAmount >= 10000) {

  if (depositPeriod > 0) {

    if (accountType === "Savings") {
      interestRate = 5;

    } else if (accountType === "Fixed Deposit") {

      if (depositPeriod >= 6 && depositPeriod <= 11) {
        interestRate = 7;
      } else if (depositPeriod >= 12 && depositPeriod <= 23) {
        interestRate = 8;
      } else if (depositPeriod >= 24) {
        interestRate = 10;
      } else {
        console.log("Fixed Deposit requires a minimum of 6 months");
      }

    } else {
      console.log("Invalid account type");
    }

    if (interestRate > 0) {
      let Interest =
        (accountDepositAmount * interestRate * depositPeriod) / (12 * 100);

      let finalAmount = accountDepositAmount + Interest;

      console.log("Deposit Amount: " + accountDepositAmount);
      console.log("Account Type: " + accountType);
      console.log("Deposit Period: " + depositPeriod);
      console.log("Interest Rate: " + Interest);
      console.log("Final Amount: " + finalAmount);
    }
  } else {
    console.log("Invalid deposit period");
  }
} else {
  console.log("Minimum deposit amount is LKR 10,000");
}

// 12. Employee Salary & Tax Calculator

console.log("");
console.log(
  "================== 12. Employee Salary & Tax Calculator  ======================",
);
console.log("");

let basicSalary = 150000;
let overtimeHours = 10;
let employeeCategory = "Permanent";

let overtimePayment = 0;
let allowance = 0;
let grossSalary = 0;
let tax = 0;
let netSalary = 0;

overtimePayment = overtimeHours * 500;

if (basicSalary > 100000) {
    allowance = basicSalary * 20 / 100;
}

grossSalary = basicSalary + overtimePayment + allowance;

if (basicSalary > 200000) {
    tax = grossSalary * 10 / 100;
} else {
    tax = 0;
}

netSalary = grossSalary - tax;

console.log("Employee Category: " + employeeCategory);
console.log("Basic Salary: LKR " + basicSalary);
console.log("Overtime Hours: " + overtimeHours);
console.log("Overtime Payment: LKR " + overtimePayment);
console.log("Allowance: LKR " + allowance);
console.log("Gross Salary: LKR " + grossSalary);
console.log("Tax: LKR " + tax);
console.log("Net Salary: LKR " + netSalary);