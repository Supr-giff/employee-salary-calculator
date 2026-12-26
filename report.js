export function displaySalaryBreakdown(employee, salaryDetails) {
    console.log(
        `
        ========================================
              WEEKLY EMPLOYEE SALARY REPORT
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