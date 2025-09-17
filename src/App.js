// src/App.js
import React, { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";
import {
  Play,
  Pause,
  RotateCcw,
  Globe,
  TrendingUp,
  Thermometer,
  Leaf,
  AlertTriangle,
} from "lucide-react";
import "./App.css";

/* ---------- Data ---------- */
const temperatureData = [
  { year: 1880, temp: -0.2, co2: 290 },
  { year: 1900, temp: -0.08, co2: 295 },
  { year: 1920, temp: -0.27, co2: 300 },
  { year: 1940, temp: 0.13, co2: 310 },
  { year: 1960, temp: -0.03, co2: 315 },
  { year: 1980, temp: 0.26, co2: 340 },
  { year: 2000, temp: 0.4, co2: 370 },
  { year: 2010, temp: 0.72, co2: 390 },
  { year: 2020, temp: 1.02, co2: 415 },
  { year: 2023, temp: 1.18, co2: 421 },
];

const renewableData = [
  { country: "China", renewable: 28.8, total: 100 },
  { country: "USA", renewable: 20.1, total: 100 },
  { country: "Germany", renewable: 46.3, total: 100 },
  { country: "India", renewable: 38.4, total: 100 },
  { country: "Brazil", renewable: 85.0, total: 100 },
  { country: "Norway", renewable: 98.5, total: 100 },
];

const emissionsData = [
  { sector: "Energy", value: 73.2, color: "#ef4444" },
  { sector: "Agriculture", value: 18.4, color: "#f97316" },
  { sector: "Industrial", value: 5.2, color: "#eab308" },
  { sector: "Waste", value: 3.2, color: "#84cc16" },
];

const yearlyEmissions = [
  { year: 1990, emissions: 22.7 },
  { year: 1995, emissions: 24.1 },
  { year: 2000, emissions: 25.9 },
  { year: 2005, emissions: 29.8 },
  { year: 2010, emissions: 33.5 },
  { year: 2015, emissions: 35.7 },
  { year: 2020, emissions: 34.8 },
  { year: 2023, emissions: 37.4 },
];

const insights = {
  1880: "Industrial Revolution begins to show climate impact",
  1940: "Post-war industrial boom accelerates emissions",
  1980: "Climate awareness begins to emerge globally",
  2000: "Kyoto Protocol attempts international cooperation",
  2020: "COVID-19 temporarily reduces global emissions",
  2023: "Record high temperatures and CO₂ levels recorded",
};

/* ---------- Small components ---------- */
const DataCard = ({ icon: Icon, title, value, change, color = "blue" }) => (
  <div className="card">
    <div className="card-header">
      <div>
        <p className="card-subtitle">{title}</p>
        <p className={`card-value ${color}`}>{value}</p>
        {change && (
          <p
            className={`card-change ${
              change.startsWith("+") ? "red" : "green"
            }`}
          >
            {change} from last decade
          </p>
        )}
      </div>
      <Icon className={`card-icon ${color}`} size={44} />
    </div>
  </div>
);

const TimelineSlider = ({
  currentYear,
  onYearChange,
  isPlaying,
  onPlayToggle,
  onReset,
}) => (
  <div className="timeline">
    <div className="timeline-header">
      <h3>Climate Data Timeline</h3>
      <div className="timeline-buttons">
        <button
          onClick={onPlayToggle}
          className={isPlaying ? "btn pause" : "btn play"}
        >
          {isPlaying ? <Pause size={16} /> : <Play size={16} />}
        </button>
        <button onClick={onReset} className="btn reset">
          <RotateCcw size={16} />
        </button>
      </div>
    </div>

    <input
      type="range"
      min="1880"
      max="2023"
      step="1"
      value={currentYear}
      onChange={(e) => onYearChange(parseInt(e.target.value))}
      className="slider"
    />
    <div className="timeline-range">
      <span>1880</span>
      <span className="current">{currentYear}</span>
      <span>2023</span>
    </div>

    {insights[currentYear] && (
      <div className="timeline-insight">
        <p>{insights[currentYear]}</p>
      </div>
    )}
  </div>
);

const ComparisonMode = ({ data, selectedCountries, onCountrySelect }) => (
  <div className="comparison">
    <h3>Country Comparison - Renewable Energy %</h3>
    <div className="country-buttons">
      {data.map((country) => (
        <button
          key={country.country}
          onClick={() => onCountrySelect(country.country)}
          className={
            selectedCountries.includes(country.country)
              ? "country active"
              : "country"
          }
        >
          {country.country}
        </button>
      ))}
    </div>

    <ResponsiveContainer width="100%" height={300}>
      <BarChart
        data={data.filter((d) => selectedCountries.includes(d.country))}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="country" />
        <YAxis />
        <Tooltip formatter={(value) => [`${value}%`, "Renewable Energy"]} />
        <Bar dataKey="renewable" fill="#10b981" />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

/* ---------- Main App ---------- */
export default function App() {
  const [currentYear, setCurrentYear] = useState(2023);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedCountries, setSelectedCountries] = useState([
    "USA",
    "China",
    "Germany",
  ]);

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentYear((prev) => {
          if (prev >= 2023) {
            setIsPlaying(false);
            return 2023;
          }
          return prev + 5;
        });
      }, 800);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleCountrySelect = (country) => {
    setSelectedCountries((prev) =>
      prev.includes(country)
        ? prev.filter((c) => c !== country)
        : [...prev, country]
    );
  };

  // choose the latest data point <= currentYear
  const currentData = temperatureData.reduce(
    (acc, d) => (d.year <= currentYear ? d : acc),
    temperatureData[0]
  );

  return (
    <div className="page">
      {/* Hero */}
      <div className="hero">
        <div className="overlay" />
        <div className="hero-content">
          <h1>
            Climate Change: <span className="highlight">A Data Story</span>
          </h1>
          <p className="hero-sub">
            Explore over 140 years of climate data to understand how our planet
            is changing. From rising temperatures to renewable energy adoption,
            the numbers tell a compelling story.
          </p>
          <div className="hero-buttons">
            <button
              onClick={() => setCurrentYear(2023)}
              className="btn primary"
            >
              Explore the Data
            </button>
            <button className="btn secondary">Learn More</button>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Metrics */}
        <div className="grid">
          <DataCard
            icon={Thermometer}
            title="Temperature Rise"
            value={`+${currentData.temp.toFixed(2)}°C`}
            change="+0.8°C"
            color="red"
          />
          <DataCard
            icon={TrendingUp}
            title="CO₂ Levels"
            value={`${currentData.co2} ppm`}
            change="+131 ppm"
            color="orange"
          />
          <DataCard
            icon={Leaf}
            title="Renewable Growth"
            value="29.1%"
            change="+12.4%"
            color="green"
          />
          <DataCard
            icon={AlertTriangle}
            title="Global Emissions"
            value="37.4 Gt"
            change="+14.7 Gt"
            color="red"
          />
        </div>

        {/* Timeline */}
        <TimelineSlider
          currentYear={currentYear}
          onYearChange={setCurrentYear}
          isPlaying={isPlaying}
          onPlayToggle={() => setIsPlaying(!isPlaying)}
          onReset={() => {
            setCurrentYear(1880);
            setIsPlaying(false);
          }}
        />

        {/* Charts */}
        <div className="charts">
          <div className="card chart">
            <h3 className="chart-title">
              <Globe size={18} /> Global Temperature & CO₂ Levels
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart
                data={temperatureData.filter((d) => d.year <= currentYear)}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis yAxisId="temp" orientation="left" />
                <YAxis yAxisId="co2" orientation="right" />
                <Tooltip
                  formatter={(value, name) => [
                    name === "temp" ? `${value}°C` : `${value} ppm`,
                    name === "temp"
                      ? "Temperature Anomaly"
                      : "CO₂ Concentration",
                  ]}
                />
                <Legend />
                <Line
                  yAxisId="temp"
                  type="monotone"
                  dataKey="temp"
                  stroke="#ef4444"
                  strokeWidth={3}
                  name="Temperature"
                  dot={{ r: 4 }}
                />
                <Line
                  yAxisId="co2"
                  type="monotone"
                  dataKey="co2"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  name="CO₂"
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="card chart">
            <h3 className="chart-title">Global Emissions by Sector</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={emissionsData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {emissionsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [`${value}%`, "Share of Emissions"]}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Comparison */}
        <ComparisonMode
          data={renewableData}
          selectedCountries={selectedCountries}
          onCountrySelect={handleCountrySelect}
        />

        {/* Emissions Timeline */}
        <div className="card chart">
          <h3 className="chart-title">Global CO₂ Emissions Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={yearlyEmissions}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip
                formatter={(value) => [`${value} Gt`, "CO₂ Emissions"]}
              />
              <defs>
                <linearGradient id="colorEmissions" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="emissions"
                stroke="#ef4444"
                fill="url(#colorEmissions)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* CTA */}
        <div className="cta">
          <h2>The Story Continues...</h2>
          <p>
            The data shows unprecedented changes in our climate system. But
            there's hope: renewable energy adoption is accelerating, and global
            awareness is at an all-time high.
          </p>
          <div className="cta-buttons">
            <button className="btn white">Take Action</button>
            <button className="btn outline">Share This Story</button>
          </div>
        </div>
      </div>
    </div>
  );
}
