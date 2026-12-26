/*
* Project: Employee salary calculator
* Version: 1.4
*/
import { ValidationError } from "./errors.js";
import { employee } from "./employeeInfo.js";
import { calculateSalary } from "./salaryService.js";
import { displaySalaryBreakdown } from "./report.js";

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