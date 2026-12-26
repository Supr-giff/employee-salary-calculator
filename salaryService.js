import { calculateRegularPay,
    calculateOvertimePay,
    calculateTax,
    calculateInsurance,
    calculateNetSalary,
    calculateGrossSalary
} from "./calculations.js";
import { validateEmployee } from "./validation.js";


export function calculateSalary(employee) {
    // validate input check;
    validateEmployee(employee);

    const salaryDetails = {
        regularPay: 0,
        overtimePay: 0, // overtimePayRate = 1.5
        grossSalary: 0,
        taxDeduction: 0,
        insuranceDeduction: 0,
        netSalary: 0
    };

    // Regular pay
    salaryDetails.regularPay = calculateRegularPay(
        employee.hourlyRate,
        employee.workedHours
    );

    // Overtime pay
    salaryDetails.overtimePay = calculateOvertimePay(
        employee.hourlyRate,
        employee.workedHours
    );

    // Gross salary
    salaryDetails.grossSalary = calculateGrossSalary(
        salaryDetails.regularPay,
        salaryDetails.overtimePay
    );

    // Tax calculation
    salaryDetails.taxDeduction = calculateTax(
        salaryDetails.grossSalary
    );

    // Insurance calculation
    salaryDetails.insuranceDeduction = calculateInsurance(
        salaryDetails.grossSalary
    );

    // calculate net salary
    salaryDetails.netSalary = calculateNetSalary(
        salaryDetails.grossSalary,
        salaryDetails.taxDeduction,
        salaryDetails.insuranceDeduction
    );

    return salaryDetails;
}