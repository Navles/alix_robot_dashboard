import { useState, useMemo } from "react";
import { Bot, Users, DollarSign, Activity, Zap, Download, Calendar, ChevronDown, ArrowUpRight, ArrowDownRight, X, AlertTriangle, ChevronLeft, ChevronRight, TrendingUp, Clock, Shield, BarChart2 } from "lucide-react";

const DATE_RANGES = ["Today", "Last 7 days", "Last 30 days", "This Quarter"];
const VIEWS = [
    { id: "robot", label: "Robot", icon: Bot },
    { id: "human", label: "Human", icon: Users },
    { id: "cost", label: "ROI", icon: DollarSign },
    { id: "heatmap", label: "Map", icon: Activity },
];
const MOCK_UNITS = [
    { name: "Block A · Floor 1", type: "Male", floor: 1 },
    { name: "Block A · Floor 2", type: "Female", floor: 2 },
    { name: "Block B · Floor 1", type: "Male", floor: 1 },
];

interface SparklineProps {
    data: number[];
    color?: string;
}

function Sparkline({ data, color = "#2563eb" }: SparklineProps) {
    const max = Math.max(...data), min = Math.min(...data), range = max - min || 1;
    const W = 72, H = 28;
    const pts = data.map((v, i) => `${(i / (data.length - 1)) * W},${H - ((v - min) / range) * (H - 4) - 2}`).join(" ");
    const area = `0,${H} ${pts} ${W},${H}`;
    const id = `sg${color.replace(/[^a-z0-9]/gi, "")}`;
    return (
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
            <defs>
                <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color} stopOpacity="0.18" />
                    <stop offset="100%" stopColor={color} stopOpacity="0" />
                </linearGradient>
            </defs>
            <polygon points={area} fill={`url(#${id})`} />
            <polyline points={pts} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            {data.map((v, i) => i === data.length - 1 && (
                <circle key={i} cx={(i / (data.length - 1)) * W} cy={H - ((v - min) / range) * (H - 4) - 2} r="2.5" fill={color} />
            ))}
        </svg>
    );
}

interface BarChartVizProps {
    data: number[];
}

function BarChartViz({ data }: BarChartVizProps) {
    const max = Math.max(...data);
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    return (
        <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 100, paddingBottom: 20, position: "relative" }}>
            {data.map((v, i) => {
                const isLast = i === data.length - 1;
                const pct = (v / max) * 76;
                return (
                    <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                        <div style={{ fontSize: 9, fontWeight: 700, color: isLast ? "#2563eb" : "#94a3b8" }}>{v}</div>
                        <div style={{
                            width: "100%", height: `${pct}px`,
                            background: isLast ? "linear-gradient(180deg,#3b82f6,#2563eb)" : "linear-gradient(180deg,#bfdbfe,#dbeafe)",
                            borderRadius: "5px 5px 3px 3px",
                            transition: "height 0.9s cubic-bezier(.34,1.56,.64,1)",
                            boxShadow: isLast ? "0 4px 12px rgba(37,99,235,0.3)" : "none"
                        }} />
                        <span style={{ fontSize: 8, color: "#94a3b8", fontWeight: 600 }}>{days[i]}</span>
                    </div>
                );
            })}
        </div>
    );
}

interface DonutRingProps {
    value: number;
    label: string;
    color: string;
    size?: number;
}

function DonutRing({ value, label, color, size = 76 }: DonutRingProps) {
    const r = 28, cx = 36, cy = 36, circ = 2 * Math.PI * r;
    const dash = (value / 100) * circ;
    return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
            <svg width={size} height={size} viewBox="0 0 72 72">
                <circle cx={cx} cy={cy} r={r} fill="none" stroke="#f1f5f9" strokeWidth="7" />
                <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth="7"
                    strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
                    transform="rotate(-90 36 36)" style={{ transition: "stroke-dasharray 1s ease" }} />
                <text x="36" y="40" textAnchor="middle" fill="#1e293b" fontSize="12" fontWeight="800">{value}%</text>
            </svg>
            <span style={{ fontSize: 9, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: 0.6 }}>{label}</span>
        </div>
    );
}

