import { STANDARD_HOURS,
    OVERTIME_MULTIPLIER,
    TAX_RATE,
    INSURANCE_RATE,
} from "./config.js";

// calculate regular pay
export function calculateRegularPay(hourlyRate, workedHours) {
    if ( workedHours > STANDARD_HOURS ) {
        return hourlyRate * STANDARD_HOURS;
    }
    return hourlyRate * workedHours;
}

// calculate overtime pay
export function calculateOvertimePay(hourlyRate, workedHours) {
    if ( workedHours > STANDARD_HOURS ) {
        const overtimeHours = workedHours - STANDARD_HOURS;
        return OVERTIME_MULTIPLIER * hourlyRate * overtimeHours;
    }
    return 0;
}

// calculate gross salary
export function calculateGrossSalary(regularPay, overtimePay) {
    return regularPay + overtimePay;
}

// calculate tax
export function calculateTax(grossSalary) {
    return grossSalary * TAX_RATE;
}

// calculate insurance
export function calculateInsurance(grossSalary) {
    return grossSalary * INSURANCE_RATE;
}

// calculate net income
export function calculateNetSalary(grossSalary, taxDeduction, insuranceDeduction) {
    return grossSalary - (taxDeduction + insuranceDeduction);
}