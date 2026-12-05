// Section 3 – E-commerce & Business Systems

//13. E-commerce Order Management

console.log(
    "=================== 13. E-commerce Order Management ======================"
);
console.log("");

let productPrice = 5000;
let quantity = 5;
let membership = 'Premium';

let deliveryAmount = 500;
let deliveryLocation = 'Colombo';

let subtotal = 0;
let discount = 0;

subtotal = productPrice * quantity;

console.log('Product Price : ' + productPrice);
console.log('Quantity : ' + quantity);
console.log('Membership : ' + membership);

if (quantity < 1 || quantity > 10) {
    console.log('Reject invalid quantities.');
} else {
    if (subtotal > 50000) {
        console.log('require manager approval');
    } else {
        if (subtotal > 20000) {
            if (membership === 'Premium') {
                discount = (subtotal * 10 / 100);
                console.log(`you have free delivery to ${deliveryLocation}. 
You have a membership discount : LKR ${discount}/=
Your total Bill Amount is : LKR ${subtotal - discount}/=`);

            } else {
                console.log('You have free delivery to ' + deliveryLocation + ' and your delivery charge is : LKR ' + deliveryAmount + '/=');
            }

        } else if (subtotal < 20000) {
            console.log('Pay Your Product and Delivery fees amount : LKR' + (subtotal + deliveryAmount) + '/=');
        }
    }
}

//14. Product Stock Management

console.log("");
console.log(
    "=================== 14. Product Stock Management ======================"
);
console.log("");

let availableStock = 20;
let requestedQuantity = 5;
let productPrice1 = 5000;

let remainingStock = 0;
let totalPrice = 0;

console.log('Available Stock : ' + availableStock);
console.log('Requested Quantity : ' + requestedQuantity);
console.log('Product Price : LKR ' + productPrice1);

if (availableStock === 0) {

    console.log('Out of Stock');

} else {

    if (requestedQuantity < 1) {

        console.log('Reject Invalid Quantity');

    } else if (requestedQuantity > availableStock) {

        console.log('Reject! Requested quantity exceeds available stock.');

    } else {

        remainingStock = availableStock - requestedQuantity;
        totalPrice = productPrice1 * requestedQuantity;

        console.log('Remaining Stock : ' + remainingStock);
        console.log('Total Price : LKR ' + totalPrice + '/=');

        if (remainingStock < 5) {

            console.log('Low Stock Alert');

        }

        if (totalPrice > 100000) {

            console.log('Manager Approval Required');

        } else {

            console.log('Order Approved Successfully');

        }
    }
}

// 15. Employee Bonus Calculator
console.log("");
console.log(
    "=================== 15. Employee Bonus Calculator ======================"
);
console.log("");


let basicSalary = 50000;
let yearsOfService = 11;
let performanceRating = 5;
let attendancePercent = 96;

let employeeBonus = 0;
let performanceBonus = 0;
let attendanceBonus = 0;
let totalBonus = 0;
let finalSalary = 0;

console.log('Employee Salary : LKR ' + basicSalary);
console.log('Years of Service : ' + yearsOfService);
console.log('Performance Rating : ' + performanceRating);
console.log('Attendance Percentage : ' + attendancePercent + '%');

if (attendancePercent < 80) {

    console.log("You don't have a bonus");

} else {

    if (yearsOfService > 10) {
        employeeBonus = basicSalary * 20 / 100;

    } else if (yearsOfService > 5) {
        employeeBonus = basicSalary * 10 / 100;
    }

    if (performanceRating === 5) {
        performanceBonus = basicSalary * 10 / 100;
    }

    if (attendancePercent > 95 && performanceRating === 5) {
        attendanceBonus = basicSalary * 5 / 100;
    }

    totalBonus = employeeBonus + performanceBonus + attendanceBonus;

    finalSalary = basicSalary + totalBonus;

    console.log('Service Bonus : LKR ' + employeeBonus + '/=');
    console.log('Performance Bonus : LKR ' + performanceBonus + '/=');
    console.log('Attendance Bonus : LKR ' + attendanceBonus + '/=');
    console.log('Total Bonus : LKR ' + totalBonus + '/=');
    console.log('Final Salary : LKR ' + finalSalary + '/=');
}

// 16. Restaurant Billing System

console.log("");
console.log(
    "=================== 16. Restaurant Billing System ======================"
);
console.log("");

let foodBill = 12000;
let customerType = 'VIP';
let paymentMethod = 'Card';
let numberOfCustomers = 6;

let discount1 = 0;
let vipDiscount = 0;
let groupDiscount = 0;
let serviceCharge = 0;

