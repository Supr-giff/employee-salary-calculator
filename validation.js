import { ValidationError } from "./errors.js";
import { MIN_HOURLY_RATE, MAX_WEEKLY_HOURS } from "./config.js";

export function validateEmployee(employee) {
    if ( employee === null || typeof employee !== "object" || Array.isArray(employee) ) {
        throw new ValidationError(`Employee must be a valid object. Received ${employee}`);
    }
    if ( !Number.isInteger(employee.id) ) {
        throw new ValidationError(`Employee ID must be an integer.`);
    }
    if ( employee.id <= 0 ) {
        throw new ValidationError(`Employee ID must be positive.`);
    }
    validateString(employee.firstName, "First name");
    validateString(employee.lastName, "Last name");
    validateString(employee.department, "Department");

    // Hourly validation
    if ( !Number.isFinite(employee.hourlyRate)) {
        throw new ValidationError(`Hourly rate must be a finite number. Received ${employee.hourlyRate}`);
    }
    if (employee.hourlyRate < MIN_HOURLY_RATE ) {
        throw new ValidationError(`Hourly rate must be at least €${MIN_HOURLY_RATE.toFixed(2)}. Received ${employee.hourlyRate}`);
    }

    // working hours validation
    if ( !Number.isFinite(employee.workedHours) ) {
        throw new ValidationError(`Worked hours must be a finite number. Received ${employee.workedHours}`);
    }
    if ( employee.workedHours < 0 || employee.workedHours > MAX_WEEKLY_HOURS ) {
        throw new ValidationError(`Worked hours must be between 0 and ${MAX_WEEKLY_HOURS}. Received ${employee.workedHours}`);
    }
}

// Reusable string validation
function validateString(value, fieldName) {
    if ( typeof value !== "string" || value.trim() === "" ) {
        throw new ValidationError(`${fieldName} must be a non-empty string.`);
    }
}

const invalidEmployeeCases = [
    { description: "Rejects null employee" , input: null },
    { description: "Rejects employee provided as a string", input: "Alex"},
    { description: "Rejects employee provided as an array", input: [] },
];
for ( const testCase of invalidEmployeeCases ) {
    tset(testCase.description);

}