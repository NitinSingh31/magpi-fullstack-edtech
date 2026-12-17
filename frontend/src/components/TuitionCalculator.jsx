import React, { useState } from 'react';
import { 
  Calculator, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Award, 
  ShieldCheck, 
  Percent
} from 'lucide-react';
import './TuitionCalculator.css';
import { useSitePricing, DEFAULT_PRICING_CONFIG } from '../context/PricingContext';

export default function TuitionCalculator({ onOpenDemo }) {
  const { pricing } = useSitePricing();

  const currencySymbol = pricing?.currencySymbol || '$';
  const curriculums = pricing?.curriculums?.length > 0
    ? pricing.curriculums
    : DEFAULT_PRICING_CONFIG.curriculums;
  const tiers = pricing?.tiers?.length > 0
    ? pricing.tiers
    : DEFAULT_PRICING_CONFIG.tiers;
  const commitments = pricing?.commitments?.length > 0
    ? pricing.commitments
    : DEFAULT_PRICING_CONFIG.commitments;

  const [selectedCurriculumIdx, setSelectedCurriculumIdx] = useState(0);
  const [selectedTierIdx, setSelectedTierIdx] = useState(0);
  const [commitmentIndex, setCommitmentIndex] = useState(() => {
    const popularIdx = commitments.findIndex(c => c.popular);
    return popularIdx >= 0 ? popularIdx : Math.min(1, commitments.length - 1);
  });

  const safeCurrIdx = selectedCurriculumIdx < curriculums.length ? selectedCurriculumIdx : 0;
  const safeTierIdx = selectedTierIdx < tiers.length ? selectedTierIdx : 0;
  const safeCommitIdx = commitmentIndex < commitments.length ? commitmentIndex : 0;

  const curriculumData = curriculums[safeCurrIdx];
  const tierData = tiers[safeTierIdx];
  const commitment = commitments[safeCommitIdx];

  const maxDiscount = Math.round(
    commitments.reduce((max, c) => Math.max(max, Number(c.discountPercent || 0)), 0)
  );

  // Price calculations
  const rawHourlyRate = Math.round(Number(curriculumData.baseRate) * Number(tierData.multiplier));
  const discountPct = Number(commitment.discountPercent || 0);
  const effectiveHourlyRate = Math.round(rawHourlyRate * (1 - discountPct / 100));
  const monthlyTotal = effectiveHourlyRate * Number(commitment.totalMonth);
  const standardMonthly = rawHourlyRate * Number(commitment.totalMonth);
  const monthlySavings = standardMonthly - monthlyTotal;

  const handleClaimPackage = () => {
    if (onOpenDemo) {
      onOpenDemo(`${curriculumData.name} - ${commitment.label} (${tierData.name})`);
    }
  };

  return (
    <section className="section tuition-calculator-section" id="pricing-calculator">
      <div className="container">
        {/* Header */}
        <div className="section-header text-center">
          <div className="badge-tag blue">
            <Calculator size={14} /> Transparent Global Tuition
          </div>
          <h2 className="section-title">
            Tuition Investment & <span className="highlight-text">Package Savings</span>
          </h2>
          <p className="section-subtitle">
            No lock-in contracts. Transparent 1-on-1 private tuition with verified board examiners. 
            Customize your hours{maxDiscount > 0 ? ` and save up to ${maxDiscount}% with our monthly mastery bundles` : ''}.
          </p>
        </div>

        {/* Calculator Main Box */}
        <div className="calculator-container">
          <div className="calculator-controls">
            {/* 1. Select Board */}
            <div className="calc-group">
              <label className="calc-label">
                <span className="step-num">1</span> Select Curriculum / Stream
              </label>
              <div className="curriculum-grid">
                {curriculums.map((item, idx) => (
                  <button
                    key={item.key || item.name || idx}
                    type="button"
                    className={`curr-btn ${safeCurrIdx === idx ? 'active' : ''}`}
                    onClick={() => setSelectedCurriculumIdx(idx)}
                  >
                    <strong>{item.name}</strong>
                    {item.tag && <small>{item.tag}</small>}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Educator Tier */}
            <div className="calc-group">
              <label className="calc-label">
                <span className="step-num">2</span> Educator Expertise Level
              </label>
              <div className="tier-selector">
                {tiers.map((item, idx) => (
                  <label 
                    key={item.key || item.name || idx} 
                    className={`tier-card ${safeTierIdx === idx ? 'active' : ''}`}
                  >
                    <input 
                      type="radio" 
                      name="tutorTier" 
                      value={item.key || idx} 
                      checked={safeTierIdx === idx}
                      onChange={() => setSelectedTierIdx(idx)}
                    />
                    <div className="tier-content">
                      <div className="tier-top">
                        <strong>{item.name}</strong>
                        {(item.key === 'examiner' || Number(item.multiplier) > 1) && (
                          <span className="examiner-pill">
                            <Award size={12} /> Certified Examiner
                          </span>
                        )}
                      </div>
                      {item.desc && <p>{item.desc}</p>}
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* 3. Hours Commitment */}
            <div className="calc-group">
              <div className="commitment-header">
                <label className="calc-label">
                  <span className="step-num">3</span> Weekly Learning Commitment
                </label>
                <span className="hours-callout">{commitment.hours} Hours / Week (~{commitment.totalMonth} hrs/mo)</span>
              </div>

              <div className="commitment-slider-wrap">
                <div className="commitment-buttons">
                  {commitments.map((opt, idx) => {
                    const pct = Math.round(Number(opt.discountPercent || 0));
                    return (
                      <button
                        key={opt.label || opt.hours || idx}
                        type="button"
                        className={`commit-btn ${safeCommitIdx === idx ? 'active' : ''}`}
                        onClick={() => setCommitmentIndex(idx)}
                      >
                        {opt.popular && <span className="pop-badge">⭐ Recommended</span>}
                        <strong>{opt.label}</strong>
                        {opt.tag && <small>{opt.tag}</small>}
                        {pct > 0 && (
                          <span className="discount-tag">Save {pct}%</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Result Card */}
          <div className="calculator-result-card">
            <div className="result-badge">
              <Sparkles size={14} /> Estimated Investment
            </div>

            <div className="price-display-group">
              <div className="hourly-rate-row">
                <span className="rate-num">{currencySymbol}{effectiveHourlyRate}</span>
                <span className="rate-unit">/ hour</span>
                {discountPct > 0 && (
                  <span className="strike-rate">{currencySymbol}{rawHourlyRate}</span>
                )}
              </div>
              <p className="rate-caption">
                Private 1-on-1 sessions • Billed monthly (~{commitment.totalMonth} hours)
              </p>
            </div>

            <div className="monthly-total-box">
              <div className="monthly-row">
                <span>Estimated Monthly Tuition:</span>
                <strong>{currencySymbol}{monthlyTotal}</strong>
              </div>
              {monthlySavings > 0 && (
                <div className="savings-badge">
                  <Percent size={14} />
                  <span>You Save <strong>{currencySymbol}{monthlySavings}/month</strong> ({Math.round(discountPct)}% bundle savings)</span>
                </div>
              )}
            </div>

            {/* Included in every plan */}
            <div className="included-features">
              <span className="included-title">What is Included in Every Session:</span>
              <ul className="feature-checklist">
                <li>
                  <CheckCircle2 size={15} className="check-icon" />
                  <span>Personalized 1-on-1 Live Class with whiteboard</span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="check-icon" />
                  <span>Full Session Video Recordings & Annotated PDF Notes</span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="check-icon" />
                  <span>Weekly Detailed Academic Diagnostics & Progress Tracker</span>
                </li>
                <li>
                  <CheckCircle2 size={15} className="check-icon" />
                  <span>24/7 WhatsApp Doubt-Clearing with Mentor</span>
                </li>
              </ul>
            </div>

            <button 
              type="button" 
              className="btn btn-primary btn-full btn-claim"
              onClick={handleClaimPackage}
            >
              <span>Book Free 45-Min Trial Class</span>
              <ArrowRight size={16} />
            </button>

            <div className="calc-guarantee">
              <ShieldCheck size={14} color="#10B981" />
              <span>100% Free Initial Trial • No Credit Card Required</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