let totalDiscount = 0;
let finalBill = 0;

console.log('Food Bill : LKR ' + foodBill);
console.log('Customer Type : ' + customerType);
console.log('Payment Method : ' + paymentMethod);
console.log('Number of Customers : ' + numberOfCustomers);

if (foodBill > 10000) {
    discount1 = foodBill * 10 / 100;

} else if (foodBill > 5000) {
    discount1 = foodBill * 5 / 100;
}

if (customerType === 'VIP') {
    vipDiscount = foodBill * 5 / 100;
}

if (numberOfCustomers > 5) {
    groupDiscount = foodBill * 5 / 100;
}

totalDiscount = discount1 + vipDiscount + groupDiscount;

finalBill = foodBill - totalDiscount;

if (paymentMethod === 'Card') {
    serviceCharge = finalBill * 2 / 100;
    finalBill = finalBill + serviceCharge;
}

console.log('Bill Discount : LKR ' + discount1 + '/=');
console.log('VIP Discount : LKR ' + vipDiscount + '/=');
console.log('Group Discount : LKR ' + groupDiscount + '/=');
console.log('Total Discount : LKR ' + totalDiscount + '/=');
console.log('Card Service Charge : LKR ' + serviceCharge + '/=');
console.log('Final Bill Amount : LKR ' + finalBill + '/=');


// 17. Vehicle Rental System

console.log("");
console.log(
    "=================== 17. Vehicle Rental System ======================"
);
console.log("");


let vehicleType = 'Car';
let rentalDays = 10;
let customerAge = 25;
let licenseStatus = true;

let rentalRate = 0;
let totalCost = 0;
let discount2 = 0;

console.log('Vehicle Type : ' + vehicleType);
console.log('Rental Days : ' + rentalDays);
console.log('Customer Age : ' + customerAge);
console.log('License Status : ' + licenseStatus);

if (customerAge < 21) {

    console.log('Reject! Customer must be 21 or above.');

} else if (licenseStatus === false) {

    console.log('Reject! Valid driving license required.');

} else {

    if (vehicleType === 'Bike') {
        rentalRate = 2000;

    } else if (vehicleType === 'Car') {
        rentalRate = 5000;

    } else if (vehicleType === 'Van') {
        rentalRate = 8000;

    } else {
        console.log('Invalid Vehicle Type');
    }

    if (rentalRate > 0) {

        totalCost = rentalRate * rentalDays;

        if (rentalDays > 15) {
            discount = totalCost * 20 / 100;

        } else if (rentalDays > 7) {
            discount2 = totalCost * 10 / 100;
        }

        totalCost = totalCost - discount2;

        console.log('Rental Rate Per Day : LKR ' + rentalRate);
        console.log('Total Rental Cost : LKR ' + (rentalRate * rentalDays) + '/=');
        console.log('Rental Discount : LKR ' + discount2 + '/=');
        console.log('Final Rental Cost : LKR ' + totalCost + '/=');
    }
}

// 18. Inventory Purchase Decision

console.log("");
console.log(
    "=================== 18. Inventory Purchase Decision ======================"
);
console.log("");

let currentStock = 30;
let minimumStock = 50;
let sellingPrice = 1500;
let purchasePrice = 1200;
let availableBudget = 100000;

let requiredQuantity = 0;
let purchaseCost = 0;
let expectedProfit = 0;
let profitMargin = 0;

console.log('Current Stock : ' + currentStock);
console.log('Minimum Stock Level : ' + minimumStock);
console.log('Selling Price : LKR ' + sellingPrice);
console.log('Supplier Purchase Price : LKR ' + purchasePrice);
console.log('Available Budget : LKR ' + availableBudget);

if (currentStock < minimumStock) {

    requiredQuantity = 100 - currentStock;

    purchaseCost = requiredQuantity * purchasePrice;

    console.log('Required Purchase Quantity : ' + requiredQuantity);
    console.log('Purchase Cost : LKR ' + purchaseCost + '/=');

    if (availableBudget >= purchaseCost) {

        console.log('Sufficient Budget. Purchase Approved.');

    } else {

        console.log('Insufficient Budget. Purchase Rejected.');
    }

} else {

    console.log('Stock Level is Sufficient. No Purchase Required.');
}

expectedProfit = sellingPrice - purchasePrice;

profitMargin = (expectedProfit / sellingPrice) * 100;

console.log('Expected Profit Per Unit : LKR ' + expectedProfit + '/=');
console.log('Profit Margin : ' + profitMargin + '%');

if (profitMargin < 10) {

    console.log('Low Profit Margin');

} else {

    console.log('Profit Margin is Good');
}

