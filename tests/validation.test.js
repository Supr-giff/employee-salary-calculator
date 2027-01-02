import { validateEmployee } from "../validation.js";
import { employee } from "../employeeInfo.js";
import { MIN_HOURLY_RATE, MAX_WEEKLY_HOURS} from "../config.js";
import test from "node:test";
import assert from "node:assert/strict";

// testing with hourlyRate
test("Rejects hourly rate below the minimum", () => {
    // ARRANGE
    const invalidEmployeeHourlyRate = {
        ...employee,
        hourlyRate: MIN_HOURLY_RATE - 0.01
    }
    // ACT & ASSERT
    assert.throws(
        () => validateEmployee(invalidEmployeeHourlyRate),
        {
            name: "ValidationError",
            message: /Hourly rate must be at least/
        }
    );
});

// testing with workedHours
test("Rejects worked hours above the weekly maximum", () => {
    // ARRANGE
    const invalidEmployeeWorkedHours = {
        ...employee,
        workedHours: MAX_WEEKLY_HOURS + 0.5
    }
    // ACT & ASSERT
    assert.throws(
        () => validateEmployee(invalidEmployeeWorkedHours),
        {
            name: "ValidationError",
            message: /Worked hours must be/
        }
    );
});

// testing with negative workedHours
test("Rejects negative worked hours", () => {

    // ARRANGE
    const invalidEmployee = {
        ...employee,
        workedHours: -30
    }

    // ACT & ASSERT
    assert.throws(
        () => validateEmployee(invalidEmployee),
        {
            name: "ValidationError",
            message: /Worked hours must be between/
        }
    );
});

// testing with Invalid employee id
test("Rejects non-integer employee ID", () => {
    // ARRANGE
    const invalidEmployeeId = {
        ...employee,
        id: 1.9
    }

    // ACT & ASSERT
    assert.throws(
        () => validateEmployee(invalidEmployeeId),
        {
            name: "ValidationError",
            message: /Employee ID must be an integer/
        }
    );
});

// testing empty first name
test("Rejects empty first name", () => {
    // ARRANGE
    const invalidEmployeeFirstName = {
        ...employee,
        firstName: ""
    }

    // ACT & ASSERT
    assert.throws(
        () => validateEmployee(invalidEmployeeFirstName),
        {
            name: "ValidationError",
            message: /First name must be a non-empty string/
        }
    );
});

// testing invalid hourly rate type
test("Rejects hourly rate provided as a string", () => {
    // ARRANGE
    const invalidEmployeeHourlyRateType = {
        ...employee,
        hourlyRate: "25"
    }

    //ACT & ASSERT
    assert.throws(
        () => validateEmployee(invalidEmployeeHourlyRateType),
        {
            name: "ValidationError",
            message: /Hourly rate must be a finite number/
        }
    );
});

// test assertDoesNotThrow() for minimum hourly rate
test("Accepts the minimum hourly rate", () => {
    // ARRANGE
    const validEmployeeHourlyRate = {
        ...employee,
        hourlyRate: MIN_HOURLY_RATE
    }

    // ACT & ASSERT
    assert.doesNotThrow(
        () => validateEmployee(validEmployeeHourlyRate)
    );
});

// test assertDoesNotThrow() above minimum hourly rate
test("Accepts hourly rate above the minimum", () => {
    // ARRANGE
    const validEmployeeHourlyRate = {
        ...employee,
        hourlyRate: MIN_HOURLY_RATE + 0.01
    }

    // ACT & ASSERT
    assert.doesNotThrow(
        () => validateEmployee(validEmployeeHourlyRate)
    );
});

// test assertDoesNotThrow() minimum working hours
test("Accepts 0 worked hours", () => {
    // ARRANGE
    const validEmployeeWorkedHours = {
        ...employee,
        workedHours: 0
    }

    // ACT & ASSERT
    assert.doesNotThrow(
        () => validateEmployee(validEmployeeWorkedHours)
    );
});

// test assertDoesNotThrow() over working hours - over time
test("Accepts worked hours below the weekly maximum", () => {
    // ARRANGE
    const validEmployeeWorkedHours = {
        ...employee,
        workedHours: MAX_WEEKLY_HOURS - 0.5
    }

    // ACT & ASSERT
    assert.doesNotThrow(
        () => validateEmployee(validEmployeeWorkedHours)
    );
});

// test assertDoesNotThrow() over working hours - over time
test("Accepts the maximum weekly working hours", () => {
    // ARRANGE
    const validEmployeeWorkedHours = {
        ...employee,
        workedHours: MAX_WEEKLY_HOURS
    }

    // ACT & ASSERT
    assert.doesNotThrow(
        () => validateEmployee(validEmployeeWorkedHours)
    );
});

// test assertDoesNotThrow() minimum employee id : 1
test("Accepts the minimum positive employee ID", () => {
    // ARRANGE
    const validEmployeeId = {
        ...employee,
        id: 1
    }

    // ACT & ASSERT
    assert.doesNotThrow(
        () => validateEmployee(validEmployeeId)
    );
});

const invalidEmployeeCases = [
    { description: "Rejects null employee" , input: null },
    { description: "Rejects employee provided as a string", input: "Alex"},
    { description: "Rejects employee provided as an array", input: [] },
];

for ( const testCase of invalidEmployeeCases ) {
    test(testCase.description, () => {
        // ACT & ASSERT
        assert.throws(
            () => validateEmployee(testCase.input),
            {
                name: "ValidationError",
                message: /Employee must be a valid object/
            }
        );
    });
}