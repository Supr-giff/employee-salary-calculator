/*
* Project: Employee salary calculator
* Version: 1.0
*/

// ============================
// 01. Configuration
// ============================
const STANDARD_HOURS = 40;
const OVERTIME_MULTIPLIER = 1.5;
const TAX_RATE = 0.15;
const INSURANCE_RATE = 0.05;

// ============================
// 02. Data structure
// ============================
const employee = {
    firstName: "Sponge",
    lastName: "Bob",
    hourlyRate: 25,
    workedHours: 42
};

const salaryDetails = {
    regularPay: 0,
    overtimePay: 0, // overtimePayRate = 1.5
    grossSalary: 0,
    taxDeduction: 0,
    insuranceDeduction: 0,
    netSalary: 0
};

// ============================
// 03. Input validation
// ============================
function validateInput(hourlyRate, workedHours) {
    if (!Number.isFinite(hourlyRate) || !Number.isFinite(workedHours)) {
        throw new TypeError("Input must be a finite number.");
    }
    if ( hourlyRate < 0 || workedHours < 0 ) {
        throw new RangeError("Input cannot be negative.");
    }
}

// ============================
// 04. Calculation functions
// ============================

// calculate regular pay
function calculateRegularPay(hourlyRate, workedHours) {
    validateInput(hourlyRate, workedHours);
    if ( workedHours > STANDARD_HOURS ) {
        return hourlyRate * STANDARD_HOURS;
    }
    return hourlyRate * workedHours;
}
//console.log(`Regular pay: ${calculateRegularPay(25, 42)}`);

// calculate overtime pay
function calculateOvertimePay(hourlyRate, workedHours) {
    validateInput(hourlyRate, workedHours);
    if ( workedHours > STANDARD_HOURS ) {
        const overtimeHours = workedHours - STANDARD_HOURS;
        return OVERTIME_MULTIPLIER * hourlyRate * overtimeHours;
    }
    return 0;
}
//console.log(`Overtime pay: ${calculateOvertimePay(25, 42)}`);

// calculate gross salary
function calculateGrossSalary(regularPay, overtimePay) {
    return regularPay + overtimePay;
}

// calculate tax
function calculateTax(grossSalary) {
    return grossSalary * TAX_RATE;
}

// calculate insurance
function calculateInsurance(grossSalary) {
    return grossSalary * INSURANCE_RATE;
}

// calculate net income
function calculateNetSalary(grossSalary, taxDeduction, insuranceDeduction) {
    return grossSalary - (taxDeduction + insuranceDeduction);
}

// calculate display salary break down
/*
function displaySalaryBreakdown(employeeName, hourlyRate, workedHours, regularPay, overtimePay, grossSalary, taxDeduction, insuranceDeduction, netSalary) {

}
*/

// ============================
// 05. Display function/ presentation
// ============================
function displaySalaryBreakdown(employee, salaryDetails) {
    console.log(
        `
        ========================================
                EMPLOYEE SALARY REPORT
        ========================================
        Employee Name: ${employee.firstName} ${employee.lastName}
        Hourly Rate: ${employee.hourlyRate.toFixed(2)}
        Worked Hours: ${employee.workedHours}
        
        -------------- EARNINGS ---------------
        Regular Pay: €${salaryDetails.regularPay.toFixed(2)}
        Overtime Pay: €${salaryDetails.overtimePay.toFixed(2)}
        Gross Salary: €${salaryDetails.grossSalary.toFixed(2)}
        
        ------------- DEDUCTIONS --------------
        Tax: €${salaryDetails.taxDeduction.toFixed(2)}
        Insurance: €${salaryDetails.insuranceDeduction.toFixed(2)}
        
        ---------------------------------------
        Net Salary: €${salaryDetails.netSalary.toFixed(2)}
        =======================================
    `);
}

// ============================
// 06. Program execution
// ============================

// Regular pay
salaryDetails.regularPay = calculateRegularPay(
    employee.hourlyRate,
    employee.workedHours
);
//console.log(`Regular pay: ${salaryDetails.regularPay}`);

// test
//validateInput(employee.hourlyRate, employee.workedHours);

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

// Display report
displaySalaryBreakdown(employee, salaryDetails);
