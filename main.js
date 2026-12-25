/*
* Project: Employee salary calculator
* Version: 1.1
*/

// ============================
// 01. Configuration
// ============================
const STANDARD_HOURS = 40;
const OVERTIME_MULTIPLIER = 1.5;
const TAX_RATE = 0.15;
const INSURANCE_RATE = 0.05;

const MAX_WEEKLY_HOURS = 84;
const MIN_HOURLY_RATE = 14.90;

// ============================
// 02. Data structure
// ============================
const employee = {
    id: 1,
    firstName: "Sponge",
    lastName: "Bob",
    department: "IT",
    hourlyRate: 25,
    workedHours: 84
};

// ============================
// 03. Custom error class
// ============================
class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}

const error = new ValidationError("Invalid working hours.");

// ============================
// 04. Input validation
// ============================

function validateEmployee(employee) {
    if ( employee === null || typeof employee !== "object" || Array.isArray(employee) ) {
        throw new ValidationError(`Employee must be a valid object. Received ${employee}`);
    }
    if ( !Number.isInteger(employee.id) ) {
        throw new ValidationError(`Employee ID must be an integer.`);
    }
    if ( employee.id <= 0 ) {
        throw new ValidationError(`Employee ID must be positive.`);
    }
    validateString(employee.firstName, "First name");
    validateString(employee.lastName, "Last name");
    validateString(employee.department, "Department");

    // Hourly validation
    if ( !Number.isFinite(employee.hourlyRate)) {
        throw new ValidationError(`Hourly rate must be a finite number. Received ${employee.hourlyRate}`);
    }
    if (employee.hourlyRate < MIN_HOURLY_RATE ) {
        throw new ValidationError(`Hourly rate must be at least €${MIN_HOURLY_RATE.toFixed(2)}. Received ${employee.hourlyRate}`);
    }

    // working hours validation
    if ( !Number.isFinite(employee.workedHours) ) {
        throw new ValidationError(`Worked hours must be a finite number. Received ${employee.workedHours}`);
    }
    if ( employee.workedHours < 0 || employee.workedHours > MAX_WEEKLY_HOURS ) {
        throw new ValidationError(`Worked hours must be between 0 and ${MAX_WEEKLY_HOURS}. Received ${employee.workedHours}`);
    }
}

// Reusable string validation
function validateString(value, fieldName) {
    if ( typeof value !== "string" || value.trim() === "" ) {
        throw new ValidationError(`${fieldName} must be a non-empty string.`);
    }
}

// ============================
// 05. Calculation functions
// ============================

// calculate regular pay
function calculateRegularPay(hourlyRate, workedHours) {
    if ( workedHours > STANDARD_HOURS ) {
        return hourlyRate * STANDARD_HOURS;
    }
    return hourlyRate * workedHours;
}
//console.log(`Regular pay: ${calculateRegularPay(25, 42)}`);

// calculate overtime pay
function calculateOvertimePay(hourlyRate, workedHours) {
    if ( workedHours > STANDARD_HOURS ) {
        const overtimeHours = workedHours - STANDARD_HOURS;
        return OVERTIME_MULTIPLIER * hourlyRate * overtimeHours;
    }
    return 0;
}
//console.log(`Overtime pay: ${calculateOvertimePay(25, 42)}`);

// calculate gross salary
function calculateGrossSalary(regularPay, overtimePay) {
    return regularPay + overtimePay;
}

// calculate tax
function calculateTax(grossSalary) {
    return grossSalary * TAX_RATE;
}

// calculate insurance
function calculateInsurance(grossSalary) {
    return grossSalary * INSURANCE_RATE;
}

// calculate net income
function calculateNetSalary(grossSalary, taxDeduction, insuranceDeduction) {
    return grossSalary - (taxDeduction + insuranceDeduction);
}

