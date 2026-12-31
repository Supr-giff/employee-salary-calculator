import test from "node:test";
import assert from "node:assert/strict";
import { calculateRegularPay,
    calculateOvertimePay,
    calculateGrossSalary,
    calculateTax,
    calculateInsurance,
    calculateNetSalary
} from "../calculations.js";

// Unit test
test("Regular pay test", ()=> {
    // ARRANGE
    const hourlyRate = 25;
    const workedHours = 40;
    const expected =  1000;

    // ACT
    const actual = calculateRegularPay(hourlyRate, workedHours);

    // ASSERT using function call
    assert.strictEqual(actual, expected);
});

test("Overtime pay test", ()=> {
    const hourlyRate = 25;
    const workedHours = 42;
    const expected =  75;

    // ACT
    const actual = calculateOvertimePay(hourlyRate, workedHours);

    // ASSERT using function call
    assert.strictEqual(actual, expected);
});

test("Gross salary pay test", ()=> {

    // ARRANGE
    const regularPay = 1000;
    const overTimePay = 75;
    const expected = 1075;

    // ACT
    const actual = calculateGrossSalary(regularPay, overTimePay);

    // ASSERT
    assert.strictEqual(actual, expected);
});

test("Tax deduction test", () => {
    // ARRANGE
    const grossSalary = 1075;
    const expected = 161.25;

    // ACT
    const actual = calculateTax(grossSalary);

    // ASSERT
    assert.strictEqual(actual, expected);
});

test("Insurance deduction test", ()=>  {
    // ARRANGE
    const grossSalary = 1075;
    const expected = 53.75;

    // ACT
    const actual = calculateInsurance(grossSalary);

    // ASSERT
    assert.strictEqual(actual, expected);
});

test("Net salary pay test", ()=> {
    // ARRANGE
    const grossSalary = 1075;
    const taxDeduction = 161.25;
    const insuranceDeduction = 53.75;
    const expected = 860;

    // ACT
    const actual = calculateNetSalary(grossSalary, taxDeduction, insuranceDeduction);

    // ASSERT
    assert.strictEqual(actual, expected);
});

// Boundary testing for Regular pay
test("##### Regular pay boundary testing #####", ()=> {
    // ARRANGE
    const hourlyRate = 25;
    // Test below standard hours
    assert.strictEqual(
        calculateRegularPay(hourlyRate, 39.5),
        987.50
        );

    // Test exactly at standard hours
    assert.strictEqual(
        calculateRegularPay(hourlyRate, 40),
        1000
    );

    // Test above standard hours
    assert.strictEqual(
        calculateRegularPay(hourlyRate, 40.5),
        1000
    );
});

// Boundary testing for Over time pay
test("##### Overtime pay boundaries(below, exactly, overtime STANDARD_HOUR) #####", ()=> {
    // ARRANGE
    const hourlyRate = 25;

    // Test below standard
    assert.strictEqual(
        calculateOvertimePay(hourlyRate, 39.5),
        0
    );

    // Test exactly on regular hours
    assert.strictEqual(
        calculateOvertimePay(hourlyRate, 40),
        0
    );

    // Test overtime pay
    assert.strictEqual(
        calculateOvertimePay(hourlyRate, 40.5),
        18.75
    );
});

// Monetary Precision
test("🎯 Test Regular Pay Precision", ()=>  {
    // ARRANGE
    const hourlyRate = 19.95;
    const workedHours = 3;
    const expected =  59.85;

    // ACT
    const actual = calculateRegularPay(hourlyRate, workedHours);

    // ASSERT
    assert.strictEqual(actual, expected);
});

// Monetary Precision for Overtime pay
test("🎯 Test Overtime precision", ()=>  {
    // ARRANGE
    const hourlyRate = 19.95;
    const workedHours = 42;
    const expected = 59.85
    // ACT
    const actual = calculateOvertimePay(hourlyRate, workedHours)

    // ASSERT
    assert.strictEqual(actual, expected);
});

// Monetary Precision for tax deduction
test("🎯 Tax deduction precision", () =>  {
    // ARRANGE
    const grossSalary = 860;
    const expected= 129;

    // ACT
    const actual = calculateTax(grossSalary);

    // ASSERT
    assert.strictEqual(actual, expected);
});

// Monetary Precision for insurance deduction
test("🎯 Insurance deduction precision", () => {
    // ARRANGE
    const grossSalary = 840;
    const expected = 42;

    // ACT
    const actual = calculateInsurance(grossSalary);

    // ASSERT
    assert.strictEqual(actual, expected);
});