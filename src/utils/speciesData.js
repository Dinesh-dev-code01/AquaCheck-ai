export const SPECIES_PROFILES = {
  carps: {
    id: 'carps',
    name: 'Indian Major Carps (Catla, Rohu, Mrigal)',
    ranges: {
      temperature: { min: 25, max: 32, critLow: 18, critHigh: 36, unit: '°C', label: 'Temperature', category: 'Physical' },
      ph: { min: 7.0, max: 8.5, critLow: 6.0, critHigh: 9.5, unit: 'pH', label: 'pH', category: 'Physical' },
      do: { min: 5.0, max: 9.0, critLow: 3.0, critHigh: 14.0, unit: 'mg/L', label: 'Dissolved Oxygen (DO)', category: 'Physical' },
      ec: { min: 150, max: 800, critLow: 50, critHigh: 1500, unit: 'µS/cm', label: 'Electrical Conductivity', category: 'Physical' },
      tds: { min: 100, max: 500, critLow: 40, critHigh: 1000, unit: 'mg/L', label: 'Total Dissolved Solids (TDS)', category: 'Physical' },
      hardness: { min: 75, max: 200, critLow: 30, critHigh: 400, unit: 'mg/L', label: 'Total Hardness', category: 'Physical' },
      alkalinity: { min: 80, max: 200, critLow: 40, critHigh: 350, unit: 'mg/L', label: 'Total Alkalinity', category: 'Physical' },
      turbidity: { min: 15, max: 40, critLow: 5, critHigh: 80, unit: 'NTU', label: 'Turbidity', category: 'Physical' },
      salinity: { min: 0, max: 2, critLow: 0, critHigh: 5, unit: 'ppt', label: 'Salinity', category: 'Physical' },
      ammonia: { min: 0, max: 0.05, critLow: 0, critHigh: 0.25, unit: 'mg/L', label: 'Ammonia / TAN', category: 'Nitrogen' },
      nitrite: { min: 0, max: 0.05, critLow: 0, critHigh: 0.25, unit: 'mg/L', label: 'Nitrite (NO2)', category: 'Nitrogen' },
      nitrate: { min: 0, max: 20, critLow: 0, critHigh: 60, unit: 'mg/L', label: 'Nitrate (NO3)', category: 'Nitrogen' },
      phosphate: { min: 0.05, max: 0.4, critLow: 0, critHigh: 1.5, unit: 'mg/L', label: 'Phosphate (PO4)', category: 'Nitrogen' },
      chloride: { min: 10, max: 150, critLow: 0, critHigh: 400, unit: 'mg/L', label: 'Chloride', category: 'Nitrogen' },
      bod: { min: 1, max: 6, critLow: 0, critHigh: 15, unit: 'mg/L', label: 'BOD', category: 'Organic' },
      cod: { min: 10, max: 30, critLow: 0, critHigh: 60, unit: 'mg/L', label: 'COD', category: 'Organic' }
    }
  },
  shrimp: {
    id: 'shrimp',
    name: 'Shrimp Aquaculture (P. vannamei / Tiger Shrimp)',
    ranges: {
      temperature: { min: 27, max: 32, critLow: 22, critHigh: 35, unit: '°C', label: 'Temperature', category: 'Physical' },
      ph: { min: 7.5, max: 8.5, critLow: 6.8, critHigh: 9.2, unit: 'pH', label: 'pH', category: 'Physical' },
      do: { min: 5.0, max: 8.5, critLow: 3.5, critHigh: 13.0, unit: 'mg/L', label: 'Dissolved Oxygen (DO)', category: 'Physical' },
      ec: { min: 15000, max: 45000, critLow: 5000, critHigh: 60000, unit: 'µS/cm', label: 'Electrical Conductivity', category: 'Physical' },
      tds: { min: 10000, max: 30000, critLow: 3000, critHigh: 40000, unit: 'mg/L', label: 'Total Dissolved Solids (TDS)', category: 'Physical' },
      hardness: { min: 1000, max: 4500, critLow: 500, critHigh: 7000, unit: 'mg/L', label: 'Total Hardness', category: 'Physical' },
      alkalinity: { min: 100, max: 180, critLow: 70, critHigh: 300, unit: 'mg/L', label: 'Total Alkalinity', category: 'Physical' },
      turbidity: { min: 20, max: 45, critLow: 10, critHigh: 75, unit: 'NTU', label: 'Turbidity', category: 'Physical' },
      salinity: { min: 10, max: 25, critLow: 5, critHigh: 35, unit: 'ppt', label: 'Salinity', category: 'Physical' },
      ammonia: { min: 0, max: 0.08, critLow: 0, critHigh: 0.3, unit: 'mg/L', label: 'Ammonia / TAN', category: 'Nitrogen' },
      nitrite: { min: 0, max: 0.1, critLow: 0, critHigh: 0.4, unit: 'mg/L', label: 'Nitrite (NO2)', category: 'Nitrogen' },
      nitrate: { min: 0, max: 25, critLow: 0, critHigh: 75, unit: 'mg/L', label: 'Nitrate (NO3)', category: 'Nitrogen' },
      phosphate: { min: 0.05, max: 0.5, critLow: 0, critHigh: 1.5, unit: 'mg/L', label: 'Phosphate (PO4)', category: 'Nitrogen' },
      chloride: { min: 5000, max: 15000, critLow: 2000, critHigh: 22000, unit: 'mg/L', label: 'Chloride', category: 'Nitrogen' },
      bod: { min: 1, max: 5, critLow: 0, critHigh: 12, unit: 'mg/L', label: 'BOD', category: 'Organic' },
      cod: { min: 10, max: 35, critLow: 0, critHigh: 70, unit: 'mg/L', label: 'COD', category: 'Organic' }
    }
  },
  tilapia: {
    id: 'tilapia',
    name: 'Tilapia (GIFT / Nile Tilapia)',
    ranges: {
      temperature: { min: 26, max: 32, critLow: 18, critHigh: 36, unit: '°C', label: 'Temperature', category: 'Physical' },
      ph: { min: 6.8, max: 8.5, critLow: 5.8, critHigh: 9.5, unit: 'pH', label: 'pH', category: 'Physical' },
      do: { min: 4.5, max: 8.5, critLow: 2.5, critHigh: 13.0, unit: 'mg/L', label: 'Dissolved Oxygen (DO)', category: 'Physical' },
      ec: { min: 150, max: 1200, critLow: 50, critHigh: 2500, unit: 'µS/cm', label: 'Electrical Conductivity', category: 'Physical' },
      tds: { min: 100, max: 800, critLow: 40, critHigh: 1500, unit: 'mg/L', label: 'Total Dissolved Solids (TDS)', category: 'Physical' },
      hardness: { min: 60, max: 250, critLow: 25, critHigh: 450, unit: 'mg/L', label: 'Total Hardness', category: 'Physical' },
      alkalinity: { min: 75, max: 200, critLow: 40, critHigh: 350, unit: 'mg/L', label: 'Total Alkalinity', category: 'Physical' },
      turbidity: { min: 15, max: 45, critLow: 5, critHigh: 85, unit: 'NTU', label: 'Turbidity', category: 'Physical' },
      salinity: { min: 0, max: 10, critLow: 0, critHigh: 18, unit: 'ppt', label: 'Salinity', category: 'Physical' },
      ammonia: { min: 0, max: 0.08, critLow: 0, critHigh: 0.35, unit: 'mg/L', label: 'Ammonia / TAN', category: 'Nitrogen' },
      nitrite: { min: 0, max: 0.08, critLow: 0, critHigh: 0.3, unit: 'mg/L', label: 'Nitrite (NO2)', category: 'Nitrogen' },
      nitrate: { min: 0, max: 25, critLow: 0, critHigh: 80, unit: 'mg/L', label: 'Nitrate (NO3)', category: 'Nitrogen' },
      phosphate: { min: 0.05, max: 0.5, critLow: 0, critHigh: 1.8, unit: 'mg/L', label: 'Phosphate (PO4)', category: 'Nitrogen' },
      chloride: { min: 10, max: 300, critLow: 0, critHigh: 800, unit: 'mg/L', label: 'Chloride', category: 'Nitrogen' },
      bod: { min: 1, max: 8, critLow: 0, critHigh: 18, unit: 'mg/L', label: 'BOD', category: 'Organic' },
      cod: { min: 10, max: 35, critLow: 0, critHigh: 70, unit: 'mg/L', label: 'COD', category: 'Organic' }
    }
  },
  catfish: {
    id: 'catfish',
    name: 'Catfish (Clarias / Pangasius)',
    ranges: {
      temperature: { min: 25, max: 32, critLow: 18, critHigh: 36, unit: '°C', label: 'Temperature', category: 'Physical' },
      ph: { min: 6.5, max: 8.5, critLow: 5.5, critHigh: 9.5, unit: 'pH', label: 'pH', category: 'Physical' },
      do: { min: 4.0, max: 8.5, critLow: 2.0, critHigh: 13.0, unit: 'mg/L', label: 'Dissolved Oxygen (DO)', category: 'Physical' },
      ec: { min: 150, max: 1000, critLow: 50, critHigh: 2000, unit: 'µS/cm', label: 'Electrical Conductivity', category: 'Physical' },
      tds: { min: 100, max: 700, critLow: 40, critHigh: 1400, unit: 'mg/L', label: 'Total Dissolved Solids (TDS)', category: 'Physical' },
      hardness: { min: 60, max: 220, critLow: 25, critHigh: 420, unit: 'mg/L', label: 'Total Hardness', category: 'Physical' },
      alkalinity: { min: 70, max: 200, critLow: 35, critHigh: 340, unit: 'mg/L', label: 'Total Alkalinity', category: 'Physical' },
      turbidity: { min: 20, max: 50, critLow: 5, critHigh: 90, unit: 'NTU', label: 'Turbidity', category: 'Physical' },
      salinity: { min: 0, max: 4, critLow: 0, critHigh: 8, unit: 'ppt', label: 'Salinity', category: 'Physical' },
      ammonia: { min: 0, max: 0.1, critLow: 0, critHigh: 0.4, unit: 'mg/L', label: 'Ammonia / TAN', category: 'Nitrogen' },
      nitrite: { min: 0, max: 0.1, critLow: 0, critHigh: 0.35, unit: 'mg/L', label: 'Nitrite (NO2)', category: 'Nitrogen' },
      nitrate: { min: 0, max: 30, critLow: 0, critHigh: 90, unit: 'mg/L', label: 'Nitrate (NO3)', category: 'Nitrogen' },
      phosphate: { min: 0.05, max: 0.6, critLow: 0, critHigh: 2.0, unit: 'mg/L', label: 'Phosphate (PO4)', category: 'Nitrogen' },
      chloride: { min: 10, max: 250, critLow: 0, critHigh: 600, unit: 'mg/L', label: 'Chloride', category: 'Nitrogen' },
      bod: { min: 1, max: 8, critLow: 0, critHigh: 20, unit: 'mg/L', label: 'BOD', category: 'Organic' },
      cod: { min: 10, max: 40, critLow: 0, critHigh: 80, unit: 'mg/L', label: 'COD', category: 'Organic' }
    }
  },
  general: {
    id: 'general',
    name: 'General Freshwater Aquaculture',
    ranges: {
      temperature: { min: 24, max: 31, critLow: 17, critHigh: 35, unit: '°C', label: 'Temperature', category: 'Physical' },
      ph: { min: 6.8, max: 8.5, critLow: 5.8, critHigh: 9.3, unit: 'pH', label: 'pH', category: 'Physical' },
      do: { min: 5.0, max: 9.0, critLow: 3.0, critHigh: 14.0, unit: 'mg/L', label: 'Dissolved Oxygen (DO)', category: 'Physical' },
      ec: { min: 150, max: 900, critLow: 50, critHigh: 1800, unit: 'µS/cm', label: 'Electrical Conductivity', category: 'Physical' },
      tds: { min: 100, max: 600, critLow: 40, critHigh: 1200, unit: 'mg/L', label: 'Total Dissolved Solids (TDS)', category: 'Physical' },
      hardness: { min: 70, max: 200, critLow: 30, critHigh: 400, unit: 'mg/L', label: 'Total Hardness', category: 'Physical' },
      alkalinity: { min: 80, max: 200, critLow: 40, critHigh: 350, unit: 'mg/L', label: 'Total Alkalinity', category: 'Physical' },
      turbidity: { min: 15, max: 40, critLow: 5, critHigh: 80, unit: 'NTU', label: 'Turbidity', category: 'Physical' },
      salinity: { min: 0, max: 3, critLow: 0, critHigh: 6, unit: 'ppt', label: 'Salinity', category: 'Physical' },
      ammonia: { min: 0, max: 0.05, critLow: 0, critHigh: 0.25, unit: 'mg/L', label: 'Ammonia / TAN', category: 'Nitrogen' },
      nitrite: { min: 0, max: 0.05, critLow: 0, critHigh: 0.25, unit: 'mg/L', label: 'Nitrite (NO2)', category: 'Nitrogen' },
      nitrate: { min: 0, max: 20, critLow: 0, critHigh: 60, unit: 'mg/L', label: 'Nitrate (NO3)', category: 'Nitrogen' },
phosphate: { min: 0.05, max: 0.4, critLow: 0, critHigh: 1.5, unit: 'mg/L', label: 'Phosphate (PO4)', category: 'Nitrogen' },
chloride: { min: 10, max: 150, critLow: 0, critHigh: 400, unit: 'mg/L', label: 'Chloride', category: 'Nitrogen' },
bod: { min: 1, max: 6, critLow: 0, critHigh: 15, unit: 'mg/L', label: 'BOD', category: 'Organic' },
cod: { min: 10, max: 30, critLow: 0, critHigh: 60, unit: 'mg/L', label: 'COD', category: 'Organic' }
}
}
};