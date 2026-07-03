import { useState } from 'react';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import TaxForm from './components/TaxForm';
import TaxResult from './components/TaxResult';
import ComparisonCard from './components/ComparisonCard';

/*
 * ---------- LOCAL TAX CALCULATOR ----------
 * Computes income tax using standard Indian
 * slab rates for Old and New regimes (FY 2024-25).
 * No backend or API calls — everything runs in the browser.
 */

function calculateOldRegime(grossIncome, otherDeductions, standardDeduction, rebateThreshold) {
  const taxableIncome = Math.max(0, grossIncome - standardDeduction - otherDeductions);

  let grossTax = 0;
  let remaining = taxableIncome;

  const slabs = [
    { limit: 250000, rate: 0 },
    { limit: 250000, rate: 0.05 },
    { limit: 500000, rate: 0.20 },
    { limit: Infinity, rate: 0.30 },
  ];

  for (const slab of slabs) {
    if (remaining <= 0) break;
    const taxable = Math.min(remaining, slab.limit);
    grossTax += taxable * slab.rate;
    remaining -= taxable;
  }

  const rebate = taxableIncome <= rebateThreshold ? Math.min(grossTax, 12500) : 0;
  const taxAfterRebate = Math.max(0, grossTax - rebate);
  const cess = taxAfterRebate * 0.04;
  const netTax = taxAfterRebate + cess;

  return { taxableIncome, grossTax, rebate, taxAfterRebate, cess, netTax };
}

function calculateNewRegime(grossIncome, _otherDeductions, standardDeduction, rebateThreshold) {
  const taxableIncome = Math.max(0, grossIncome - standardDeduction);

  let grossTax = 0;
  let remaining = taxableIncome;

  const slabs = [
    { limit: 300000, rate: 0 },
    { limit: 400000, rate: 0.05 },
    { limit: 300000, rate: 0.10 },
    { limit: 200000, rate: 0.15 },
    { limit: 300000, rate: 0.20 },
    { limit: Infinity, rate: 0.30 },
  ];

  for (const slab of slabs) {
    if (remaining <= 0) break;
    const taxable = Math.min(remaining, slab.limit);
    grossTax += taxable * slab.rate;
    remaining -= taxable;
  }

  const rebate = taxableIncome <= rebateThreshold ? Math.min(grossTax, 25000) : 0;
  const taxAfterRebate = Math.max(0, grossTax - rebate);
  const cess = taxAfterRebate * 0.04;
  const netTax = taxAfterRebate + cess;

  return { taxableIncome, grossTax, rebate, taxAfterRebate, cess, netTax };
}

function computeTax(payload) {
  const { grossAnnualIncome, otherDeductions, standardDeduction, rebateThreshold, regime } = payload;

  if (regime === 'OLD') {
    return calculateOldRegime(grossAnnualIncome, otherDeductions, standardDeduction, rebateThreshold);
  }
  return calculateNewRegime(grossAnnualIncome, otherDeductions, standardDeduction, rebateThreshold);
}

/* ------------------------------------------------ */

function App() {
  // Views: 'landing' | 'login' | 'form' | 'result' | 'compare'
  const [view, setView] = useState('landing');
  const [loggedIn, setLoggedIn] = useState(false);
  const [result, setResult] = useState(null);
  const [regime, setRegime] = useState('OLD');
  const [compareResults, setCompareResults] = useState({ old: null, new: null });

  // Navigation helpers
  const goToLogin = () => setView('login');
  const goToLanding = () => setView('landing');

  const handleLogin = () => {
    setLoggedIn(true);
    setView('form');
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setView('landing');
    setResult(null);
    setCompareResults({ old: null, new: null });
  };

  const handleCalculate = (payload) => {
    if (payload.regime === 'BOTH') {
      const oldData = computeTax({ ...payload, regime: 'OLD' });
      const newData = computeTax({ ...payload, regime: 'NEW' });
      setCompareResults({ old: oldData, new: newData });
      setView('compare');
    } else {
      const data = computeTax(payload);
      setResult(data);
      setRegime(payload.regime);
      setView('result');
    }
  };

  const handleBack = () => {
    setView('form');
  };

  return (
    <>
      {/* -------- Landing Page -------- */}
      {view === 'landing' && (
        <LandingPage onGetStarted={goToLogin} />
      )}

      {/* -------- Login Page -------- */}
      {view === 'login' && (
        <LoginPage onLogin={handleLogin} onBack={goToLanding} />
      )}

      {/* -------- Calculator & Results (requires login) -------- */}
      {loggedIn && (
        <>
          {view === 'form' && (
            <TaxForm
              onCalculate={handleCalculate}
              onLogout={handleLogout}
            />
          )}

          {view === 'result' && result && (
            <TaxResult result={result} regime={regime} onBack={handleBack} />
          )}

          {view === 'compare' && (
            <ComparisonCard
              oldResult={compareResults.old}
              newResult={compareResults.new}
              onBack={handleBack}
            />
          )}

          {view !== 'landing' && view !== 'login' && (
            <footer className="app-footer">
              Made for academic purposes &middot; Income Tax Slab Engine
            </footer>
          )}
        </>
      )}
    </>
  );
}

export default App;
