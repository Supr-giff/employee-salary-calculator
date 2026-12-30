import { calculateSalary } from "../salaryService.js";
import { assertEqual, runTest } from "./testUtils.js";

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