import { assertEqual, runTest } from "./testUtils.js";
import { calculateRegularPay,
    calculateOvertimePay,
    calculateGrossSalary,
    calculateTax,
    calculateInsurance,
    calculateNetSalary
} from "../calculations.js";

// Unit test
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

// Boundary testing for Regular pay
function testRegularPayBoundary() {
    // ARRANGE
    const hourlyRate = 25;
    // Test below standard hours
    assertEqual(
        "Regular pay below standard hours",
        calculateRegularPay(hourlyRate, 39.5),
        987.50
        );

    // Test exactly at standard hours
    assertEqual("Regular pay exactly at standard hours",
        calculateRegularPay(hourlyRate, 40),
        1000
    );

    // Test above standard hours
    assertEqual(
        "Regular pay above standard hours",
        calculateRegularPay(hourlyRate, 40.5),
        1000
    );
}

// Boundary testing for Over time pay
function testOvertimePayBoundary() {
    // ARRANGE
    const hourlyRate = 25;

    // Test below standard
    assertEqual(
        "Overtime pay below standard hours",
        calculateOvertimePay(hourlyRate, 39.5),
        0
    );

    // Test exactly on regular hours
    assertEqual(
        "Overtime pay exactly at standard hours",
        calculateOvertimePay(hourlyRate, 40),
        0
    );

    // Test overtime pay
    assertEqual(
        "Overtime pay above standard hours",
        calculateOvertimePay(hourlyRate, 40.5),
        18.75
    );
}

// Monetary Precision
function testRegularPayPrecision() {
    // ARRANGE
    const hourlyRate = 19.95;
    const workedHours = 3;
    const expected =  59.85;

    // ACT
    const actual = calculateRegularPay(hourlyRate, workedHours);

    // ASSERT
    assertEqual("Regular pay", actual, expected);
}

// Monetary Precision for Overtime pay
function testOvertimePayPrecision() {
    // ARRANGE
    const hourlyRate = 19.95;
    const workedHours = 42;
    const expected = 59.85
    // ACT
    const actual = calculateOvertimePay(hourlyRate, workedHours)

    // ASSERT
    assertEqual("Overtime pay", actual, expected);
}

// Monetary Precision for tax deduction
function testTaxDeductionPrecision() {
    // ARRANGE
    const grossSalary = 860;
    const expected= 129;

    // ACT
    const actual = calculateTax(grossSalary);

    // ASSERT
    assertEqual("Tax deduction with fraction cents", actual, expected);
}

// Monetary Precision for insurance deduction
function testInsuranceDeductionPrecision() {
    // ARRANGE
    const grossSalary = 840;
    const expected = 42;

    // ACT
    const actual = calculateInsurance(grossSalary);

    // ASSERT
    assertEqual("Insurance deduction with fraction cents", actual, expected);
}
// display result
testRegularPay();
testOverTimePay();
testGrossSalary();
testTax();
testInsurance();
testNetSalary();
/*
function testUnexpectedError() {
    throw new Error("Unexpected test failure.");
}
*/
runTest("Testing regular pay....", testRegularPay);
//runTest("Unexpected error", testUnexpectedError);
runTest("Testing Overtime pay....", testOverTimePay);

runTest("##### Regular pay boundary testing #####", testRegularPayBoundary);
runTest("##### Overtime pay boundary testing #####", testOvertimePayBoundary);

runTest("🛑 Test Regular Pay Precision", testRegularPayPrecision);
runTest("🛑 Test Overtime Pay Precision", testOvertimePayPrecision);
runTest("🛑 Test Tax Deduction Precision", testTaxDeductionPrecision);
runTest("🛑 Test Insurance Deduction Precision", testInsuranceDeductionPrecision);