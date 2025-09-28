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
        function CalculateTaxes(grossPay){
            return grossPay * .15;}