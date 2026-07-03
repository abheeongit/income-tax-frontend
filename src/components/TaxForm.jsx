import { useState } from 'react';

function TaxForm({ onCalculate, onLogout }) {
  const [grossIncome, setGrossIncome] = useState('');
  const [otherDeductions, setOtherDeductions] = useState('');
  const [standardDeduction, setStandardDeduction] = useState('50000');
  const [rebateThreshold, setRebateThreshold] = useState('500000');
  const [regime, setRegime] = useState('OLD');

  const handleSubmit = () => {
    if (!grossIncome || parseFloat(grossIncome) <= 0) {
      return; // silently prevent empty submit
    }
    const payload = {
      grossAnnualIncome: parseFloat(grossIncome) || 0,
      otherDeductions: parseFloat(otherDeductions) || 0,
      standardDeduction: parseFloat(standardDeduction) || 0,
      rebateThreshold: parseFloat(rebateThreshold) || 0,
      regime: regime,
    };
    onCalculate(payload);
  };

  const handleReset = () => {
    setGrossIncome('');
    setOtherDeductions('');
    setStandardDeduction('50000');
    setRebateThreshold('500000');
    setRegime('OLD');
  };

  // Is the form valid enough to submit?
  const canSubmit = grossIncome && parseFloat(grossIncome) > 0;

  return (
    <div className="card fade-in">
      {/* Header */}
      <div className="card-header">
        <span className="card-logo">🧮 Tax Slab Engine</span>
        <div className="card-header-right">
          <span className="card-badge">INPUT</span>
          {onLogout && (
            <button className="logout-btn" onClick={onLogout} title="Sign out">
              🚪
            </button>
          )}
        </div>
      </div>

      {/* Title */}
      <div className="form-title">
        <span className="form-title-emoji">📊</span>
        <div>
          <h1>Income Tax Calculator</h1>
          <p className="form-subtitle">
            Enter your details below to compute your tax
          </p>
        </div>
      </div>

      {/* Input Fields */}
      <div className="form-fields">
        <div className="input-group">
          <label className="input-label" htmlFor="gross-income">
            <span className="input-label-emoji">📊</span>
            Gross Annual Income
          </label>
          <div className="input-wrapper">
            <span className="input-prefix">₹</span>
            <input
              id="gross-income"
              className="input-field has-prefix"
              type="number"
              placeholder="e.g. 1200000"
              value={grossIncome}
              onChange={(e) => setGrossIncome(e.target.value)}
            />
          </div>
        </div>

        <div className="input-group">
          <label className="input-label" htmlFor="other-deductions">
            <span className="input-label-emoji">🧾</span>
            Other Deductions
          </label>
          <div className="input-wrapper">
            <span className="input-prefix">₹</span>
            <input
              id="other-deductions"
              className="input-field has-prefix"
              type="number"
              placeholder="e.g. 150000"
              value={otherDeductions}
              onChange={(e) => setOtherDeductions(e.target.value)}
            />
          </div>
        </div>

        <div className="input-group">
          <label className="input-label" htmlFor="standard-deduction">
            <span className="input-label-emoji">🏦</span>
            Standard Deduction
          </label>
          <div className="input-wrapper">
            <span className="input-prefix">₹</span>
            <input
              id="standard-deduction"
              className="input-field has-prefix"
              type="number"
              placeholder="e.g. 50000"
              value={standardDeduction}
              onChange={(e) => setStandardDeduction(e.target.value)}
            />
          </div>
        </div>

        <div className="input-group">
          <label className="input-label" htmlFor="rebate-threshold">
            <span className="input-label-emoji">✅</span>
            Rebate Threshold
          </label>
          <div className="input-wrapper">
            <span className="input-prefix">₹</span>
            <input
              id="rebate-threshold"
              className="input-field has-prefix"
              type="number"
              placeholder="e.g. 500000"
              value={rebateThreshold}
              onChange={(e) => setRebateThreshold(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Regime Selector */}
      <div className="regime-selector">
        <span className="regime-selector-label">Select Tax Regime</span>
        <div className="regime-options">
          <button
            className={`regime-option ${regime === 'OLD' ? 'active' : ''}`}
            onClick={() => setRegime('OLD')}
          >
            🏛️ Old Regime
          </button>
          <button
            className={`regime-option ${regime === 'NEW' ? 'active' : ''}`}
            onClick={() => setRegime('NEW')}
          >
            🧾 New Regime
          </button>
          <button
            className={`regime-option ${regime === 'BOTH' ? 'active' : ''}`}
            onClick={() => setRegime('BOTH')}
          >
            ⚖️ Compare Both
          </button>
        </div>
      </div>

      {/* Buttons */}
      <div className="btn-group">
        <button
          className={`btn btn-primary ${!canSubmit ? 'btn-disabled' : ''}`}
          onClick={handleSubmit}
          disabled={!canSubmit}
        >
          Calculate Tax
        </button>
        <button className="btn btn-secondary" onClick={handleReset}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default TaxForm;