export default function AnalyticsDashboard() {
    const [dateRange, setDateRange] = useState("Last 7 days");
    const [showMenu, setShowMenu] = useState(false);
    const [activeView, setActiveView] = useState("robot");
    const [heatmapOpen, setHeatmapOpen] = useState(false);
    const [unitIndex, setUnitIndex] = useState(0);

    const seed = useMemo(() => dateRange.length + activeView.length, [dateRange, activeView]);

    const kpis = useMemo(() => [
        { label: "Avg Cleans/Day", value: `${31 + seed % 5}`, trend: "+8%", up: true, icon: Zap, color: "#2563eb", bg: "#eff6ff", spark: [20, 28, 24, 35, 30, 42, 38] },
        { label: "Avg Response", value: `${(4.3 - seed * 0.04).toFixed(1)}m`, trend: "-12%", up: true, icon: Clock, color: "#0891b2", bg: "#ecfeff", spark: [50, 42, 46, 38, 44, 32, 36] },
        { label: "SLA Compliance", value: `${(97 + seed % 3).toFixed(1)}%`, trend: "+2.3%", up: true, icon: Shield, color: "#059669", bg: "#f0fdf4", spark: [88, 90, 92, 91, 94, 96, 98] },
        { label: "Cost / Clean", value: `$${(2.39 + seed * 0.02).toFixed(2)}`, trend: "-5%", up: false, icon: DollarSign, color: "#dc2626", bg: "#fef2f2", spark: [3.2, 3.0, 2.9, 2.8, 2.7, 2.6, 2.51] },
    ], [seed]);

    const chartData = useMemo(() => ({
        bar: [38, 52, 44, 67, 58, 71, 63].map(v => Math.max(20, v + (seed % 10) - 5)),
        d1: 72 + seed % 12,
        d2: 58 + seed % 18,
        d3: 94,
    }), [seed]);

    const metrics = useMemo(() => [
        { label: "Robot Efficiency", value: `${88 + seed % 8}%`, note: "Fleet Avg", prog: 88 + seed % 8, color: "#2563eb" },
        { label: "Staff Response", value: `${(4.1 - seed * 0.02).toFixed(1)}m`, note: "Target: <5m", prog: 80, color: "#0891b2" },
        { label: "Cost Saved", value: `$${(1240 + seed * 12).toLocaleString()}`, note: "vs Manual Ops", prog: 68 + seed % 18, color: "#059669" },
        { label: "Issues Resolved", value: `${98 + seed % 2}%`, note: "This Period", prog: 98, color: "#7c3aed" },
    ], [seed]);

    const viewLabel = VIEWS.find(v => v.id === activeView)?.label || "Robot";

    return (
        <div style={{
            background: "linear-gradient(160deg, #f8faff 0%, #f0f4ff 50%, #f8faff 100%)",
            minHeight: "100vh", padding: "18px 24px", fontFamily: "'Outfit', sans-serif",
            color: "#0f172a", display: "flex", flexDirection: "column", gap: 16, overflow: "hidden", boxSizing: "border-box"
        }}>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');
        * { box-sizing: border-box; }
        .card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; box-shadow: 0 1px 3px rgba(0,0,0,0.02), 0 4px 12px rgba(37,99,235,0.03); transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
        .card:hover { box-shadow: 0 4px 20px rgba(0,0,0,0.05), 0 12px 32px rgba(37,99,235,0.05); transform: translateY(-2px); }
        .btn-primary { background: linear-gradient(135deg,#2563eb,#3b82f6); color: white; border: none; border-radius: 12px; padding: 10px 20px; font-weight: 700; font-size: 12px; letter-spacing: 0.3px; cursor: pointer; display:flex; align-items:center; gap:8px; transition: all 0.2s; font-family: inherit; }
        .btn-primary:hover { box-shadow: 0 4px 14px rgba(37,99,235,0.4); transform: translateY(-1px); }
        .nav-btn { width: 52px; height: 52px; border-radius: 14px; border: 1.5px solid #e2e8f0; background: white; cursor: pointer; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:4px; transition: all 0.25s; font-family: inherit; }
        .nav-btn.active { background: linear-gradient(135deg,#2563eb,#3b82f6); border-color: #2563eb; color: white; box-shadow: 0 8px 20px rgba(37,99,235,0.25); }
        .nav-btn:not(.active) { color: #64748b; }
        .nav-btn:not(.active):hover { border-color: #3b82f6; color: #2563eb; background: #f0f7ff; transform: scale(1.02); }
        @keyframes fadeUp { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        .fu { animation: fadeUp 0.4s ease-out both; }
        @keyframes pulse { 0%,100%{transform:scale(1);opacity:1} 50%{transform:scale(1.5);opacity:0.4} }
        .live-dot { animation: pulse 2s infinite; }
        .range-opt { display:block; width:100%; padding:10px 16px; text-align:left; border:none; cursor:pointer; font-size:13px; font-weight:500; font-family:inherit; transition: background 0.15s; }
        .range-opt:hover { background:#f0f7ff; color: #2563eb; }
      `}</style>

            {/* ── Awesome Header ── */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div style={{ 
                        width: 52, height: 52, borderRadius: 16, 
                        background: "linear-gradient(135deg,#2563eb,#3b82f6)", 
                        display: "flex", alignItems: "center", justifyContent: "center",
                        boxShadow: "0 8px 16px rgba(37,99,235,0.2)"
                    }}>
                        <BarChart2 size={24} color="white" />
                    </div>
                    <div>
                        <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: "-1px", color: "#0f172a", lineHeight: 1 }}>Performance Analytics</div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
                            <div style={{ fontSize: 13, color: "#64748b", fontWeight: 500 }}>Operational Insights Dashboard</div>
                            <div style={{ width: 4, height: 4, borderRadius: "50%", background: "#cbd5e1" }} />
                            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                                <div className="live-dot" style={{ width: 7, height: 7, borderRadius: "50%", background: "#16a34a" }} />
                                <span style={{ fontSize: 11, fontWeight: 700, color: "#16a34a", textTransform: "uppercase", letterSpacing: 0.5 }}>Real-time</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <div style={{ position: "relative" }}>
                        <button onClick={() => setShowMenu(!showMenu)} style={{
                            display: "flex", alignItems: "center", gap: 10, padding: "10px 18px",
                            background: "white", border: "1.5px solid #e2e8f0", borderRadius: 12,
                            cursor: "pointer", color: "#1e293b", fontSize: 13, fontWeight: 600, fontFamily: "inherit",
                            boxShadow: "0 2px 4px rgba(0,0,0,0.02)"
                        }}>
                            <Calendar size={15} color="#2563eb" />
                            {dateRange}
                        </button>
                        {showMenu && (
                            <div style={{ position: "absolute", top: "calc(100% + 8px)", right: 0, background: "white", border: "1.5px solid #e2e8f0", borderRadius: 14, overflow: "hidden", zIndex: 99, minWidth: 180, boxShadow: "0 12px 40px rgba(0,0,0,0.12)" }}>
                                {DATE_RANGES.map(r => (
                                    <button key={r} className="range-opt" onClick={() => { setDateRange(r); setShowMenu(false); }}
                                        style={{ color: r === dateRange ? "#2563eb" : "#475569", background: r === dateRange ? "#f0f7ff" : "white", fontWeight: r === dateRange ? 700 : 500 }}>
                                        {r}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                    <button className="btn-primary" style={{ padding: "11px 22px" }}>
                        <Download size={16} /> Export Report
                    </button>
                </div>
            </div>

            {/* ── KPI Row ── */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
                {kpis.map((k, i) => {
                    const Icon = k.icon;
                    return (
                        <div key={i} className="card fu" style={{ 
                            padding: "12px 14px", animationDelay: `${i * 0.05}s`, 
                            display: "flex", justifyContent: "space-between", alignItems: "center" 
                        }}>
                            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                                <div style={{ width: 36, height: 36, borderRadius: 12, background: k.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <Icon size={16} color={k.color} />
                                </div>
                                <div>
                                    <div style={{ fontSize: 9, color: "#94a3b8", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8 }}>{k.label}</div>
                                    <div style={{ fontSize: 20, fontWeight: 900, letterSpacing: "-0.5px", color: "#0f172a" }}>{k.value}</div>
                                </div>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                                    {k.up ? <ArrowUpRight size={10} color="#16a34a" /> : <ArrowDownRight size={10} color="#dc2626" />}
                                    <span style={{ fontSize: 10, fontWeight: 800, color: k.up ? "#16a34a" : "#dc2626" }}>{k.trend}</span>
                                </div>
                                <Sparkline data={k.spark} color={k.color} />
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* ── Main Panel ── */}
            <div style={{ display: "flex", gap: 12, flex: 1, minHeight: 0 }}>

                {/* Sidebar nav */}
                <div className="card" style={{ width: 64, display: "flex", flexDirection: "column", alignItems: "center", padding: "16px 8px", gap: 10 }}>
                    {VIEWS.map(v => {
                        const Icon = v.icon;
                        const isActive = activeView === v.id && v.id !== "heatmap";
                        return (
                            <button key={v.id} className={`nav-btn${isActive ? " active" : ""}`}
                                onClick={() => v.id === "heatmap" ? setHeatmapOpen(true) : setActiveView(v.id)}
                                title={v.label}>
                                <Icon size={20} />
                                <span style={{ fontSize: 8, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5 }}>{v.label}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Center charts */}
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10, minWidth: 0 }}>
                    {/* Module title */}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#2563eb" }} className="live-dot" />
                            <span style={{ fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: 1.2, color: "#1e293b" }}>{viewLabel} Analysis Module</span>
                        </div>
                        <span style={{ fontSize: 9, fontWeight: 800, color: "#2563eb", background: "#eff6ff", padding: "3px 10px", borderRadius: 20, textTransform: "uppercase", letterSpacing: 0.8, border: "1px solid #bfdbfe" }}>Active Tracking</span>
                    </div>

                    {/* Charts grid */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, flex: 1 }}>
                        {/* Bar chart card */}
                        <div className="card" style={{ padding: "20px", display: "flex", flexDirection: "column", position: "relative", overflow: "hidden" }}>
                            {/* Decorative background intensity */}
                            <div style={{ position: "absolute", top: 0, right: 0, width: "100%", height: "4px", background: "linear-gradient(90deg, #2563eb 0%, #60a5fa 100%)" }} />
                            
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                                <div>
                                    <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: "#64748b", marginBottom: 6 }}>Hourly Frequency Trend</div>
                                    <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                                        <div style={{ fontSize: 36, fontWeight: 900, color: "#0f172a", letterSpacing: "-1px", lineHeight: 1 }}>
                                            {chartData.bar[chartData.bar.length - 1]}
                                        </div>
                                        <div style={{ fontSize: 14, fontWeight: 600, color: "#94a3b8" }}>tasks / hr</div>
                                    </div>
                                </div>
                                <div style={{ padding: "5px 12px", background: "#f0fdf4", border: "1px solid #dcfce7", borderRadius: 24, display: "flex", alignItems: "center", gap: 6 }}>
                                    <TrendingUp size={14} color="#16a34a" />
                                    <span style={{ fontSize: 12, fontWeight: 800, color: "#16a34a" }}>High Load</span>
                                </div>
                            </div>
                            
                            <div style={{ flex: 1, display: "flex", alignItems: "flex-end", padding: "0 10px", background: "linear-gradient(180deg, rgba(248,250,252,0) 0%, rgba(248,250,252,1) 100%)", borderRadius: "0 0 12px 12px" }}>
                                <BarChartViz data={chartData.bar} />
                            </div>
                        </div>

                        <div className="card" style={{ padding: "20px", display: "flex", flexDirection: "column" }}>
                            <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: "#64748b", marginBottom: 20 }}>Metric Distribution</div>
                            <div style={{ display: "flex", alignItems: "center", gap: 24, flex: 1 }}>
                                <div style={{ 
                                    display: "flex", gap: 14, padding: "12px", background: "#f8faff", 
                                    borderRadius: "100px", border: "1px solid #e2e8f0", boxShadow: "inset 0 2px 4px rgba(0,0,0,0.02)"
                                }}>
                                    <DonutRing value={chartData.d1} label="ACTV" color="#2563eb" size={68} />
                                    <DonutRing value={chartData.d2} label="DONE" color="#0891b2" size={68} />
                                    <DonutRing value={chartData.d3} label="SLA" color="#16a34a" size={68} />
                                </div>
                                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
                                    {[
                                        { label: "Active Robots", val: `${chartData.d1}%`, color: "#2563eb", prog: chartData.d1 },
                                        { label: "Completed Tasks", val: `${chartData.d2}%`, color: "#0891b2", prog: chartData.d2 },
                                        { label: "Compliance Rate", val: `${chartData.d3}%`, color: "#16a34a", prog: chartData.d3 },
                                    ].map((row, i) => (
                                        <div key={i}>
                                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                                                <span style={{ fontSize: 11, color: "#1e293b", fontWeight: 700 }}>{row.label}</span>
                                                <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                                                    <span style={{ fontSize: 12, fontWeight: 900, color: row.color }}>{row.val}</span>
                                                </div>
                                            </div>
                                            <div style={{ height: 6, background: "#f1f5f9", borderRadius: 4, overflow: "hidden" }}>
                                                <div style={{ 
                                                    height: "100%", width: `${row.prog}%`, background: `linear-gradient(90deg, ${row.color}dd, ${row.color})`, 
                                                    borderRadius: 4, transition: "width 1.5s cubic-bezier(0.1, 0.9, 0.2, 1)" 
                                                }} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right metrics panel */}
                <div className="card" style={{ width: 196, padding: "16px", display: "flex", flexDirection: "column", gap: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                        <Zap size={12} color="#2563eb" />
                        <span style={{ fontSize: 10, fontWeight: 800, textTransform: "uppercase", letterSpacing: 1, color: "#1e293b" }}>Fleet Metrics</span>
                    </div>

                    {metrics.map((m, i) => (
                        <div key={i} className="fu" style={{
                            padding: "12px 14px", background: "white", borderRadius: 12,
                            border: "1px solid #e2e8f0", animationDelay: `${i * 0.08}s`
                        }}>
                            <div style={{ fontSize: 10, color: "#94a3b8", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 4 }}>{m.label}</div>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 8 }}>
                                <div style={{ fontSize: 18, fontWeight: 900, color: "#0f172a", letterSpacing: "-0.3px" }}>{m.value}</div>
                                <div style={{ fontSize: 9, color: "#94a3b8", fontWeight: 600 }}>{m.note}</div>
                            </div>
                            <div style={{ height: 4, background: "#f1f5f9", borderRadius: 2 }}>
                                <div style={{ height: "100%", width: `${m.prog}%`, background: m.color, borderRadius: 2, transition: "width 1.2s ease" }} />
                            </div>
                        </div>
                    ))}

                    {/* Status footer */}
                    <div style={{ marginTop: "auto", padding: "10px 12px", background: "linear-gradient(135deg,#eff6ff,#f0f9ff)", border: "1px solid #bfdbfe", borderRadius: 10 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                            <div className="live-dot" style={{ width: 6, height: 6, borderRadius: "50%", background: "#2563eb" }} />
                            <span style={{ fontSize: 9, fontWeight: 800, color: "#2563eb", textTransform: "uppercase", letterSpacing: 0.8 }}>All Systems Live</span>
                        </div>
                        <div style={{ fontSize: 9, color: "#64748b" }}>Updated just now · {dateRange}</div>
                    </div>
                </div>
            </div>

            {/* ── Heatmap Modal ── */}
            {heatmapOpen && (
                <div style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(15,23,42,0.5)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
                    <div className="card" style={{ width: "100%", maxWidth: 680, maxHeight: "88vh", overflow: "hidden", display: "flex", flexDirection: "column", borderRadius: 20, boxShadow: "0 24px 60px rgba(37,99,235,0.18)" }}>
                        {/* Modal header */}
                        <div style={{ padding: "16px 20px", borderBottom: "1px solid #e8eef8", display: "flex", justifyContent: "space-between", alignItems: "center", background: "linear-gradient(135deg,#eff6ff,#f0f9ff)" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                <div style={{ width: 34, height: 34, borderRadius: 10, background: "linear-gradient(135deg,#2563eb,#3b82f6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <Activity size={16} color="white" />
                                </div>
                                <div>
                                    <div style={{ fontSize: 13, fontWeight: 800, textTransform: "uppercase", letterSpacing: 0.8, color: "#0f172a" }}>Restroom Heatmap</div>
                                    <div style={{ fontSize: 10, color: "#64748b" }}>{MOCK_UNITS[unitIndex].name} · {dateRange}</div>
                                </div>
                            </div>
                            <button onClick={() => setHeatmapOpen(false)} style={{ width: 30, height: 30, borderRadius: 8, background: "white", border: "1.5px solid #e2e8f0", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#64748b", transition: "all 0.2s" }}>
                                <X size={14} />
                            </button>
                        </div>

                        <div style={{ padding: 20, overflow: "auto", flex: 1 }}>
                            {/* Legend */}
                            <div style={{ display: "flex", gap: 14, marginBottom: 14 }}>
                                {[["#ef4444", "Critical"], ["#f97316", "High"], ["#eab308", "Medium"]].map(([c, l]) => (
                                    <div key={l} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                                        <div style={{ width: 8, height: 8, borderRadius: "50%", background: c }} />
                                        <span style={{ fontSize: 10, fontWeight: 700, color: "#64748b" }}>{l}</span>
                                    </div>
                                ))}
                                <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6 }}>
                                    <span style={{ fontSize: 9, color: "#94a3b8" }}>Low</span>
                                    <div style={{ width: 60, height: 4, borderRadius: 2, background: "linear-gradient(to right,#fef9c3,#ef4444)" }} />
                                    <span style={{ fontSize: 9, color: "#94a3b8" }}>High</span>
                                </div>
                            </div>

                            {/* Floor plan */}
                            <div style={{ position: "relative", background: "#f8faff", border: "1.5px solid #e2e8f0", borderRadius: 14, height: 280, overflow: "hidden" }}>
                                <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
                                    {[1, 2, 3].map(i => <line key={`h${i}`} x1="0" y1={`${i * 25}%`} x2="100%" y2={`${i * 25}%`} stroke="#e8eef8" strokeWidth="1" />)}
                                    {[1, 2, 3, 4].map(i => <line key={`v${i}`} x1={`${i * 20}%`} y1="0" x2={`${i * 20}%`} y2="100%" stroke="#e8eef8" strokeWidth="1" />)}
                                </svg>
                                {[
                                    { x: 5, y: 8, w: 28, h: 38, label: "Stalls" },
                                    { x: 36, y: 8, w: 22, h: 38, label: "Urinals" },
                                    { x: 61, y: 8, w: 32, h: 38, label: "Sinks" },
                                    { x: 5, y: 55, w: 88, h: 36, label: "Common Area" },
                                ].map((room, i) => (
                                    <div key={i} style={{
                                        position: "absolute", left: `${room.x}%`, top: `${room.y}%`, width: `${room.w}%`, height: `${room.h}%`,
                                        border: "1.5px solid #cbd5e1", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", background: "white"
                                    }}>
                                        <span style={{ fontSize: 9, color: "#94a3b8", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5 }}>{room.label}</span>
                                    </div>
                                ))}
                                {[
                                    { x: 19, y: 27, size: 90, color: "#ef4444", label: "Sink Area", int: "Critical" },
                                    { x: 47, y: 27, size: 65, color: "#f97316", label: "Urinals", int: "High" },
                                    { x: 77, y: 30, size: 55, color: "#eab308", label: "Mirror Zone", int: "Medium" },
                                    { x: 32, y: 72, size: 75, color: "#f97316", label: "Entrance", int: "High" },
                                ].map((s, i) => (
                                    <div key={i} style={{ position: "absolute", left: `${s.x}%`, top: `${s.y}%`, transform: "translate(-50%,-50%)", pointerEvents: "none" }}>
                                        <div style={{ width: s.size, height: s.size, borderRadius: "50%", background: s.color, opacity: 0.2, filter: "blur(18px)", position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />
                                        <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                                            <div style={{ width: 22, height: 22, borderRadius: 6, background: s.color, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 3px 10px ${s.color}60` }}>
                                                <AlertTriangle size={11} color="white" />
                                            </div>
                                            <div style={{ padding: "3px 8px", background: "white", border: `1.5px solid ${s.color}50`, borderRadius: 6, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
                                                <span style={{ fontSize: 8, fontWeight: 800, color: "#0f172a", textTransform: "uppercase", letterSpacing: 0.5, whiteSpace: "nowrap" }}>{s.label}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Pagination */}
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 14 }}>
                                <button onClick={() => setUnitIndex(i => (i - 1 + MOCK_UNITS.length) % MOCK_UNITS.length)}
                                    style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", background: "white", border: "1.5px solid #e2e8f0", borderRadius: 8, cursor: "pointer", color: "#475569", fontSize: 11, fontWeight: 700, fontFamily: "inherit" }}>
                                    <ChevronLeft size={13} /> Prev
                                </button>
                                <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                                    {MOCK_UNITS.map((u, i) => (
                                        <div key={i} onClick={() => setUnitIndex(i)} style={{ height: 6, width: i === unitIndex ? 22 : 6, borderRadius: 3, background: i === unitIndex ? "#2563eb" : "#e2e8f0", cursor: "pointer", transition: "all 0.3s" }} />
                                    ))}
                                </div>
                                <button onClick={() => setUnitIndex(i => (i + 1) % MOCK_UNITS.length)}
                                    style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", background: "white", border: "1.5px solid #e2e8f0", borderRadius: 8, cursor: "pointer", color: "#475569", fontSize: 11, fontWeight: 700, fontFamily: "inherit" }}>
                                    Next <ChevronRight size={13} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}