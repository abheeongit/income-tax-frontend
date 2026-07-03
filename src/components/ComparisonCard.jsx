import TaxResult from './TaxResult';

function ComparisonCard({ oldResult, newResult, onBack }) {
  const oldTax = oldResult?.netTax ?? 0;
  const newTax = newResult?.netTax ?? 0;

  const recommended = oldTax <= newTax ? 'Old Regime' : 'New Regime';
  const savings = Math.abs(oldTax - newTax);

  const formatCurrency = (value) => {
    return '₹' + Number(value).toLocaleString('en-IN');
  };

  return (
    <div className="fade-in">
      {/* Side-by-side results */}
      <div className="compare-container">
        <TaxResult result={oldResult} regime="OLD" />
        <TaxResult result={newResult} regime="NEW" />
      </div>

      {/* Recommendation */}
      <div className="recommendation-card fade-in">
        <div className="recommendation-header">
          <span className="recommendation-emoji">🏆</span>
          <h2>Recommendation</h2>
        </div>

        <div className="recommendation-content">
          <div className="recommendation-item">
            <div className="recommendation-item-label">Recommended Regime</div>
            <div className="recommendation-item-value">
              {recommended === 'Old Regime' ? '🏛️' : '🧾'} {recommended}
            </div>
          </div>
          <div className="recommendation-item">
            <div className="recommendation-item-label">You Save</div>
            <div className="recommendation-item-value">
              {formatCurrency(savings)}
            </div>
          </div>
        </div>
      </div>

      {/* Back Button */}
      <div style={{ width: '100%', maxWidth: '1120px', marginTop: '20px' }}>
        <button className="btn-back" onClick={onBack}>
          ← Back to Calculator
        </button>
      </div>
    </div>
  );
}

export default ComparisonCard;