// ============================
// 06. Main function, calculation all in one and return the object
// ============================
function calculateSalary(employee) {
    // validate input check;
    validateEmployee(employee);

    const salaryDetails = {
        regularPay: 0,
        overtimePay: 0, // overtimePayRate = 1.5
        grossSalary: 0,
        taxDeduction: 0,
        insuranceDeduction: 0,
        netSalary: 0
    };

    // Regular pay
    salaryDetails.regularPay = calculateRegularPay(
        employee.hourlyRate,
        employee.workedHours
    );

    // Overtime pay
    salaryDetails.overtimePay = calculateOvertimePay(
        employee.hourlyRate,
        employee.workedHours
    );

    // Gross salary
    salaryDetails.grossSalary = calculateGrossSalary(
        salaryDetails.regularPay,
        salaryDetails.overtimePay
    );

    // Tax calculation
    salaryDetails.taxDeduction = calculateTax(
        salaryDetails.grossSalary
    );

    // Insurance calculation
    salaryDetails.insuranceDeduction = calculateInsurance(
        salaryDetails.grossSalary
    );

    // calculate net salary
    salaryDetails.netSalary = calculateNetSalary(
        salaryDetails.grossSalary,
        salaryDetails.taxDeduction,
        salaryDetails.insuranceDeduction
    );

    return salaryDetails;
}
// ============================
// 07. Display function/ presentation
// ============================
function displaySalaryBreakdown(employee, salaryDetails) {
    console.log(
        `
        ========================================
              WEEKLY EMPLOYEE SALARY REPORT
        ========================================
        Employee Name: ${employee.firstName} ${employee.lastName}
        Hourly Rate: ${employee.hourlyRate.toFixed(2)}
        Worked Hours: ${employee.workedHours}
        
        -------------- EARNINGS ---------------
        Regular Pay: €${salaryDetails.regularPay.toFixed(2)}
        Overtime Pay: €${salaryDetails.overtimePay.toFixed(2)}
        Gross Salary: €${salaryDetails.grossSalary.toFixed(2)}
        
        ------------- DEDUCTIONS --------------
        Tax: €${salaryDetails.taxDeduction.toFixed(2)}
        Insurance: €${salaryDetails.insuranceDeduction.toFixed(2)}
        
        ---------------------------------------
        Net Salary: €${salaryDetails.netSalary.toFixed(2)}
        =======================================
    `);
}

try {
    const salaryDetails = calculateSalary(employee);
    displaySalaryBreakdown(employee, salaryDetails);
} catch (error) {
    if ( error instanceof ValidationError ) {
        console.error(`${error.name}: ${error.message}`);
    } else {
        throw error;
    }
}

// Automated testing for Regular Pay.
// AAA testing pattern

function assertEqual(testNameDescription, actual, expected ) {
    if ( actual === expected ) {
        console.log(`PASS: ${testNameDescription}`);
    } else {
        console.log(`FAIL: ${testNameDescription}`);
        console.log(`Expected: ${expected}`);
        console.log(`Actual: ${actual}`);
    }
}

function testRegularPay() {
    // ARRANGE
    const hourlyRate = 25;
    const workedHours = 40;
    const expected =  1000;

    // ACT
    const actual = calculateRegularPay(hourlyRate, workedHours);

    // ASSERT using function call
    assertEqual("Regular pay for standard hours", actual, expected);
}

function testOverTimePay() {
    const hourlyRate = 25;
    const workedHours = 42;
    const expected =  75;

    // ACT
    const actual = calculateOvertimePay(hourlyRate, workedHours);

    // ASSERT using function call
    assertEqual("Over time pay for standard hours", actual, expected);
}

function testGrossSalary() {

    // ARRANGE
    const regularPay = 1000;
    const overTimePay = 75;
    const expected = 1075;

    // ACT
    const actual = calculateGrossSalary(regularPay, overTimePay);

    // ASSERT
    assertEqual("Gross salary pay", actual, expected);
}

function testTax() {
    // ARRANGE
    const grossSalary = 1075;
    const expected = 161.25;

    // ACT
    const actual = calculateTax(grossSalary);

    // ASSERT
    assertEqual("Tax deduction", actual, expected);
}

function testInsurance() {
    // ARRANGE
    const grossSalary = 1075;
    const expected = 53.75;

    // ACT
    const actual = calculateInsurance(grossSalary);

    // ASSERT
    assertEqual("Insurance Deduction", actual, expected);
}

function testNetSalary() {
    // ARRANGE
    const grossSalary = 1075;
    const taxDeduction = 161.25;
    const insuranceDeduction = 53.75;
    const expected = 860;

    // ACT
    const actual = calculateNetSalary(grossSalary, taxDeduction, insuranceDeduction);

    // ASSERT
    assertEqual("Net salary pay", actual, expected);
}

testRegularPay();
testOverTimePay();
testGrossSalary();
testTax();
testInsurance();
testNetSalary();