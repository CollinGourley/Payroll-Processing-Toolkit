// Step 2 Employee Array
    const employees = [
  { name: "Warren", hourlyRate: 15, hoursWorked: 42 },
  { name: "Lauren", hourlyRate: 25, hoursWorked: 48 },
  { name: "Alex", hourlyRate: 35, hoursWorked: 55 }
];
// Step 3 Calculate Base Pay
    function calculateBasePay(hourlyRate,hoursWorked) {
        return hourlyRate * Math.min(hoursWorked,40)
    }
// Step 4 Overtime pay
    function calculateOvertimePay(hourlyRate,hoursWorked){
        return hoursWorked > 40 ? (hoursWorked-40)*(hourlyRate * 1.5) :0;}
// Step 5 Taxes
        function calculateTaxes(grossPay){
            return grossPay * .15;}
// Step 6 Process Payroll
         function processPayroll(employees){
            const basePay = calculateBasePay(employees.hourlyRate,employees.hoursWorked);
            const overtimePay = calculateOvertimePay(employees.hourlyRate, employees.hoursWorked);
            const grossPay = basePay + overtimePay;
            const taxes = calculateTaxes (grossPay);
            const netPay = grossPay - taxes;

            return{
                name: employees.name,
                basePay,
                overtimePay,
                grossPay,
                netPay,
            };
         }
// Step 7 Loop Through Employee Array
         employees.forEach(emp=> {
            console.log(processPayroll(emp));
         });