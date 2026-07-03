function LandingPage({ onGetStarted }) {
  return (
    <div className="landing fade-in">
      {/* Hero */}
      <div className="landing-hero">
        <div className="landing-hero-badge">🇮🇳 Indian Tax System</div>
        <h1 className="landing-hero-title">
          Income Tax <span className="text-blue">Slab Engine</span>
        </h1>
        <p className="landing-hero-subtitle">
          A simple tool to compute, compare, and understand your income tax
          under both the Old and New regimes — built for clarity, not confusion.
        </p>
        <button className="btn btn-primary landing-cta" onClick={onGetStarted}>
          🧮 Open Calculator
        </button>
      </div>

      {/* Why Section */}
      <div className="landing-section">
        <h2 className="landing-section-title">
          💡 Why Should You Calculate Your Taxes?
        </h2>
        <div className="landing-cards">
          <div className="landing-card">
            <span className="landing-card-emoji">📋</span>
            <h3>Know What You Owe</h3>
            <p>
              Understanding your tax liability helps you plan your finances
              better and avoid last-minute surprises during filing season.
            </p>
          </div>
          <div className="landing-card">
            <span className="landing-card-emoji">💰</span>
            <h3>Maximize Savings</h3>
            <p>
              By comparing Old vs New regime, you can pick the one that saves
              you more money — sometimes the difference is in lakhs.
            </p>
          </div>
          <div className="landing-card">
            <span className="landing-card-emoji">📊</span>
            <h3>Better Financial Planning</h3>
            <p>
              Knowing your net tax helps you budget for investments, EMIs,
              and savings goals with real numbers, not guesswork.
            </p>
          </div>
        </div>
      </div>

      {/* Risks Section */}
      <div className="landing-section">
        <h2 className="landing-section-title">
          ⚠️ Risks of Not Calculating Taxes Properly
        </h2>
        <div className="landing-risks">
          <div className="landing-risk-item">
            <span className="risk-icon risk-red">🚨</span>
            <div>
              <h4>Penalties & Interest</h4>
              <p>
                Under-reporting income or miscalculating tax can lead to
                penalties under Section 234A, 234B, and 234C — up to 50% of
                the tax amount in some cases.
              </p>
            </div>
          </div>
          <div className="landing-risk-item">
            <span className="risk-icon risk-orange">📉</span>
            <div>
              <h4>Choosing the Wrong Regime</h4>
              <p>
                Many taxpayers blindly pick New Regime without comparing.
                Depending on your deductions, the Old Regime could save you
                significantly more.
              </p>
            </div>
          </div>
          <div className="landing-risk-item">
            <span className="risk-icon risk-orange">⏰</span>
            <div>
              <h4>Missed Deadlines</h4>
              <p>
                Without advance tax planning, you may miss quarterly advance
                tax payments, resulting in interest charges that add up fast.
              </p>
            </div>
          </div>
          <div className="landing-risk-item">
            <span className="risk-icon risk-red">🔍</span>
            <div>
              <h4>Income Tax Notices</h4>
              <p>
                Discrepancies between reported income and actual TDS/Form 26AS
                data can trigger scrutiny notices from the IT department.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="landing-bottom-cta">
        <p>Ready to find out your tax liability?</p>
        <button className="btn btn-primary landing-cta" onClick={onGetStarted}>
          🧮 Calculate My Tax
        </button>
      </div>

      {/* Footer */}
      <footer className="app-footer">
        Made for academic purposes &middot; Income Tax Slab Engine
      </footer>
    </div>
  );
}

export default LandingPage;
