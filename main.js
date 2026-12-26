/*
* Project: Employee salary calculator
* Version: 1.4
*/
import { ValidationError } from "./errors.js";
import { employee } from "./employeeInfo.js";
import { validateEmployee } from "./validation.js";

import { calculateRegularPay,
    calculateOvertimePay,
    calculateGrossSalary,
    calculateTax,
    calculateInsurance,
    calculateNetSalary
} from "./calculations.js";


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

function runTest(description, testFunction) {
    console.log(`${description}`);

    try {
        testFunction();
    } catch (error) {
        console.log(error.name);
        console.log(error.message);
    }

}

function testUnexpectedError() {
    throw new Error("Unexpected test failure.");
}
runTest("Testing regular pay....", testRegularPay);
runTest("Unexpected error", testUnexpectedError);
runTest("Testing Overtime pay....", testOverTimePay);