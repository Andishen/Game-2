// src/utils/calculateStabilityScore.js

export const calculateStabilityScore = (
  assetValues,
  cashValue,
  totalPortfolioValue,
  currentPhase // 0, 1, or 2
) => {
  // Define risk categories for assets
  const riskAssets = ['Stock 1', 'Stock 2', 'Crypto'];

  // --- 1. Concentration Score (using Herfindahl-Hirschman Index) ---
  const totalAssetValue = Object.values(assetValues).reduce((sum, value) => sum + (value || 0), 0);
  let hhi = 0;

  if (totalAssetValue > 0) {
    Object.keys(assetValues).forEach(assetName => {
        const proportion = (assetValues[assetName] || 0) / totalAssetValue;
        hhi += proportion * proportion;
    });
  } else {
    // If no assets are invested (all cash), we can consider it not concentrated in any asset.
    // A single asset would give HHI of 1. Perfectly diversified is 0.2.
    // Let's set it to 0.2, representing no concentration risk.
    hhi = 0.2;
  }
  
  // HHI ranges from 0.2 (perfectly diversified across 5 assets) to 1.0 (fully concentrated).
  // We map this range to a score from 100 (good) to 0 (bad).
  const minHHI = 0.2; // 1/5 assets
  const maxHHI = 1.0;
  const concentrationScore = Math.max(0, 100 * (maxHHI - hhi) / (maxHHI - minHHI));



  // --- 2. Risk Asset Exposure Score ---
  let riskExposureValue = 0;
  riskAssets.forEach(assetName => {
    riskExposureValue += assetValues[assetName] || 0;
  });
  const riskExposurePercentage = totalPortfolioValue > 0 ? (riskExposureValue / totalPortfolioValue) * 100 : 0;

  // Inverse scaling: lower exposure means higher score
  // Penalize heavily for very high exposure, especially in later phases
  let riskExposureScore;
  if (riskExposurePercentage <= 20) { // Very low risk
    riskExposureScore = 100;
  } else if (riskExposurePercentage <= 40) { // Low risk
    riskExposureScore = 80;
  } else if (riskExposurePercentage <= 60) { // Medium risk
    riskExposureScore = 60;
  } else if (riskExposurePercentage <= 80) { // High risk
    riskExposureScore = 30;
  } else { // Very high risk
    riskExposureScore = 0;
  }


  // --- 3. Cash Reserves Score ---
  const cashPercentage = totalPortfolioValue > 0 ? (cashValue / totalPortfolioValue) * 100 : 0;

  let cashScore;
  if (cashPercentage >= 30) { // High cash
    cashScore = 100;
  } else if (cashPercentage >= 15) { // Medium cash
    cashScore = 70;
  } else if (cashPercentage >= 5) { // Low cash
    cashScore = 40;
  } else { // Very low/no cash
    cashScore = 0;
  }


  // --- Combine scores with phase-based weighting ---
  let finalStabilityScore = 0;
  let weightDiversification = 0.3;
  let weightRiskExposure = 0.5;
  let weightCash = 0.2;

  // Adjust weights based on game phase
  if (currentPhase === 1) { // Minor drops phase - emphasize cash and lower risk exposure
    weightDiversification = 0.3;
    weightRiskExposure = 0.55; // Slightly more emphasis on avoiding risk
    weightCash = 0.15;
  } else if (currentPhase === 2) { // Major crashes phase - heavily penalize risk, prioritize cash and diversification
    weightDiversification = 0.35;
    weightRiskExposure = 0.55;
    weightCash = 0.1;
  }

  // Calculate final score
  finalStabilityScore =
    (concentrationScore * weightDiversification) +
    (riskExposureScore * weightRiskExposure) +
    (cashScore * weightCash);

  // Ensure score is between 0 and 100
  return Math.max(0, Math.min(100, Math.round(finalStabilityScore)));
};

/**
 * Finds the offending sector (asset) if the diversification score drops below a threshold.
 * The offending sector is the asset with the highest concentration in the portfolio.
 * 
 * @param {Object} assetValues - Object mapping asset names to their values
 * @param {number} threshold - The minimum diversification score threshold (0-100)
 * @returns {string|null} - The name of the offending asset, or null if score is above threshold
 */
export const findOffendingSector = (assetValues, threshold = 40) => {
  // Calculate total asset value
  const totalAssetValue = Object.values(assetValues).reduce((sum, value) => sum + (value || 0), 0);
  
  // If no assets, return null (no offending sector)
  if (totalAssetValue === 0) {
    return null;
  }

  // Calculate HHI (Herfindahl-Hirschman Index)
  let hhi = 0;
  Object.keys(assetValues).forEach(assetName => {
    const proportion = (assetValues[assetName] || 0) / totalAssetValue;
    hhi += proportion * proportion;
  });

  // Calculate concentration score (same logic as in calculateStabilityScore)
  const minHHI = 0.2; // 1/5 assets
  const maxHHI = 1.0;
  const concentrationScore = Math.max(0, 100 * (maxHHI - hhi) / (maxHHI - minHHI));

  // If diversification score is above threshold, no offending sector
  if (concentrationScore >= threshold) {
    return null;
  }

  // Find the asset with the highest proportion (the most concentrated/offending one)
  let maxProportion = 0;
  let offendingSector = null;

  Object.keys(assetValues).forEach(assetName => {
    const proportion = (assetValues[assetName] || 0) / totalAssetValue;
    if (proportion > maxProportion) {
      maxProportion = proportion;
      offendingSector = assetName;
    }
  });

  return offendingSector;
};