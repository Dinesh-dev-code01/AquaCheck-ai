import { SPECIES_PROFILES } from './speciesData';

const DIAGNOSTIC_KNOWLEDGE = {
  do: {
    low: {
      issue: 'Hypoxia and Oxygen Deficiency',
      causes: ['Excessive organic matter and uneaten feed decay', 'High stocking density', 'Algal bloom die-off or cloudy weather'],
      effects: ['Surface gasping and rapid gill movement', 'Reduced feeding and growth rate', 'Acute mortality if DO drops below 2.5 mg/L'],
      actions: ['Turn on paddle-wheel or diffused aerators immediately', 'Stop feeding until DO recovers above 4.5 mg/L', 'Exchange 15-20% surface water with oxygenated freshwater']
    },
    high: {
      issue: 'Oxygen Supersaturation',
      causes: ['Dense phytoplankton bloom during peak afternoon sunlight'],
      effects: ['Gas bubble trauma risk in larvae and juvenile stock'],
      actions: ['Operate aerators to degas excess oxygen', 'Control heavy algal bloom with partial water exchange']
    }
  },
  ammonia: {
    high: {
      issue: 'Ammonia Toxicity Risk (TAN / NH3)',
      causes: ['Overfeeding with high-protein feed', 'Accumulated faecal sludge at pond bottom', 'Insufficient nitrifying biofilter bacteria'],
      effects: ['Gill epithelial damage and bleeding', 'Impaired osmoregulation and neurological stress', 'High mortality when combined with high pH and temperature'],
      actions: ['Reduce or pause feeding for 24-48 hours', 'Apply agricultural zeolite or beneficial nitrifying probiotics', 'Perform partial bottom-water exchange and maintain strong aeration']
    }
  },
  nitrite: {
    high: {
      issue: 'Nitrite Toxicity (Brown Blood Disease)',
      causes: ['Incomplete nitrification cycle in pond sediment', 'Sudden organic load spike'],
      effects: ['Blocks blood oxygen transport', 'Tissue hypoxia even when water DO looks normal'],
      actions: ['Apply common salt (NaCl) at 10-15 mg/L chloride per 1 mg/L nitrite', 'Increase continuous aeration and add nitrifying probiotics']
    }
  },
  ph: {
    low: {
      issue: 'Acidic Water Stress',
      causes: ['Acid sulphate pond soil', 'High CO2 accumulation from respiration', 'Low carbonate alkalinity'],
      effects: ['Excess gill mucus secretion and acidosis', 'Poor shell hardening in shrimp'],
      actions: ['Apply agricultural limestone (CaCO3) or dolomite in split doses', 'Raise total alkalinity above 80 mg/L']
    },
    high: {
      issue: 'Alkalinity Stress and Elevated NH3 Fraction',
      causes: ['Intense afternoon phytoplankton photosynthesis consuming CO2', 'Excessive liming'],
      effects: ['Converts safe ammonium into lethal unionized ammonia (NH3)', 'Gill and fin erosion'],
      actions: ['Apply organic carbon source (molasses/jaggery fermentation)', 'Exchange water during early morning hours']
    }
  },
  temperature: {
    low: {
      issue: 'Cold Stress and Metabolic Suppression',
      causes: ['Seasonal winter drop or cold rain inflow'],
      effects: ['Slowed digestion, lethargy, and fungal susceptibility'],
      actions: ['Reduce feed ration by 30-50%', 'Maintain deeper water column (1.5-2 m) to buffer cooling']
    },
    high: {
      issue: 'Thermal Stress and Low Oxygen Solubility',
      causes: ['Shallow pond depth during peak summer heat'],
      effects: ['Elevated oxygen demand while water holds less DO', 'Amplifies ammonia toxicity'],
      actions: ['Increase pond water depth', 'Run aerators continuously to prevent stratification']
    }
  },
  salinity: {
    low: {
      issue: 'Low Salinity / Osmotic Imbalance',
      causes: ['Heavy monsoon rainfall dilution'],
      effects: ['Osmoregulatory stress and moulting difficulty in shrimp'],
      actions: ['Drain top freshwater layer carefully', 'Supplement essential minerals (Ca, Mg, K)']
    },
    high: {
      issue: 'Hyper-Salinity Osmotic Stress',
      causes: ['High evaporation without freshwater replenishment'],
      effects: ['Retarded growth and higher osmoregulation energy cost'],
      actions: ['Top up pond gradually with clean freshwater (avoid >2 ppt drop/day)']
    }
  },
  turbidity: {
    high: {
      issue: 'Excessive Suspended Solids / Muddy Water',
      causes: ['Pond dike erosion, bottom-feeding fish disturbance, or heavy runoff'],
      effects: ['Clogs gill filaments and blocks sunlight for plankton'],
      actions: ['Check bund erosion and settle suspended clay using alum/gypsum']
    },
    low: {
      issue: 'Clear Water / Poor Plankton Bloom',
      causes: ['Nutrient deficiency or over-algicide use'],
      effects: ['Predator visibility stress and benthic algae growth'],
      actions: ['Fertilize pond moderately with fermented organic juice']
    }
  },
  alkalinity: {
    low: {
      issue: 'Poor pH Buffering Capacity',
      causes: ['Soft water source and low carbonate minerals'],
      effects: ['Dangerous diurnal pH swings between morning and afternoon'],
      actions: ['Apply agricultural lime or sodium bicarbonate gradually']
    },
    high: {
      issue: 'Elevated Carbonate Alkalinity',
      causes: ['Hard groundwater or excess liming'],
      effects: ['May lock up trace minerals and keep pH elevated'],
      actions: ['Dilute with low-alkalinity surface water']
    }
  },
  hardness: {
    low: {
      issue: 'Mineral and Calcium/Magnesium Deficiency',
      causes: ['Soft rainwater or low-mineral borewell water'],
      effects: ['Soft-shell syndrome in shrimp and weak bone growth in fish'],
      actions: ['Supplement aquaculture mineral mixture (Ca/Mg) and dolomite']
    },
    high: {
      issue: 'Excessive Water Hardness',
      causes: ['High mineral groundwater'],
      effects: ['Scale formation and osmoregulatory strain in soft-water fish'],
      actions: ['Blend with softer surface water if pH exceeds 8.5']
    }
  },
  bod: {
    high: {
      issue: 'High Organic Pollution and Oxygen Demand',
      causes: ['Accumulated feed waste, dead algae, and organic sludge'],
      effects: ['Rapid nighttime dissolved oxygen crash'],
      actions: ['Siphon central sludge, apply sludge-digesting probiotics, and increase aeration']
    }
  },
  cod: {
    high: {
      issue: 'Chemical and Organic Contaminant Load',
      causes: ['Agricultural/industrial runoff or heavy organic decay'],
      effects: ['Chronic gill irritation and oxygen depletion'],
      actions: ['Stop external polluted water intake and perform controlled water exchange']
    }
  },
  tds: {
    high: {
      issue: 'Elevated Dissolved Solids',
      causes: ['Evaporation concentration or saline groundwater intrusion'],
      effects: ['Osmotic stress in freshwater species'],
      actions: ['Dilute with clean low-TDS freshwater']
    },
    low: {
      issue: 'Very Low Mineral Content',
      causes: ['Pure rainwater dilution'],
      effects: ['Poor ionic balance for gill function'],
      actions: ['Add balanced aquaculture minerals']
    }
  },
  ec: {
    high: {
      issue: 'Elevated Ionic Conductivity',
      causes: ['High dissolved salts and minerals'],
      effects: ['Osmoregulatory stress outside species tolerance'],
      actions: ['Monitor salinity/TDS alongside EC and exchange water if needed']
    },
    low: {
      issue: 'Low Ionic Conductivity',
      causes: ['Mineral-poor freshwater inflow'],
      effects: ['Reduced buffering and mineral availability'],
      actions: ['Supplement pond minerals']
    }
  },
  nitrate: {
    high: {
      issue: 'Nutrient Enrichment / Eutrophication Risk',
      causes: ['End-product accumulation from heavy feeding and nitrification'],
      effects: ['Triggers excessive algal blooms and unstable DO cycles'],
      actions: ['Perform partial water exchange and encourage aquatic plant/biofloc uptake']
    }
  },
  phosphate: {
    high: {
      issue: 'Eutrophication and Cyanobacteria Bloom Risk',
      causes: ['Excess fertilizer or phosphorus-rich feed waste'],
      effects: ['Blue-green algae blooms causing off-flavor and toxin risk'],
      actions: ['Reduce phosphate inputs, flush surface scum, and maintain aeration']
    },
    low: {
      issue: 'Low Primary Productivity',
      causes: ['Nutrient-depleted pond water'],
      effects: ['Weak natural plankton food web'],
      actions: ['Apply balanced pond fertilization']
    }
  },
  chloride: {
    high: {
      issue: 'Elevated Chloride Concentration',
      causes: ['Saline intrusion or excess salt application'],
      effects: ['Freshwater species osmotic stress above 400 mg/L'],
      actions: ['Dilute with freshwater; moderate chloride (50-150 mg/L) protects against nitrite']
    }
  }
};
export const SEVERITY_ORDER = {
  Normal: 0,
  Mild: 1,
  Moderate: 2,
  Severe: 3,
  Critical: 4
};

