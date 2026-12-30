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
    return calculateDeduction(grossSalary, TAX_RATE);
}

// calculate insurance deduction
export function calculateInsurance(grossSalary) {
    return calculateDeduction(grossSalary, INSURANCE_RATE);
}

function calculateDeduction(grossSalary, rate) {
    const cents = toCents(grossSalary);
    const deduction = cents * rate;
    return toEuros(Math.round(deduction));
}

// calculate net income
export function calculateNetSalary(grossSalary, taxDeduction, insuranceDeduction) {
    const grossSalaryInCents = toCents(grossSalary);
    const taxDeductionIncents = toCents(taxDeduction);
    const insuranceDeductionIncents = toCents(insuranceDeduction);

    const totalDeductionInCents = taxDeductionIncents + insuranceDeductionIncents;

    const totalNetSalaryInCents = grossSalaryInCents - totalDeductionInCents;

    return toEuros(Math.round(totalNetSalaryInCents));
}