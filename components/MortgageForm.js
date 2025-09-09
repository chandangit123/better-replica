import { useState, useEffect } from 'react';

function monthlyPayment(principal, annualRatePct, years) {
  // monthly payment formula: M = P * r*(1+r)^n / ((1+r)^n -1)
  if (!principal || !annualRatePct || !years) return 0;
  const P = Number(principal);
  const r = Number(annualRatePct) / 100 / 12; // monthly rate
  const n = Number(years) * 12;
  if (r === 0) return P / n;
  const pow = Math.pow(1 + r, n);
  return P * (r * pow) / (pow - 1);
}

export default function MortgageForm({initialTax=0, initialZip=''}) {
  const [loan, setLoan] = useState(300000);
  const [rate, setRate] = useState(6.5);
  const [term, setTerm] = useState(30);
  const [taxes, setTaxes] = useState(initialTax);
  const [insurance, setInsurance] = useState(1000); // annual
  const [monthly, setMonthly] = useState(0);

  useEffect(() => {
    const base = monthlyPayment(loan, rate, term);
    // taxes and insurance are annual amounts — convert to monthly
    const monthlyTax = Number(taxes) / 12;
    const monthlyInsurance = Number(insurance) / 12;
    setMonthly((Math.round((base + monthlyTax + monthlyInsurance) * 100) / 100));
  }, [loan, rate, term, taxes, insurance]);

  return (
    <div>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:12}}>
        <div>
          <label>Loan Amount</label><br/>
          <input type="number" value={loan} onChange={e=>setLoan(e.target.value)} />
        </div>
        <div>
          <label>Interest Rate (% p.a.)</label><br/>
          <input type="number" step="0.01" value={rate} onChange={e=>setRate(e.target.value)} />
        </div>
        <div>
          <label>Term (years)</label><br/>
          <input type="number" value={term} onChange={e=>setTerm(e.target.value)} />
        </div>
        <div>
          <label>Annual Property Taxes</label><br/>
          <input type="number" value={taxes} onChange={e=>setTaxes(e.target.value)} />
        </div>
        <div>
          <label>Annual Insurance</label><br/>
          <input type="number" value={insurance} onChange={e=>setInsurance(e.target.value)} />
        </div>
      </div>

      <div style={{marginTop:20, padding:16, border:'1px solid #e5e7eb', borderRadius:8}}>
        <h3>Estimated Monthly Payment</h3>
        <div style={{fontSize:28, fontWeight:700}}> ${monthly.toLocaleString()} / month</div>
        <small>Includes principal & interest + taxes & insurance</small>
      </div>
    </div>
  );
}
