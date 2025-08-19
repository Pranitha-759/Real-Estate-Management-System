
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function MortgageCalculator() {
  const [principal, setPrincipal] = useState(0);
  const [interestRate, setInterestRate] = useState(0);
  const [loanTermYears, setLoanTermYears] = useState(0);
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  const calculateMortgage = () => {
    if (principal > 0 && interestRate > 0 && loanTermYears > 0) {
      const monthlyInterestRate = (interestRate / 100) / 12;
      const numberOfPayments = loanTermYears * 12;
      
      const monthlyPaymentCalculated = 
        (principal * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments)) / 
        (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);
      
      setMonthlyPayment(Number(monthlyPaymentCalculated.toFixed(2)));
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Mortgage Calculator</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <label className="block mb-2">Loan Amount ($)</label>
            <Input 
              type="number" 
              value={principal} 
              onChange={(e) => setPrincipal(Number(e.target.value))}
              placeholder="Enter loan amount"
            />
          </div>
          <div>
            <label className="block mb-2">Annual Interest Rate (%)</label>
            <Input 
              type="number" 
              value={interestRate} 
              onChange={(e) => setInterestRate(Number(e.target.value))}
              placeholder="Enter interest rate"
              step="0.1"
            />
          </div>
          <div>
            <label className="block mb-2">Loan Term (Years)</label>
            <Input 
              type="number" 
              value={loanTermYears} 
              onChange={(e) => setLoanTermYears(Number(e.target.value))}
              placeholder="Enter loan term"
            />
          </div>
          <Button onClick={calculateMortgage} className="w-full">
            Calculate Monthly Payment
          </Button>
          {monthlyPayment > 0 && (
            <div className="mt-4 p-4 bg-secondary/30 rounded-lg">
              <p className="text-lg font-semibold">
                Monthly Payment: ${monthlyPayment.toLocaleString()}
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
