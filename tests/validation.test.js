import { validateEmployee } from "../validation.js";
import { ValidationError } from "../errors.js";
import { employee } from "../employeeInfo.js";
import {assertThrows, assertDoesNotThrow, runTest} from "./testUtils.js";

/* The spread operator (...) creates a shallow copy of
the employee object's enumerable properties,
and then we override hourlyRate.
 */
const invalidEmployee = {
    ...employee,
    hourlyRate: 14.89
}

// testing with hourlyRate
function testBelowMinimumHourlyRate() {
    // ARRANGE
    const invalidEmployeeHourlyRate = {
        ...employee,
        hourlyRate: 14.89
    }
    // ACT & ASSERT
    assertThrows(
        "Reject hourly rate below minimum",
        () => validateEmployee(invalidEmployeeHourlyRate),
        ValidationError
    );
}

runTest(
    "- Testing below minimum hourly rate.",
    testBelowMinimumHourlyRate
);

// testing with workedHours
function testAboveMaximumWorkingHours() {
    // ARRANGE
    const invalidEmployeeWorkedHours = {
        ...employee,
        workedHours: 84.5
    }
    // ACT & ASSERT
    assertThrows(
        "Reject working hours above maximum working hours",
        () => validateEmployee(invalidEmployeeWorkedHours),
        ValidationError
    );
}

runTest(
    "- Testing above maximum working hours",
    testAboveMaximumWorkingHours
);

// testing with negative workedHours
function testNegativeWorkingHours() {

    // ARRANGE
    const invalidEmployeeNegativeWorkedHours = {
        ...employee,
        workedHours: -30
    }

    // ACT & ASSERT
    assertThrows(
        "Reject negative working hours",
        () => validateEmployee(invalidEmployeeNegativeWorkedHours),
        ValidationError
    );
}

runTest(
    "- Testing negative working hours",
    testNegativeWorkingHours
);

// testing with Invalid employee id
function testInvalidEmployeeId() {
    // ARRANGE
    const invalidEmployeeId = {
        ...employee,
        id: 1.3
    }

    // ACT & ASSERT
    assertThrows(
        "Reject invalid employee id",
        () => validateEmployee(invalidEmployeeId),
        ValidationError
    );
}

runTest(
    "- Testing invalid employee id",
    testInvalidEmployeeId
);

// testing empty first name
function testEmptyFirstName() {
    // ARRANGE
    const invalidEmployeeFirstName = {
        ...employee,
        firstName: ""
    }

    // ACT & ASSERT
    assertThrows(
        "Reject invalid employee first name",
        () => validateEmployee(invalidEmployeeFirstName),
        ValidationError
    );
}

runTest(
    " - Testing invalid employee name",
    testEmptyFirstName
);

// testing invalid hourly rate type
function testInvalidHourlyRateType() {
    // ARRANGE
    const invalidEmployeeHourlyRateType = {
        ...employee,
        hourlyRate: "25"
    }

    //ACT & ASSERT
    assertThrows(
        "Reject invalid employee hourlyRateType",
        () => validateEmployee(invalidEmployeeHourlyRateType),
        ValidationError
    );
}

runTest(
    "- Testing invalid hourly rate type",
    testInvalidHourlyRateType
);

// test assertDoesNotThrow() for minimum hourly rate
function testMinimumHourlyRate() {
    // ARRANGE
    const validEmployeeHourlyRate = {
        ...employee,
        hourlyRate: 14.90
    }

    // ACT & ASSERT
    assertDoesNotThrow(
        "Accept minimum hourly rate",
        () => validateEmployee(validEmployeeHourlyRate)
    );
}

runTest(
    "- Testing minimum hourly rate ",
    testMinimumHourlyRate
);

// test assertDoesNotThrow() above minimum hourly rate
function testAboveMinimumHourlyRate() {
    // ARRANGE
    const validEmployeeHourlyRate = {
        ...employee,
        hourlyRate: 14.91
    }

    // ACT & ASSERT
    assertDoesNotThrow(
        "Accept above minimum hourly rate",
        () => validateEmployee(validEmployeeHourlyRate)
    );
}

runTest(
    "- Testing above minimum hourly rate",
    testAboveMinimumHourlyRate
);

// test assertDoesNotThrow() minimum working hours
function testMinimumWorkingHours() {
    // ARRANGE
    const validEmployeeWorkedHours = {
        ...employee,
        workedHours: 0
    }

    // ACT & ASSERT
    assertDoesNotThrow(
        "Accept minimum working hours",
        () => validateEmployee(validEmployeeWorkedHours)
    );
}

runTest(
    "- Testing minimum working hours",
    testMinimumWorkingHours
);

// test assertDoesNotThrow() over working hours - over time
function testBelowMaximumWorkingHours() {
    // ARRANGE
    const validEmployeeWorkedHours = {
        ...employee,
        workedHours: 83.5
    }

    // ACT & ASSERT
    assertDoesNotThrow(
        "Accept below maximum working hours",
        () => validateEmployee(validEmployeeWorkedHours)
    );
}

runTest(
    "- Testing below maximum working hours.",
    testBelowMaximumWorkingHours
);

// test assertDoesNotThrow() over working hours - over time
function testMaximumWorkingHours() {
    // ARRANGE
    const validEmployeeWorkedHours = {
        ...employee,
        workedHours: 84
    }

    // ACT & ASSERT
    assertDoesNotThrow(
        "Accept maximum working hours",
        () => validateEmployee(validEmployeeWorkedHours)
    );
}

runTest(
    "- Testing maximum working hours.",
    testMaximumWorkingHours
);

// test assertDoesNotThrow() minimum employee id : 1
function testMinimumEmployeeId() {
    // ARRANGE
    const validEmployeeId = {
        ...employee,
        id: 1
    }

    // ACT & ASSERT
    assertDoesNotThrow(
        "Accept minimum employee ID.",
        () => validateEmployee(validEmployeeId)
    );
}

runTest(
    "- Testing minimum employee ID..",
    testMinimumEmployeeId
);