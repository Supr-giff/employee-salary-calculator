import { calculateSalary } from "../salaryService.js";
import { assertEqual, runTest } from "./testUtils.js";

function testCalculateSalary() {
    // ARRANGE
    const testEmployee = {
        id: 1,
        firstName: "John",
        lastName: "Cena",
        department: "Finance",
        hourlyRate: 25,
        workedHours: 42
    }

    // ACT
    const actual = calculateSalary(testEmployee);

    // ASSERT
    assertEqual("Regular pay", actual.regularPay, 1000 );
    assertEqual("Overtime pay", actual.overtimePay, 75);
    assertEqual("Gross salary", actual.grossSalary, 1075);
    assertEqual("Tax deduction", actual.taxDeduction, 161.25);
    assertEqual("Insurance Deduction", actual.insuranceDeduction, 53.75);
    assertEqual("Net salary", actual.netSalary, 860);
}

runTest(
    "🤖 Integration test:",
    testCalculateSalary
);