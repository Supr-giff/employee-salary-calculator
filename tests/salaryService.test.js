import { calculateSalary } from "../salaryService.js";
import { describe, it } from "node:test";
import assert from "node:assert/strict";

describe("Salary service", () => {

    it("Calculates the complete salary breakdown for a valid employee", () => {
        // ARRANGE
        const employee = {
          id: 1,
          firstName: "John",
          lastName: "Legend",
          department: "Engineering",
          hourlyRate: 20,
          workedHours: 42
        };
        const expected = {
            regularPay: 800,
            overtimePay: 60,
            grossSalary: 860,
            taxDeduction: 129,
            insuranceDeduction: 43,
            netSalary: 688
        };

        // ACT
        const actual = calculateSalary(employee);

        // ASSERT
        assert.deepStrictEqual(actual, expected);
    });
});

/*
function testCalculateSalary() {
    // ARRANGE
    const testEmployee = {
        id: 2,
        firstName: "Alice",
        lastName: "Smith",
        department: "IT",
        hourlyRate: 19.95,
        workedHours: 42
    }

    // ACT
    const actual = calculateSalary(testEmployee);

    // ASSERT
    assertEqual("Regular pay", actual.regularPay, 798 );
    assertEqual("Overtime pay", actual.overtimePay, 59.85);
    assertEqual("Gross salary", actual.grossSalary, 857.85);
    assertEqual("Tax deduction", actual.taxDeduction, 128.68);
    assertEqual("Insurance Deduction", actual.insuranceDeduction, 42.89);
    assertEqual("Net salary", actual.netSalary, 686.28);
}

runTest(
    "🤖 Integration test:",
    testCalculateSalary
);

 */