export function analyzeWaterSample(values, speciesId = 'carps') {
  const profile = SPECIES_PROFILES[speciesId] || SPECIES_PROFILES.carps;
  const parameterResults = [];
  let maxSeverityRank = 0;
  let criticalCount = 0;
  let severeCount = 0;
  let moderateCount = 0;
  let mildCount = 0;

  Object.entries(profile.ranges).forEach(([key, spec]) => {
    const raw = values[key];
    if (raw === '' || raw === null || raw === undefined || Number.isNaN(Number(raw))) {
      return;
    }

    const val = Number(raw);
    let status = 'Normal';
    let direction = 'optimal';
    let deviationPct = 0;

    if (val < spec.min) {
      direction = 'low';
      const span = Math.max(spec.min - spec.critLow, 0.01);
      const diff = spec.min - val;
      deviationPct = Number(((diff / Math.max(spec.min, 0.1)) * 100).toFixed(1));

      if (val <= spec.critLow) status = 'Critical';
      else if (diff >= span * 0.65) status = 'Severe';
      else if (diff >= span * 0.3) status = 'Moderate';
      else status = 'Mild';
    } else if (val > spec.max) {
      direction = 'high';
      const span = Math.max(spec.critHigh - spec.max, 0.01);
      const diff = val - spec.max;
      deviationPct = Number(((diff / Math.max(spec.max, 0.05)) * 100).toFixed(1));

      if (val >= spec.critHigh) status = 'Critical';
      else if (diff >= span * 0.65) status = 'Severe';
      else if (diff >= span * 0.3) status = 'Moderate';
      else status = 'Mild';
    }

    if (key === 'do' && val < spec.critLow) status = 'Critical';
    if (key === 'ammonia' && val >= spec.critHigh) status = 'Critical';

    if (SEVERITY_ORDER[status] > maxSeverityRank) {
      maxSeverityRank = SEVERITY_ORDER[status];
    }

    if (status === 'Critical') criticalCount++;
    else if (status === 'Severe') severeCount++;
    else if (status === 'Moderate') moderateCount++;
    else if (status === 'Mild') mildCount++;

    const kb = DIAGNOSTIC_KNOWLEDGE[key]?.[direction];

    parameterResults.push({
      key,
      label: spec.label,
      category: spec.category,
      unit: spec.unit,
      value: val,
      min: spec.min,
      max: spec.max,
      direction,
      deviationPct,
      status,
      issue: status === 'Normal' ? 'Within Optimal Reference Range' : kb?.issue || `${spec.label} Out of Range (${direction.toUpperCase()})`,
      causes: status === 'Normal' ? [] : kb?.causes || ['Environmental or feeding imbalance'],
      effects: status === 'Normal' ? [] : kb?.effects || ['Physiological stress on cultured stock'],
      actions: status === 'Normal' ? ['Continue routine monitoring'] : kb?.actions || ['Adjust water exchange and aeration']
    });
  });

  const combinedAlerts = [];
  const doVal = Number(values.do);
  const phVal = Number(values.ph);
  const tempVal = Number(values.temperature);
  const ammVal = Number(values.ammonia);
  const bodVal = Number(values.bod);

  if (!Number.isNaN(ammVal) && ammVal > profile.ranges.ammonia.max && ((!Number.isNaN(phVal) && phVal >= 8.3) || (!Number.isNaN(tempVal) && tempVal >= 30))) {
    combinedAlerts.push({
      title: 'Compound Risk: Unionized Ammonia (NH3) Toxicity Spike',
      severity: 'Critical',
      explanation: `Elevated Ammonia (${ammVal} mg/L) combined with high pH (${phVal || 'N/A'}) and/or warm water (${tempVal || 'N/A'}°C) shifts ammonium into toxic unionized NH3, increasing acute gill damage risk.`,
      action: 'Immediately pause feeding, increase aeration, apply zeolite/probiotics, and perform partial water exchange.'
    });
    maxSeverityRank = Math.max(maxSeverityRank, SEVERITY_ORDER.Critical);
  }

  if (!Number.isNaN(doVal) && doVal < profile.ranges.do.min && !Number.isNaN(ammVal) && ammVal > profile.ranges.ammonia.max) {
    combinedAlerts.push({
      title: 'Compound Stress: Hypoxia + Ammonia Load',
      severity: 'Critical',
      explanation: `Low Dissolved Oxygen (${doVal} mg/L) paired with elevated Ammonia (${ammVal} mg/L) impairs blood oxygen transport while increasing metabolic oxygen demand.`,
      action: 'Priority emergency aeration + immediate feed suspension.'
    });
    maxSeverityRank = Math.max(maxSeverityRank, SEVERITY_ORDER.Critical);
  }

  if (!Number.isNaN(doVal) && doVal < profile.ranges.do.min && !Number.isNaN(bodVal) && bodVal > profile.ranges.bod.max) {
    combinedAlerts.push({
      title: 'Nighttime Oxygen Crash Warning (Low DO + High BOD)',
      severity: 'Severe',
      explanation: `High organic load (BOD ${bodVal} mg/L) will consume remaining dissolved oxygen (${doVal} mg/L) rapidly overnight.`,
      action: 'Run aerators continuously overnight and siphon bottom sludge.'
    });
    maxSeverityRank = Math.max(maxSeverityRank, SEVERITY_ORDER.Severe);
  }

  const overallRisk = Object.keys(SEVERITY_ORDER).find((k) => SEVERITY_ORDER[k] === maxSeverityRank) || 'Normal';

  const abnormalItems = parameterResults.filter((p) => p.status !== 'Normal');
  let aiSummary = '';
  if (parameterResults.length === 0) {
    aiSummary = 'No numeric water parameters were entered for analysis.';
  } else if (abnormalItems.length === 0) {
    aiSummary = `All ${parameterResults.length} measured parameters fall within optimal ${profile.name} reference ranges. Water quality is stable—maintain current feeding and routine aeration schedule.`;
  } else {
    const topIssues = abnormalItems
      .sort((a, b) => SEVERITY_ORDER[b.status] - SEVERITY_ORDER[a.status])
      .slice(0, 3)
      .map((p) => `${p.label} (${p.value} ${p.unit}, ${p.status})`)
      .join(', ');
    aiSummary = `Overall Risk is classified as ${overallRisk.toUpperCase()} for ${profile.name}. Primary deviations detected in ${topIssues}. ${combinedAlerts.length > 0 ? `Multi-parameter alert: ${combinedAlerts[0].title}. ` : ''}Stabilize critical parameters before resuming normal feeding.`;
  }

  return {
    speciesId: profile.id,
    speciesName: profile.name,
    overallRisk,
    counts: {
      totalMeasured: parameterResults.length,
      critical: criticalCount,
      severe: severeCount,
      moderate: moderateCount,
      mild: mildCount,
      normal: parameterResults.filter((p) => p.status === 'Normal').length
    },
    parameterResults,
    combinedAlerts,
    aiSummary
  };
}
