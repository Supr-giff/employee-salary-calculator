import { STANDARD_HOURS,
    OVERTIME_MULTIPLIER,
    TAX_RATE,
    INSURANCE_RATE,
} from "./config.js";
import { toCents, toEuros } from "./money.js";

// calculate regular pay with monetary conversion
export function calculateRegularPay(hourlyRate, workedHours) {

    const hourlyRateInCent = toCents(hourlyRate);
    const regularHours = Math.min(workedHours, STANDARD_HOURS);
    const regularPayInCents = hourlyRateInCent * regularHours;
    const roundedPay = Math.round(regularPayInCents);

    return toEuros(roundedPay);
}

export function calculateOvertimePay(hourlyRate, workedHours) {

    const hourlyRateInCents = toCents(hourlyRate);
    const overtimeHours = Math.max(0, workedHours - STANDARD_HOURS);

    const overtimePayIncents =  overtimeHours * hourlyRateInCents * OVERTIME_MULTIPLIER;

    const roundedOvertimePay = Math.round(overtimePayIncents);

    return toEuros(roundedOvertimePay);
}

// calculate gross salary
export function calculateGrossSalary(regularPay, overtimePay) {
    const regularPayInCents = toCents(regularPay);
    const overtimePayInCents = toCents(overtimePay);
    const totalGrossSalaryInCents = regularPayInCents + overtimePayInCents;
    return toEuros(totalGrossSalaryInCents);
}

// calculate tax deduction
export function calculateTax(grossSalary) {
    const grossSalaryInCents = toCents(grossSalary);
    const taxDeductionInCents = grossSalaryInCents * TAX_RATE;
    const roundedTaxRateInCents = Math.round(taxDeductionInCents);
    return toEuros(roundedTaxRateInCents);
}

// calculate insurance deduction
export function calculateInsurance(grossSalary) {
    const grossSalaryInCents = toCents(grossSalary);
    const insuranceDeductionInCents = grossSalaryInCents * INSURANCE_RATE;
    const roundedInsuranceDeductionInCents = Math.round(insuranceDeductionInCents);
    return toEuros(roundedInsuranceDeductionInCents);
}
/*
function calculateDeduction(grossSalary, rate) {
    const cents = toCents(grossSalary);
    const deduction = cents * rate;
    return toEuros(Math.round(deduction));
}
*/

// calculate net income
export function calculateNetSalary(grossSalary, taxDeduction, insuranceDeduction) {
    return grossSalary - (taxDeduction + insuranceDeduction);
}