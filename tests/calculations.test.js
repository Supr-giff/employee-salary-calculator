import { assertEqual, runTest } from "./testUtils.js";
import { calculateRegularPay,
    calculateOvertimePay,
    calculateGrossSalary,
    calculateTax,
    calculateInsurance,
    calculateNetSalary
} from "../calculations.js";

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

// display result
testRegularPay();
testOverTimePay();
testGrossSalary();
testTax();
testInsurance();
testNetSalary();

function testUnexpectedError() {
    throw new Error("Unexpected test failure.");
}
runTest("Testing regular pay....", testRegularPay);
runTest("Unexpected error", testUnexpectedError);
runTest("Testing Overtime pay....", testOverTimePay);
