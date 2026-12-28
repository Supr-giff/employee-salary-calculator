import { validateEmployee } from "../validation.js";
import { ValidationError } from "../errors.js";
import { employee } from "../employeeInfo.js";
import {assertThrows, runTest} from "./testUtils.js";

/* The spread operator (...) creates a shallow copy of
the employee object's enumerable properties,
and then we override hourlyRate.
 */
const invalidEmployee = {
    ...employee,
    hourlyRate: 14.89
}

function testBelowMinimumHourlyRate() {
    // ARRANGE
    const invalidEmployee = {
        ...employee,
        hourlyRate: 14.89
    }
    // ACT & ASSERT
    assertThrows(
        "Reject hourly rate below minimum",
        () => validateEmployee(invalidEmployee),
        ValidationError
    );
    /*
    try {
        validateEmployee(invalidEmployee);
        console.log("FAIL: Excepted ValidationError.");
    } catch (error) {
        if (error instanceof ValidationError) {
            console.log("PASS: Below minimum hourly rate rejected.");
        } else {
            throw error;
        }
    }

     */
}

runTest(
    "Testing below minimum hourly rate.",
    testBelowMinimumHourlyRate
);

function testAboveMaximumWorkingHours() {
    // ARRANGE
    const invalidEmployee = {
        ...employee,
        workedHours: 84.5
    }
    // ACT
    try {
        validateEmployee(invalidEmployee);
        console.log("FAIL: Excepted ValidationError.");
    } catch(error) {
        if (error instanceof ValidationError) {
            console.log("PASS: Above maximum hourly rate rejected.");
        } else {
            throw error;
        }
    }
}

runTest(
    "Testing above maximum hourly rate.",
    testAboveMaximumWorkingHours
);