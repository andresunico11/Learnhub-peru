/**
 * calculators.js
 * Business math: margin, profit, revenue projections.
 */

const Calculators = (() => {

  function margin(salePrice, cost) {
    const sale = parseFloat(salePrice) || 0;
    const c    = parseFloat(cost) || 0;
    if (sale <= 0) return { profit: 0, marginPct: 0, isPositive: false };
    const profit    = sale - c;
    const marginPct = Math.round((profit / sale) * 100);
    return { profit: +profit.toFixed(2), marginPct, isPositive: profit > 0 };
  }

  function formatCurrency(amount) {
    const n = parseFloat(amount) || 0;
    return `S/ ${n.toFixed(2)}`;
  }

  function monthlyRevenue(pricePerUnit, unitsPerDay, daysPerMonth = 26) {
    return parseFloat(pricePerUnit) * parseFloat(unitsPerDay) * daysPerMonth;
  }

  /** Returns a simple viability judgment */
  function viabilityLabel(marginPct) {
    if (marginPct >= 40) return { label: 'Margen excelente', color: 'success' };
    if (marginPct >= 20) return { label: 'Margen aceptable', color: 'warning' };
    if (marginPct > 0)   return { label: 'Margen bajo',      color: 'error'   };
    return                      { label: 'Sin ganancia',     color: 'error'   };
  }

  return { margin, formatCurrency, monthlyRevenue, viabilityLabel };
})();
