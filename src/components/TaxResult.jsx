function TaxResult({ result, regime, onBack }) {
  const isNew = regime === 'NEW';

  const formatCurrency = (value) => {
    if (value === undefined || value === null) return '₹0';
    return '₹' + Number(value).toLocaleString('en-IN');
  };

  const rows = [
    { label: 'Taxable Income', value: result.taxableIncome, emoji: '💰' },
    { label: 'Gross Tax', value: result.grossTax, emoji: '📋' },
    { label: 'Rebate', value: result.rebate, emoji: '🎁' },
    { label: 'Tax After Rebate', value: result.taxAfterRebate, emoji: '📉' },
    { label: 'Cess (4%)', value: result.cess, emoji: '🏥' },
    { label: 'Net Tax', value: result.netTax, highlight: true, emoji: '🧾' },
  ];

  return (
    <div className="card fade-in">
      {/* Header */}
      <div className="card-header">
        <span className="card-logo">🧮 Tax Slab Engine</span>
        <span className={`card-badge ${isNew ? 'new-regime' : ''}`}>
          {isNew ? 'NEW' : 'OLD'}
        </span>
      </div>

      {/* Title */}
      <div className="result-title">
        <span className={`result-title-emoji ${isNew ? 'new-regime' : ''}`}>
          {isNew ? '🧾' : '🏛️'}
        </span>
        <div>
          <h2>{isNew ? 'New Regime' : 'Old Regime'}</h2>
          <p className="result-subtitle">Tax breakdown summary</p>
        </div>
      </div>

      {/* Rows */}
      <div className="result-rows">
        {rows.map((row) => (
          <div
            key={row.label}
            className={`result-row ${
              row.highlight
                ? isNew
                  ? 'highlight-green'
                  : 'highlight'
                : ''
            }`}
          >
            <span className="result-row-label">
              <span className="result-row-emoji">{row.emoji}</span>
              {row.label}
            </span>
            <span className="result-row-value">
              {formatCurrency(row.value)}
            </span>
          </div>
        ))}
      </div>

      {/* Back Button */}
      {onBack && (
        <button className="btn-back" onClick={onBack}>
          ← Back to Calculator
        </button>
      )}
    </div>
  );
}

export default TaxResult;
