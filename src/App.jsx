import React, { useState, useEffect, useMemo } from 'react';
import {
  Droplets,
  LayoutDashboard,
  FlaskConical,
  History,
  TrendingUp,
  Upload,
  Download,
  Printer,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  Trash2,
  FileJson,
  Search
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from 'recharts';
import { SPECIES_PROFILES } from './utils/speciesData';
import { analyzeWaterSample } from './utils/waterEngine';

const INITIAL_DEMO_SAMPLES = [
  {
    id: 'AQ-2026-101',
    pondName: 'Pond A1 - East',
    farmerName: 'Ramesh Farm',
    speciesId: 'carps',
    timestamp: '2026-12-15T08:30:00',
    values: {
      temperature: 28.5,
      ph: 7.8,
      do: 6.2,
      ec: 420,
      tds: 280,
      hardness: 130,
      alkalinity: 140,
      turbidity: 25,
      salinity: 0.4,
      ammonia: 0.02,
      nitrite: 0.01,
      nitrate: 8,
      phosphate: 0.18,
      chloride: 45,
      bod: 3.2,
      cod: 18
    }
  },
  {
    id: 'AQ-2026-102',
    pondName: 'Pond B2 - Nursery',
    farmerName: 'Kaveri Hatchery',
    speciesId: 'shrimp',
    timestamp: '2026-12-18T14:15:00',
    values: {
      temperature: 31.4,
      ph: 8.6,
      do: 3.4,
      ec: 28000,
      tds: 18500,
      hardness: 2600,
      alkalinity: 145,
      turbidity: 35,
      salinity: 18,
      ammonia: 0.24,
      nitrite: 0.14,
      nitrate: 16,
      phosphate: 0.35,
      chloride: 9800,
      bod: 6.8,
      cod: 40
    }
  }
];

const EMPTY_VALUES = {
  temperature: '',
  ph: '',
  do: '',
  ec: '',
  tds: '',
  hardness: '',
  alkalinity: '',
  turbidity: '',
  salinity: '',
  ammonia: '',
  nitrite: '',
  nitrate: '',
  phosphate: '',
  chloride: '',
  bod: '',
  cod: ''
};

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [samples, setSamples] = useState(() => {
    const saved = localStorage.getItem('aquacheck_samples_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_DEMO_SAMPLES;
      }
    }
    return INITIAL_DEMO_SAMPLES;
  });

  const [sampleId, setSampleId] = useState(`AQ-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`);
  const [pondName, setPondName] = useState('');
  const [farmerName, setFarmerName] = useState('');
  const [speciesId, setSpeciesId] = useState('carps');
  const [values, setValues] = useState(EMPTY_VALUES);
  const [notes, setNotes] = useState('');
  const [activeReport, setActiveReport] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('aquacheck_samples_v1', JSON.stringify(samples));
  }, [samples]);

  const analyzedSamples = useMemo(() => {
    return samples.map((s) => ({
      ...s,
      analysis: analyzeWaterSample(s.values, s.speciesId)
    }));
  }, [samples]);

  const stats = useMemo(() => {
    const total = analyzedSamples.length;
    const critical = analyzedSamples.filter((s) => s.analysis.overallRisk === 'Critical' || s.analysis.overallRisk === 'Severe').length;
    const moderate = analyzedSamples.filter((s) => s.analysis.overallRisk === 'Moderate' || s.analysis.overallRisk === 'Mild').length;
    const normal = analyzedSamples.filter((s) => s.analysis.overallRisk === 'Normal').length;
    return { total, critical, moderate, normal };
  }, [analyzedSamples]);

  const chartData = useMemo(() => {
    return [...analyzedSamples]
      .reverse()
      .slice(-10)
      .map((s) => ({
        name: s.id,
        DO: Number(s.values.do) || 0,
        pH: Number(s.values.ph) || 0,
        Temp: Number(s.values.temperature) || 0
      }));
  }, [analyzedSamples]);

  const handleInputChange = (key, val) => {
    setValues((prev) => ({ ...prev, [key]: val }));
  };

  const handleLoadDemoValues = () => {
    setPondName('Pond C3 - Growout');
    setFarmerName('Sri Murugan Aqua');
    setValues({
      temperature: '31.2',
      ph: '8.5',
      do: '3.8',
      ec: '540',
      tds: '350',
      hardness: '140',
      alkalinity: '150',
      turbidity: '32',
      salinity: '0.6',
      ammonia: '0.18',
      nitrite: '0.09',
      nitrate: '14',
      phosphate: '0.32',
      chloride: '60',
      bod: '7.4',
      cod: '34'
    });
  };

  const handleAnalyzeAndSave = (e) => {
    e.preventDefault();
    const analysis = analyzeWaterSample(values, speciesId);
    if (analysis.counts.totalMeasured === 0) {
      alert('Please enter at least one numeric water quality parameter.');
      return;
    }

    const newRecord = {
      id: sampleId.trim() || `AQ-${Date.now()}`,
      pondName: pondName.trim() || 'Main Culture Pond',
      farmerName: farmerName.trim() || 'Field Technician',
      speciesId,
      notes: notes.trim(),
      timestamp: new Date().toISOString(),
      values: { ...values }
    };

    setSamples((prev) => [newRecord, ...prev]);
    setActiveReport({ ...newRecord, analysis });
    setSampleId(`AQ-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`);
  };

  const handleJsonImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        const importedValues = parsed.values || parsed;
        const nextValues = { ...EMPTY_VALUES };
        Object.keys(EMPTY_VALUES).forEach((k) => {
          if (importedValues[k] !== undefined && importedValues[k] !== null) {
            nextValues[k] = String(importedValues[k]);
          }
        });
        setValues(nextValues);
        if (parsed.pondName) setPondName(parsed.pondName);
        if (parsed.farmerName) setFarmerName(parsed.farmerName);
        if (parsed.speciesId && SPECIES_PROFILES[parsed.speciesId]) {
          setSpeciesId(parsed.speciesId);
        }
        alert('Sensor JSON data imported! Click Run Scientific Analysis to generate report.');
      } catch {
        alert('Invalid JSON file format.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleExportSampleJson = () => {
    const sampleTemplate = {
      pondName: 'Sensor Node Pond-01',
      farmerName: 'Aqua Farm Lab',
      speciesId: 'carps',
      values: {
        temperature: 29.4,
        ph: 8.1,
        do: 4.2,
        ec: 480,
        tds: 310,
        hardness: 135,
        alkalinity: 145,
        turbidity: 28,
        salinity: 0.5,
        ammonia: 0.12,
        nitrite: 0.04,
        nitrate: 11,
        phosphate: 0.22,
        chloride: 52,
        bod: 5.5,
        cod: 24
      }
    };
    const blob = new Blob([JSON.stringify(sampleTemplate, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'aquacheck_sensor_sample.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportCsv = () => {
    const keys = Object.keys(EMPTY_VALUES);
    const headers = ['SampleID', 'Date', 'Pond', 'Farmer', 'Species', 'OverallRisk', ...keys];
    const rows = analyzedSamples.map((s) => [
      s.id,
      new Date(s.timestamp).toLocaleString(),
      `"${s.pondName}"`,
      `"${s.farmerName}"`,
      s.speciesId,
      s.analysis.overallRisk,
      ...keys.map((k) => s.values[k] ?? '')
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'AquaCheck_Water_Records.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDeleteSample = (id) => {
    setSamples((prev) => prev.filter((s) => s.id !== id));
    if (activeReport?.id === id) setActiveReport(null);
  };

  const filteredSamples = analyzedSamples.filter((s) => {
    const q = searchQuery.toLowerCase();
    return (
      s.id.toLowerCase().includes(q) ||
      s.pondName.toLowerCase().includes(q) ||
      s.farmerName.toLowerCase().includes(q) ||
      s.analysis.overallRisk.toLowerCase().includes(q)
    );
  });

  const currentProfile = SPECIES_PROFILES[speciesId] || SPECIES_PROFILES.carps;
  const categories = ['Physical', 'Nitrogen', 'Organic'];

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <Droplets size={28} />
          <div>
            <h1>AquaCheck AI</h1>
            <p>Scientific Water Quality & Aquaculture Risk System</p>
          </div>
        </div>
        <span className="badge-pill">ICAR-CIBA Ref v1.0</span>
      </header>

      <main className="content">
        {activeTab === 'dashboard' && (
          <>
            <div className="card">
              <div className="card-title">
                <span>Laboratory & Pond Overview</span>
                <button className="btn btn-primary" onClick={() => setActiveTab('analyze')}>
                  + New Water Test
                </button>
              </div>
              <div className="kpi-grid">
                <div className="kpi-box">
                  <div className="kpi-num">{stats.total}</div>
                  <div className="kpi-label">Total Samples</div>
                </div>
                <div className="kpi-box">
                  <div className="kpi-num" style={{ color: '#166534' }}>{stats.normal}</div>
                  <div className="kpi-label">Optimal / Normal</div>
                </div>
                <div className="kpi-box">
                  <div className="kpi-num" style={{ color: '#9a3412' }}>{stats.moderate}</div>
                  <div className="kpi-label">Mild / Moderate</div>
                </div>
                <div className="kpi-box">
                  <div className="kpi-num" style={{ color: '#991b1b' }}>{stats.critical}</div>
                  <div className="kpi-label">Severe / Critical</div>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-title">Recent Water Quality Assessments</div>
              {analyzedSamples.map((item) => (
                <div
                  key={item.id}
                  className="param-item"
                  style={{ cursor: 'pointer' }}
                  onClick={() => {
                    setActiveReport(item);
                    setActiveTab('analyze');
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <strong>{item.id} - {item.pondName}</strong>
                    <span className={`risk-badge risk-${item.analysis.overallRisk}`}>{item.analysis.overallRisk}</span>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                    Species: {item.analysis.speciesName} | {new Date(item.timestamp).toLocaleDateString()}
                  </p>
                  <p style={{ fontSize: '0.84rem', marginTop: 6 }}>{item.analysis.aiSummary}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'analyze' && (
          <>
            <form className="card no-print" onSubmit={handleAnalyzeAndSave}>
              <div className="card-title">
                <span>16-Parameter Water Analysis</span>
                <div className="btn-row">
                  <button type="button" className="btn btn-outline" onClick={handleLoadDemoValues}>
                    Fill Sample Data
                  </button>
                  <label className="btn btn-outline" style={{ cursor: 'pointer' }}>
                    <Upload size={16} /> Import JSON
                    <input type="file" accept=".json" hidden onChange={handleJsonImport} />
                  </label>
                  <button type="button" className="btn btn-outline" onClick={handleExportSampleJson}>
                    <FileJson size={16} /> Sample JSON
                  </button>
                </div>
              </div>

              <div className="form-grid" style={{ marginBottom: 16 }}>
                <div className="field">
                  <label>Sample ID</label>
                  <input value={sampleId} onChange={(e) => setSampleId(e.target.value)} required />
                </div>
                <div className="field">
                  <label>Target Aquaculture Species</label>
                  <select value={speciesId} onChange={(e) => setSpeciesId(e.target.value)}>
                    {Object.values(SPECIES_PROFILES).map((sp) => (
                      <option key={sp.id} value={sp.id}>{sp.name}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>Pond / Water Source Name</label>
                  <input placeholder="e.g., Pond A1 / Borewell" value={pondName} onChange={(e) => setPondName(e.target.value)} />
                </div>
                <div className="field">
                  <label>Farm / Technician Name</label>
                  <input placeholder="e.g., Green Valley Aqua" value={farmerName} onChange={(e) => setFarmerName(e.target.value)} />
                </div>
              </div>

              {categories.map((cat) => (
                <div key={cat} style={{ marginBottom: 16 }}>
                  <h4 style={{ fontSize: '0.88rem', color: '#0369a1', marginBottom: 8, borderBottom: '1px solid #e2e8f0', paddingBottom: 4 }}>
                    {cat} Parameters
                  </h4>
                  <div className="form-grid">
                    {Object.entries(currentProfile.ranges)
                      .filter(([, spec]) => spec.category === cat)
                      .map(([key, spec]) => (
                        <div className="field" key={key}>
                          <label>
                            {spec.label}
                            <span>Ref: {spec.min}-{spec.max} {spec.unit}</span>
                          </label>
                          <input
                            type="number"
                            step="any"
                            placeholder={`Enter ${spec.unit}`}
                            value={values[key]}
                            onChange={(e) => handleInputChange(key, e.target.value)}
                          />
                        </div>
                      ))}
                  </div>
                </div>
              ))}

              <div className="field" style={{ marginBottom: 14 }}>
                <label>Field Observation / Lab Notes (Optional)</label>
                <input placeholder="e.g., Morning 6 AM reading, cloudy weather" value={notes} onChange={(e) => setNotes(e.target.value)} />
              </div>

              <div className="btn-row">
                <button type="submit" className="btn btn-primary">
                  <FlaskConical size={18} /> Run Scientific Analysis & Save
                </button>
                <button type="button" className="btn btn-outline" onClick={() => setValues(EMPTY_VALUES)}>
                  Clear Form
                </button>
              </div>
            </form>

            {activeReport && (
              <div className="card" id="printable-report">
                <div className="card-title">
                  <span>Scientific Water Quality Diagnostic Report</span>
                  <button className="btn btn-primary no-print" onClick={() => window.print()}>
                    <Printer size={16} /> Print / Save PDF
                  </button>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10, marginBottom: 12 }}>
                  <div>
                    <div><strong>Sample ID:</strong> {activeReport.id}</div>
                    <div><strong>Pond / Farm:</strong> {activeReport.pondName} ({activeReport.farmerName})</div>
                    <div><strong>Species Profile:</strong> {activeReport.analysis.speciesName}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                      Generated: {new Date(activeReport.timestamp).toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <span className={`risk-badge risk-${activeReport.analysis.overallRisk}`} style={{ fontSize: '0.9rem', padding: '8px 14px' }}>
                      Overall Risk: {activeReport.analysis.overallRisk}
                    </span>
                  </div>
                </div>

                <div className="ai-box" style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, color: '#0369a1', marginBottom: 4 }}>
                    <Sparkles size={17} /> AI-Assisted Diagnostic Summary
                  </div>
                  <p style={{ fontSize: '0.88rem' }}>{activeReport.analysis.aiSummary}</p>
                </div>

                {activeReport.analysis.combinedAlerts.length > 0 && (
                  <div style={{ marginBottom: 14 }}>
                    <h4 style={{ fontSize: '0.9rem', color: '#991b1b', marginBottom: 8 }}>
                      Multi-Parameter Physiological Interaction Alerts
                    </h4>
                    {activeReport.analysis.combinedAlerts.map((al, idx) => (
                      <div key={idx} className="alert-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: '#991b1b' }}>
                          <span><AlertTriangle size={15} style={{ verticalAlign: 'middle' }} /> {al.title}</span>
                          <span>{al.severity}</span>
                        </div>
                        <p style={{ fontSize: '0.84rem', marginTop: 4 }}>{al.explanation}</p>
                        <p style={{ fontSize: '0.84rem', marginTop: 4, fontWeight: 600 }}>Action: {al.action}</p>
                      </div>
                    ))}
                  </div>
                )}

                <h4 style={{ fontSize: '0.92rem', color: '#0c4a6e', marginBottom: 8 }}>
                  Parameter-Wise Scientific Breakdown ({activeReport.analysis.counts.totalMeasured} Evaluated)
                </h4>

                {activeReport.analysis.parameterResults.map((p) => (
                  <div key={p.key} className="param-item">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
                      <div>
                        <strong>{p.label}:</strong> {p.value} {p.unit}{' '}
                        <span style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                          (Ref: {p.min}-{p.max} {p.unit}
                          {p.deviationPct > 0 ? ` | Deviation: ${p.deviationPct}% ${p.direction}` : ''})
                        </span>
                      </div>
                      <span className={`risk-badge risk-${p.status}`}>{p.status}</span>
                    </div>

                    <div style={{ fontSize: '0.86rem', fontWeight: 600, marginTop: 6, color: p.status === 'Normal' ? '#166534' : '#991b1b' }}>
                      {p.status === 'Normal' ? <CheckCircle2 size={14} style={{ verticalAlign: 'middle' }} /> : <AlertTriangle size={14} style={{ verticalAlign: 'middle' }} />}{' '}
                      {p.issue}
                    </div>

                    {p.status !== 'Normal' && (
                      <div style={{ marginTop: 6, fontSize: '0.83rem' }}>
                        <div><strong>Possible Causes:</strong> {p.causes.join('; ')}</div>
                        <div><strong>Biological Effects:</strong> {p.effects.join('; ')}</div>
                        <div style={{ color: '#0369a1', fontWeight: 600, marginTop: 3 }}>
                          Corrective Action: {p.actions.join(' | ')}
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                <div className="disclaimer-footer">
                  Decision Support Notice: Reference ranges follow ICAR-CIBA aquaculture standards. Severe/Critical readings require immediate on-site verification and specialist consultation.
                </div>
              </div>
            )}
          </>
        )}
        {activeTab === 'history' && (
          <div className="card">
            <div className="card-title">
              <span>Sample History and CSV Backup</span>
              <button className="btn btn-primary" onClick={handleExportCsv}>
                <Download size={16} /> Export CSV
              </button>
            </div>

            <div className="field" style={{ marginBottom: 14 }}>
              <div style={{ position: 'relative' }}>
                <Search size={16} style={{ position: 'absolute', left: 12, top: 13, color: '#64748b' }} />
                <input
                  style={{ paddingLeft: 36, width: '100%' }}
                  placeholder="Search by Sample ID, Pond, Farm, or Risk..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {filteredSamples.map((s) => (
              <div key={s.id} className="param-item">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                  <div>
                    <strong>{s.id}</strong> - {s.pondName} ({s.farmerName})
                    <div style={{ fontSize: '0.76rem', color: '#64748b' }}>
                      {new Date(s.timestamp).toLocaleDateString()} | Species: {s.speciesId.toUpperCase()} | DO: {s.values.do || '-'} | pH: {s.values.ph || '-'} | NH3: {s.values.ammonia || '-'}
                    </div>
                  </div>
                  <div className="btn-row" style={{ alignItems: 'center' }}>
                    <span className={`risk-badge risk-${s.analysis.overallRisk}`}>{s.analysis.overallRisk}</span>
                    <button
                      className="btn btn-outline"
                      style={{ padding: '5px 10px', fontSize: '0.76rem' }}
                      onClick={() => {
                        setActiveReport(s);
                        setActiveTab('analyze');
                      }}
                    >
                      Report
                    </button>
                    <button
                      className="btn btn-danger"
                      style={{ padding: '5px 8px' }}
                      onClick={() => handleDeleteSample(s.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'trends' && (
          <div className="card">
            <div className="card-title">Multi-Sample Water Quality Trends</div>
            <p style={{ fontSize: '0.82rem', color: 'var(--muted)', marginBottom: 12 }}>
              Comparing Dissolved Oxygen (mg/L), pH, and Temperature (°C) across recent recorded samples.
            </p>
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="DO" stroke="#0284c7" strokeWidth={2.5} name="DO (mg/L)" />
                  <Line type="monotone" dataKey="pH" stroke="#0d9488" strokeWidth={2.5} name="pH" />
                  <Line type="monotone" dataKey="Temp" stroke="#f97316" strokeWidth={2.5} name="Temp (°C)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </main>

      <nav className="bottom-nav no-print">
        <button className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </button>
        <button className={`nav-btn ${activeTab === 'analyze' ? 'active' : ''}`} onClick={() => setActiveTab('analyze')}>
          <FlaskConical size={20} />
          <span>Analyze</span>
        </button>
        <button className={`nav-btn ${activeTab === 'history' ? 'active' : ''}`} onClick={() => setActiveTab('history')}>
          <History size={20} />
          <span>History</span>
        </button>
        <button className={`nav-btn ${activeTab === 'trends' ? 'active' : ''}`} onClick={() => setActiveTab('trends')}>
          <TrendingUp size={20} />
          <span>Trends</span>
        </button>
      </nav>
    </div>
  );
}
