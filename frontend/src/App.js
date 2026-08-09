import React, { useState, useEffect } from "react";
import { 
  Trash2, MapPin, BarChart3, Navigation, ShieldAlert, FileSpreadsheet, 
  RefreshCw, Upload, LogOut, CheckCircle2, AlertTriangle, Cpu, TrendingUp, 
  Layers, Filter, Plus, Search, ChevronRight, Bell, Mail, Download, Play, Check
} from "lucide-react";
import { 
  Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter 
} from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Badge } from "./components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./components/ui/table";
import { Progress } from "./components/ui/progress";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, PieChart, Pie, Cell, Legend 
} from "recharts";
import { toast, Toaster } from "sonner";

// Mock Data Contract
// Will be replaced by FastAPI backend endpoints (/api/bins, /api/ml/predict, /api/routes, /api/reports)
const initialBins = [
  { id: "BIN-101", locationName: "Downtown Central Square", lat: 37.7749, lng: -122.4194, capacity: 240, currentFill: 88, zone: "North Zone", lastCollection: "2026-06-25", status: "Critical", daysUntilFull: 0.4, trend: "fast" },
  { id: "BIN-102", locationName: "Financial District 4th St", lat: 37.7799, lng: -122.4014, capacity: 360, currentFill: 92, zone: "North Zone", lastCollection: "2026-06-24", status: "Critical", daysUntilFull: 0.2, trend: "fast" },
  { id: "BIN-103", locationName: "Market Street Metro Station", lat: 37.7891, lng: -122.4021, capacity: 500, currentFill: 79, zone: "North Zone", lastCollection: "2026-06-26", status: "Warning", daysUntilFull: 1.1, trend: "steady" },
  { id: "BIN-104", locationName: "Union Square North", lat: 37.7879, lng: -122.4074, capacity: 300, currentFill: 65, zone: "North Zone", lastCollection: "2026-06-26", status: "Normal", daysUntilFull: 2.3, trend: "steady" },
  { id: "BIN-105", locationName: "Chinatown Dragon Gate", lat: 37.7908, lng: -122.4056, capacity: 240, currentFill: 45, zone: "North Zone", lastCollection: "2026-06-27", status: "Normal", daysUntilFull: 3.5, trend: "slow" },
  
  { id: "BIN-201", locationName: "Mission District Park", lat: 37.7599, lng: -122.4148, capacity: 360, currentFill: 84, zone: "South Zone", lastCollection: "2026-06-25", status: "Critical", daysUntilFull: 0.6, trend: "fast" },
  { id: "BIN-202", locationName: "Valencia St Food Hub", lat: 37.7562, lng: -122.4212, capacity: 300, currentFill: 72, zone: "South Zone", lastCollection: "2026-06-26", status: "Warning", daysUntilFull: 1.4, trend: "steady" },
  { id: "BIN-203", locationName: "General Hospital Plaza", lat: 37.7551, lng: -122.4082, capacity: 500, currentFill: 30, zone: "South Zone", lastCollection: "2026-06-27", status: "Normal", daysUntilFull: 5.2, trend: "slow" },
  { id: "BIN-204", locationName: "Castro Theater Corner", lat: 37.7621, lng: -122.4350, capacity: 240, currentFill: 60, zone: "South Zone", lastCollection: "2026-06-26", status: "Normal", daysUntilFull: 2.1, trend: "steady" },
  { id: "BIN-205", locationName: "Noe Valley Town Square", lat: 37.7511, lng: -122.4339, capacity: 300, currentFill: 18, zone: "South Zone", lastCollection: "2026-06-28", status: "Normal", daysUntilFull: 6.8, trend: "slow" },

  { id: "BIN-301", locationName: "Embarcadero Ferry Pier", lat: 37.7955, lng: -122.3937, capacity: 500, currentFill: 95, zone: "East Zone", lastCollection: "2026-06-24", status: "Critical", daysUntilFull: 0.1, trend: "fast" },
  { id: "BIN-302", locationName: "Oracle Park Gate A", lat: 37.7786, lng: -122.3892, capacity: 600, currentFill: 81, zone: "East Zone", lastCollection: "2026-06-25", status: "Critical", daysUntilFull: 0.5, trend: "fast" },
  { id: "BIN-303", locationName: "Pier 39 Sea Lion View", lat: 37.8087, lng: -122.4098, capacity: 500, currentFill: 77, zone: "East Zone", lastCollection: "2026-06-26", status: "Warning", daysUntilFull: 1.2, trend: "steady" },
  { id: "BIN-304", locationName: "Fishermans Wharf Seafood Market", lat: 37.8080, lng: -122.4177, capacity: 360, currentFill: 52, zone: "East Zone", lastCollection: "2026-06-26", status: "Normal", daysUntilFull: 2.9, trend: "steady" },
  { id: "BIN-305", locationName: "Telegraph Hill Juniper St", lat: 37.8024, lng: -122.4058, capacity: 240, currentFill: 25, zone: "East Zone", lastCollection: "2026-06-27", status: "Normal", daysUntilFull: 4.6, trend: "slow" },

  { id: "BIN-401", locationName: "Golden Gate Park Concourse", lat: 37.7694, lng: -122.4688, capacity: 500, currentFill: 89, zone: "West Zone", lastCollection: "2026-06-24", status: "Critical", daysUntilFull: 0.3, trend: "fast" },
  { id: "BIN-402", locationName: "Ocean Beach Bonfire Pit 1", lat: 37.7689, lng: -122.5115, capacity: 400, currentFill: 74, zone: "West Zone", lastCollection: "2026-06-25", status: "Warning", daysUntilFull: 1.3, trend: "steady" },
  { id: "BIN-403", locationName: "USF Campus Hill", lat: 37.7765, lng: -122.4497, capacity: 360, currentFill: 41, zone: "West Zone", lastCollection: "2026-06-27", status: "Normal", daysUntilFull: 3.8, trend: "slow" },
  { id: "BIN-404", locationName: "Richmond District 8th Ave", lat: 37.7821, lng: -122.4651, capacity: 300, currentFill: 63, zone: "West Zone", lastCollection: "2026-06-26", status: "Normal", daysUntilFull: 2.2, trend: "steady" },
  { id: "BIN-405", locationName: "Presidio Tunnel Tops", lat: 37.8010, lng: -122.4611, capacity: 450, currentFill: 12, zone: "West Zone", lastCollection: "2026-06-28", status: "Normal", daysUntilFull: 7.5, trend: "slow" }
];

const trendData = [
  { day: "Mon", fillRate: 48, collections: 12, overflowAlerts: 3 },
  { day: "Tue", fillRate: 62, collections: 15, overflowAlerts: 5 },
  { day: "Wed", fillRate: 75, collections: 18, overflowAlerts: 8 },
  { day: "Thu", fillRate: 68, collections: 14, overflowAlerts: 4 },
  { day: "Fri", fillRate: 84, collections: 22, overflowAlerts: 11 },
  { day: "Sat", fillRate: 91, collections: 28, overflowAlerts: 14 },
  { day: "Sun", fillRate: 70, collections: 16, overflowAlerts: 6 },
];

const zoneStats = [
  { name: "North Zone", bins: 5, avgFill: 73, critical: 2 },
  { name: "South Zone", bins: 5, avgFill: 53, critical: 1 },
  { name: "East Zone", bins: 5, avgFill: 66, critical: 2 },
  { name: "West Zone", bins: 5, avgFill: 56, critical: 1 },
];

export default function App() {
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [userRole, setUserRole] = useState("admin"); // admin | viewer
  const [username, setUsername] = useState("Officer Marcus (Municipal Admin)");
  
  // App navigation state
  const [activeTab, setActiveTab] = useState("dashboard");
  const [bins, setBins] = useState(initialBins);
  const [selectedZone, setSelectedZone] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBin, setSelectedBin] = useState(null);
  
  // Route optimization state
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizedRoute, setOptimizedRoute] = useState(null);
  
  // Dialogs
  const [isAddBinOpen, setIsAddBinOpen] = useState(false);
  const [isCsvUploadOpen, setIsCsvUploadOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  
  // Form state for new bin
  const [newBin, setNewBin] = useState({
    id: `BIN-${Math.floor(100 + Math.random() * 900)}`,
    locationName: "",
    capacity: 300,
    currentFill: 20,
    zone: "North Zone",
    lat: 37.7750,
    lng: -122.4180
  });

  const [emailAlertStatus, setEmailAlertStatus] = useState(false);

  // Filtered bins
  const filteredBins = bins.filter(b => {
    const matchesZone = selectedZone === "All" || b.zone === selectedZone;
    const matchesSearch = b.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          b.locationName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesZone && matchesSearch;
  });

  // Critical bins (>75% fill)
  const criticalBins = bins.filter(b => b.currentFill >= 75);

  const handleRunMLPrediction = () => {
    toast.loading("Running Random Forest Fill-Level Forecasting Model...", { id: "ml-run" });
    setTimeout(() => {
      // simulate slight random drift in predictions
      setBins(prev => prev.map(b => {
        const drift = Math.floor(Math.random() * 7) - 3;
        const newFill = Math.min(100, Math.max(5, b.currentFill + drift));
        let status = "Normal";
        if (newFill >= 75) status = "Critical";
        else if (newFill >= 55) status = "Warning";
        
        const days = Math.max(0.1, ((100 - newFill) / 25).toFixed(1));
        return { ...b, currentFill: newFill, status, daysUntilFull: parseFloat(days) };
      }));
      toast.success("ML Model successfully updated! Random Forest generated 20 new fill predictions.", { id: "ml-run" });
    }, 1200);
  };

  const handleGenerateRoute = () => {
    setIsOptimizing(true);
    toast.loading("Calculating Traveling Salesman / Genetic Algorithm Optimized Route...", { id: "route-run" });
    setTimeout(() => {
      setIsOptimizing(false);
      const topCritical = criticalBins.slice(0, 6);
      setOptimizedRoute({
        bins: topCritical,
        totalDistanceKm: 14.2,
        estimatedTimeMins: 48,
        fuelSavedLitres: 6.8,
        co2SavedKg: 18.5,
        efficiencyGain: "34.6%"
      });
      toast.success("Optimal collection route generated! 34.6% efficiency gain calculated.", { id: "route-run" });
    }, 1500);
  };

  const handleCollectBin = (id) => {
    setBins(prev => prev.map(b => {
      if (b.id === id) {
        return {
          ...b,
          currentFill: Math.floor(Math.random() * 15) + 5,
          status: "Normal",
          lastCollection: new Date().toISOString().split('T')[0],
          daysUntilFull: 5.0
        };
      }
      return b;
    }));
    toast.success(`Bin ${id} marked as Collected & Emptied! Reset to 10% fill.`);
  };

  const handleAddBinSubmit = (e) => {
    e.preventDefault();
    if (!newBin.locationName) {
      toast.error("Please enter location name");
      return;
    }
    const status = newBin.currentFill >= 75 ? "Critical" : newBin.currentFill >= 55 ? "Warning" : "Normal";
    const created = {
      ...newBin,
      status,
      daysUntilFull: parseFloat(((100 - newBin.currentFill) / 25).toFixed(1)),
      lastCollection: "2026-06-28",
      trend: "steady"
    };
    setBins([created, ...bins]);
    setIsAddBinOpen(false);
    toast.success(`New IoT Bin ${newBin.id} added successfully to ${newBin.zone}!`);
    setNewBin({
      id: `BIN-${Math.floor(100 + Math.random() * 900)}`,
      locationName: "",
      capacity: 300,
      currentFill: 20,
      zone: "North Zone",
      lat: 37.7750,
      lng: -122.4180
    });
  };

  const handleCsvUploadSim = (e) => {
    e.preventDefault();
    setIsCsvUploadOpen(false);
    toast.loading("Parsing CSV file & ingesting 24 historical fill records...", { id: "csv" });
    setTimeout(() => {
      toast.success("CSV Upload & Ingestion Successful! 24 telemetry rows imported into MySQL DB.");
    }, 1200);
  };

  const handleSendEmailAlerts = () => {
    setEmailAlertStatus(true);
    toast.success(`Automated Email Dispatch sent to 4 Zone Supervisors for ${criticalBins.length} critical bins!`);
  };

  const handleLogin = (role) => {
    setUserRole(role);
    if (role === 'admin') {
      setUsername("Officer Marcus (Municipal Admin)");
    } else {
      setUsername("Inspector Sarah (Zone Viewer)");
    }
    setIsAuthenticated(true);
    toast.success(`Logged in successfully as ${role === 'admin' ? 'Admin' : 'Viewer'}`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-black">
      <Toaster position="top-right" richColors />

      {/* Top Navbar */}
      <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-900/40">
            <Trash2 className="h-5 w-5 text-black font-bold" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              EcoSync <span className="text-xs uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">ML Ops</span>
            </h1>
            <p className="text-xs text-slate-400">Smart Municipal Waste & Route Optimization Suite</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center bg-slate-950/80 px-3 py-1.5 rounded-lg border border-slate-800 text-xs text-slate-300 gap-3">
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span> DB: Connected</span>
            <span className="text-slate-600">|</span>
            <span className="flex items-center gap-1.5"><Cpu className="h-3.5 w-3.5 text-teal-400" /> Model: Random Forest v2.4</span>
          </div>

          <div className="flex items-center gap-3 pl-2 border-l border-slate-800">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-semibold text-slate-200" data-testid="logged-in-username">{username}</p>
              <p className="text-[10px] uppercase tracking-wider text-emerald-400 font-medium">{userRole}</p>
            </div>
            
            <DropdownMenuDemo 
              userRole={userRole} 
              onRoleChange={(r) => handleLogin(r)} 
              onLogout={() => setIsAuthenticated(false)} 
            />
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-slate-900/70 border-slate-800 hover:border-slate-700 transition-all shadow-md">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs uppercase font-semibold text-slate-400 tracking-wider">Total Active Bins</CardTitle>
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400"><Trash2 className="h-4 w-4" /></div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-extrabold text-white" data-testid="total-bins-count">{bins.length}</div>
              <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" /> 100% Sensor telemetry active
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/70 border-slate-800 hover:border-slate-700 transition-all shadow-md">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs uppercase font-semibold text-slate-400 tracking-wider">Critical Priority Bins</CardTitle>
              <div className="p-2 rounded-lg bg-rose-500/10 text-rose-400"><ShieldAlert className="h-4 w-4" /></div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-extrabold text-rose-400" data-testid="critical-bins-count">{criticalBins.length}</div>
              <p className="text-xs text-rose-300 mt-1 flex items-center gap-1">
                <AlertTriangle className="h-3 w-3" /> Fill level &gt; 75% requiring pickup
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/70 border-slate-800 hover:border-slate-700 transition-all shadow-md">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs uppercase font-semibold text-slate-400 tracking-wider">Route Optimization</CardTitle>
              <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400"><Navigation className="h-4 w-4" /></div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-extrabold text-sky-400">
                {optimizedRoute ? `${optimizedRoute.efficiencyGain}` : "Ready"}
              </div>
              <p className="text-xs text-sky-300 mt-1">
                {optimizedRoute ? `${optimizedRoute.estimatedTimeMins} mins collection time` : "Click optimize in Route tab"}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/70 border-slate-800 hover:border-slate-700 transition-all shadow-md">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs uppercase font-semibold text-slate-400 tracking-wider">ML Prediction Model</CardTitle>
              <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400"><Cpu className="h-4 w-4" /></div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-extrabold text-teal-300">94.8%</div>
              <p className="text-xs text-teal-400 mt-1">Random Forest R² Accuracy score</p>
            </CardContent>
          </Card>
        </div>

        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/80 p-2 rounded-xl border border-slate-800">
            <TabsList className="bg-slate-950 border border-slate-800">
              <TabsTrigger value="dashboard" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-black font-semibold text-xs gap-2" data-testid="tab-dashboard">
                <MapPin className="h-3.5 w-3.5" /> City Live Map
              </TabsTrigger>
              <TabsTrigger value="bins" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-black font-semibold text-xs gap-2" data-testid="tab-bins">
                <FileSpreadsheet className="h-3.5 w-3.5" /> Bin Database & CSV
              </TabsTrigger>
              <TabsTrigger value="ml" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-black font-semibold text-xs gap-2" data-testid="tab-ml">
                <TrendingUp className="h-3.5 w-3.5" /> ML Fill Forecasting
              </TabsTrigger>
              <TabsTrigger value="route" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-black font-semibold text-xs gap-2" data-testid="tab-route">
                <Navigation className="h-3.5 w-3.5" /> Route Optimization
              </TabsTrigger>
              <TabsTrigger value="reports" className="data-[state=active]:bg-emerald-500 data-[state=active]:text-black font-semibold text-xs gap-2" data-testid="tab-reports">
                <BarChart3 className="h-3.5 w-3.5" /> Analytics & Reports
              </TabsTrigger>
            </TabsList>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Button 
                onClick={handleRunMLPrediction} 
                variant="outline" 
                size="sm" 
                className="bg-slate-950 border-slate-700 text-teal-400 hover:bg-slate-800 text-xs gap-1.5"
                data-testid="run-ml-btn"
              >
                <RefreshCw className="h-3.5 w-3.5" /> Retrain ML
              </Button>
              {userRole === 'admin' && (
                <Button 
                  onClick={() => setIsAddBinOpen(true)} 
                  size="sm" 
                  className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs gap-1.5"
                  data-testid="add-bin-btn"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Bin
                </Button>
              )}
            </div>
          </div>

          {/* TAB 1: DASHBOARD / LIVE MAP */}
          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Interactive City Map Simulation */}
              <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 pointer-events-none opacity-10">
                  <MapPin className="h-48 w-48 text-emerald-400" />
                </div>
                <div className="flex items-center justify-between mb-4 z-10">
                  <div>
                    <h2 className="text-base font-bold text-white flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-emerald-400" /> City Municipal Operations Map (San Francisco Grid)
                    </h2>
                    <p className="text-xs text-slate-400">Click any bin marker for telemetry, sensor ID, and action trigger</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1 text-[11px] bg-rose-500/10 text-rose-400 px-2 py-1 rounded border border-rose-500/20"><span className="h-2 w-2 rounded-full bg-rose-500 animate-ping"></span> Critical (&gt;75%)</span>
                    <span className="flex items-center gap-1 text-[11px] bg-amber-500/10 text-amber-400 px-2 py-1 rounded border border-amber-500/20">Warning (55-74%)</span>
                    <span className="flex items-center gap-1 text-[11px] bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded border border-emerald-500/20">Normal (&lt;55%)</span>
                  </div>
                </div>

                {/* Simulated Leaflet Map Grid */}
                <div className="bg-slate-950/90 rounded-lg border border-slate-800 h-[420px] relative p-6 flex flex-col justify-between overflow-hidden">
                  {/* Map background grid lines */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30"></div>
                  
                  {/* Zone markers map representation */}
                  <div className="absolute top-6 left-6 text-xs text-slate-500 font-mono">NORTH ZONE (Downtown / Marina)</div>
                  <div className="absolute top-6 right-6 text-xs text-slate-500 font-mono">EAST ZONE (Embarcadero / Port)</div>
                  <div className="absolute bottom-6 left-6 text-xs text-slate-500 font-mono">SOUTH ZONE (Mission / Hospital)</div>
                  <div className="absolute bottom-6 right-6 text-xs text-slate-500 font-mono">WEST ZONE (Golden Gate / Park)</div>

                  {/* Scatter Bins */}
                  <div className="relative z-10 grid grid-cols-5 gap-4 h-full items-center justify-items-center py-6">
                    {bins.slice(0, 15).map((b, idx) => {
                      const isCritical = b.currentFill >= 75;
                      const isWarning = b.currentFill >= 55 && b.currentFill < 75;
                      return (
                        <button
                          key={b.id}
                          onClick={() => setSelectedBin(b)}
                          className={`group relative p-2.5 rounded-xl border transition-all transform hover:scale-110 flex flex-col items-center justify-center ${
                            isCritical ? 'bg-rose-950/80 border-rose-500 text-rose-300 shadow-lg shadow-rose-900/50 animate-pulse' :
                            isWarning ? 'bg-amber-950/80 border-amber-500 text-amber-300' :
                            'bg-emerald-950/80 border-emerald-500/60 text-emerald-300'
                          }`}
                          data-testid={`map-bin-node-${b.id}`}
                        >
                          <Trash2 className="h-5 w-5 mb-1" />
                          <span className="text-[10px] font-bold font-mono">{b.id}</span>
                          <span className="text-[9px] opacity-80">{b.currentFill}%</span>

                          {/* Hover Card preview */}
                          <div className="absolute bottom-full mb-2 hidden group-hover:block z-50 w-48 bg-slate-900 border border-slate-700 text-white p-2.5 rounded-lg shadow-2xl text-left text-xs pointer-events-none">
                            <p className="font-bold text-emerald-400">{b.id}</p>
                            <p className="text-[11px] text-slate-300 truncate">{b.locationName}</p>
                            <p className="mt-1">Fill: <span className="font-semibold">{b.currentFill}%</span></p>
                            <p>Status: <span className={isCritical ? 'text-rose-400 font-bold' : 'text-emerald-400'}>{b.status}</span></p>
                            <p className="text-[10px] text-slate-400 mt-1">Est. full in: {b.daysUntilFull} days</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-900/80 px-4 py-2 rounded-lg border border-slate-800 z-10">
                    <span className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400"></span> Leaflet GIS Engine Ready (Lat: 37.7749, Lng: -122.4194)
                    </span>
                    <span>Showing 15 active telemetry nodes</span>
                  </div>
                </div>
              </div>

              {/* Priority Alerts & Quick Actions */}
              <div className="space-y-6">
                <Card className="bg-slate-900/80 border-slate-800 shadow-lg">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-bold text-white flex items-center justify-between">
                      <span className="flex items-center gap-2"><Bell className="h-4 w-4 text-rose-400" /> Priority Collection Alerts</span>
                      <Badge variant="destructive" className="bg-rose-500/20 text-rose-400 border-rose-500/30">{criticalBins.length} Urgent</Badge>
                    </CardTitle>
                    <CardDescription className="text-xs text-slate-400">Bins exceeding 75% capacity threshold</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3 max-h-[320px] overflow-y-auto pr-1">
                    {criticalBins.length === 0 ? (
                      <p className="text-xs text-slate-500 text-center py-6">No critical bins right now. City is clean!</p>
                    ) : (
                      criticalBins.map(b => (
                        <div key={b.id} className="p-3 rounded-lg bg-slate-950/70 border border-rose-500/30 flex items-center justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-xs text-rose-400">{b.id}</span>
                              <span className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">{b.zone}</span>
                            </div>
                            <p className="text-xs text-slate-300 truncate max-w-[180px] mt-0.5">{b.locationName}</p>
                            <p className="text-[10px] text-slate-400 mt-1">Fill: <strong className="text-white">{b.currentFill}%</strong> • Full in {b.daysUntilFull}d</p>
                          </div>
                          <Button 
                            onClick={() => handleCollectBin(b.id)}
                            size="sm" 
                            className="bg-rose-500 hover:bg-rose-400 text-black font-semibold text-xs h-8 px-3"
                            data-testid={`collect-btn-${b.id}`}
                          >
                            Collect
                          </Button>
                        </div>
                      ))
                    )}
                  </CardContent>
                  <CardFooter className="pt-0">
                    <Button 
                      onClick={handleSendEmailAlerts} 
                      variant="outline" 
                      className="w-full bg-slate-950 border-slate-700 text-slate-200 hover:bg-slate-800 text-xs gap-2"
                      data-testid="send-email-alerts-btn"
                    >
                      <Mail className="h-3.5 w-3.5 text-emerald-400" /> Dispatch Zone Email Alerts
                    </Button>
                  </CardFooter>
                </Card>

                {/* Zone Breakdown Mini Card */}
                <Card className="bg-slate-900/80 border-slate-800 shadow-lg">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                      <Layers className="h-3.5 w-3.5 text-teal-400" /> Municipal Zones Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2.5">
                    {zoneStats.map(z => (
                      <div key={z.name} className="flex items-center justify-between text-xs p-2 rounded bg-slate-950/60 border border-slate-800">
                        <div>
                          <p className="font-semibold text-slate-200">{z.name}</p>
                          <p className="text-[10px] text-slate-400">{z.bins} Bins Installed</p>
                        </div>
                        <div className="text-right">
                          <p className="font-mono text-emerald-400">{z.avgFill}% avg</p>
                          <p className="text-[10px] text-rose-400">{z.critical} critical</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

            </div>

            {/* Selected Bin Details Dialog Modal */}
            {selectedBin && (
              <Dialog open={!!selectedBin} onOpenChange={() => setSelectedBin(null)}>
                <DialogContent className="bg-slate-900 border-slate-800 text-slate-100 sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-emerald-400">
                      <Trash2 className="h-5 w-5" /> IoT Bin Telemetry: {selectedBin.id}
                    </DialogTitle>
                    <DialogDescription className="text-slate-400">
                      Detailed status report generated by ML prediction engine.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-2 text-xs">
                    <div className="grid grid-cols-2 gap-3 bg-slate-950 p-3 rounded-lg border border-slate-800">
                      <div>
                        <span className="text-slate-500 block">Location Name</span>
                        <strong className="text-white text-sm">{selectedBin.locationName}</strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Municipal Zone</span>
                        <strong className="text-white text-sm">{selectedBin.zone}</strong>
                      </div>
                      <div>
                        <span className="text-slate-500 block">GPS Coordinates</span>
                        <span className="font-mono text-slate-300">{selectedBin.lat}, {selectedBin.lng}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Total Capacity</span>
                        <span className="font-mono text-slate-300">{selectedBin.capacity} Liters</span>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Current Fill Level</span>
                        <span className="font-bold text-white">{selectedBin.currentFill}%</span>
                      </div>
                      <Progress value={selectedBin.currentFill} className="h-2.5 bg-slate-800" />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                        <span className="text-slate-500 block">ML Predicted Full In</span>
                        <span className="text-lg font-bold text-teal-400">{selectedBin.daysUntilFull} Days</span>
                      </div>
                      <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                        <span className="text-slate-500 block">Last Collection Date</span>
                        <span className="text-sm font-semibold text-slate-200">{selectedBin.lastCollection}</span>
                      </div>
                    </div>
                  </div>
                  <DialogFooter className="flex gap-2">
                    <Button 
                      variant="outline" 
                      onClick={() => setSelectedBin(null)}
                      className="bg-slate-950 border-slate-700 text-slate-300 text-xs"
                    >
                      Close
                    </Button>
                    <Button 
                      onClick={() => {
                        handleCollectBin(selectedBin.id);
                        setSelectedBin(null);
                      }}
                      className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs"
                    >
                      Mark as Emptied / Collected
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            )}
          </TabsContent>

          {/* TAB 2: BIN DATA MANAGEMENT & CSV UPLOAD */}
          <TabsContent value="bins" className="space-y-6">
            <Card className="bg-slate-900/80 border-slate-800 shadow-lg">
              <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <CardTitle className="text-base font-bold text-white flex items-center gap-2">
                      <FileSpreadsheet className="h-4 w-4 text-emerald-400" /> Municipal Waste Bins Database & CSV Management
                    </CardTitle>
                    <CardDescription className="text-xs text-slate-400">
                      MySQL database records with live fill telemetry and zone filters
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <Button 
                      onClick={() => setIsCsvUploadOpen(true)}
                      variant="outline" 
                      className="bg-slate-950 border-slate-700 text-slate-200 hover:bg-slate-800 text-xs gap-1.5"
                      data-testid="upload-csv-btn"
                    >
                      <Upload className="h-3.5 w-3.5 text-emerald-400" /> Bulk CSV Upload
                    </Button>
                    {userRole === 'admin' && (
                      <Button 
                        onClick={() => setIsAddBinOpen(true)}
                        className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs gap-1.5"
                      >
                        <Plus className="h-3.5 w-3.5" /> Add New Bin
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Search & Filters bar */}
                <div className="flex flex-col sm:flex-row gap-3 justify-between items-center bg-slate-950/80 p-3 rounded-lg border border-slate-800">
                  <div className="relative w-full sm:w-72">
                    <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                    <Input 
                      placeholder="Search bin ID or location..." 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 bg-slate-900 border-slate-800 text-xs text-white"
                      data-testid="bin-search-input"
                    />
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
                    <span className="text-xs text-slate-400 flex items-center gap-1"><Filter className="h-3 w-3" /> Zone:</span>
                    {["All", "North Zone", "South Zone", "East Zone", "West Zone"].map(zone => (
                      <Button
                        key={zone}
                        variant={selectedZone === zone ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedZone(zone)}
                        className={`text-xs h-7 px-2.5 ${selectedZone === zone ? 'bg-emerald-500 text-black font-bold' : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'}`}
                        data-testid={`zone-filter-${zone.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {zone}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Bins Table */}
                <div className="rounded-lg border border-slate-800 overflow-hidden">
                  <Table>
                    <TableHeader className="bg-slate-950">
                      <TableRow className="border-slate-800">
                        <TableHead className="text-xs text-slate-400">Bin ID</TableHead>
                        <TableHead className="text-xs text-slate-400">Location Name</TableHead>
                        <TableHead className="text-xs text-slate-400">Zone</TableHead>
                        <TableHead className="text-xs text-slate-400">Fill %</TableHead>
                        <TableHead className="text-xs text-slate-400">Predicted Full</TableHead>
                        <TableHead className="text-xs text-slate-400">Status</TableHead>
                        <TableHead className="text-xs text-slate-400 text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredBins.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={7} className="text-center text-xs text-slate-500 py-8">
                            No bins found matching your search or zone filter.
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredBins.map(b => (
                          <TableRow key={b.id} className="border-slate-800 hover:bg-slate-950/50">
                            <TableCell className="font-mono font-bold text-xs text-emerald-400">{b.id}</TableCell>
                            <TableCell className="text-xs font-medium text-white">{b.locationName}</TableCell>
                            <TableCell className="text-xs text-slate-400">{b.zone}</TableCell>
                            <TableCell className="text-xs">
                              <div className="flex items-center gap-2">
                                <span className="font-mono font-bold">{b.currentFill}%</span>
                                <Progress value={b.currentFill} className="w-16 h-1.5 bg-slate-800" />
                              </div>
                            </TableCell>
                            <TableCell className="text-xs text-teal-400 font-mono">{b.daysUntilFull} days</TableCell>
                            <TableCell className="text-xs">
                              <Badge className={`text-[10px] font-semibold ${
                                b.status === 'Critical' ? 'bg-rose-500/20 text-rose-400 border-rose-500/30' :
                                b.status === 'Warning' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
                                'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                              }`}>
                                {b.status}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <Button 
                                onClick={() => handleCollectBin(b.id)}
                                size="sm" 
                                variant="outline"
                                className="bg-slate-950 border-slate-700 text-slate-300 hover:bg-emerald-500 hover:text-black text-xs h-7 px-2.5"
                                data-testid={`table-collect-btn-${b.id}`}
                              >
                                Empty Bin
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {/* CSV Upload Dialog */}
            <Dialog open={isCsvUploadOpen} onOpenChange={setIsCsvUploadOpen}>
              <DialogContent className="bg-slate-900 border-slate-800 text-slate-100 sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2 text-emerald-400">
                    <Upload className="h-5 w-5" /> Bulk CSV Ingestion
                  </DialogTitle>
                  <DialogDescription className="text-slate-400">
                    Upload municipal CSV file containing bin telemetry & historical records.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCsvUploadSim} className="space-y-4 py-2">
                  <div className="border-2 border-dashed border-slate-700 rounded-lg p-6 text-center hover:border-emerald-500 transition-all cursor-pointer bg-slate-950">
                    <FileSpreadsheet className="h-10 w-10 text-emerald-400 mx-auto mb-2" />
                    <p className="text-xs font-semibold text-white">Drag & drop your bin_telemetry.csv file here</p>
                    <p className="text-[10px] text-slate-400 mt-1">Supports CSV, XLSX up to 25MB with MySQL bulk mapper</p>
                    <Input type="file" accept=".csv" className="hidden" id="csv-file-input" />
                    <Button type="button" variant="outline" size="sm" className="mt-3 bg-slate-900 border-slate-700 text-xs text-slate-300">
                      Browse Files
                    </Button>
                  </div>
                  <div className="text-[11px] text-slate-400 bg-slate-950 p-3 rounded border border-slate-800">
                    <p className="font-bold text-slate-300 mb-1">Expected CSV Headers:</p>
                    <code className="text-emerald-400 font-mono text-[10px]">bin_id, location_name, capacity, current_fill, zone, lat, lng</code>
                  </div>
                  <DialogFooter>
                    <Button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs" data-testid="confirm-csv-upload-btn">
                      Ingest CSV Data into MySQL DB
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>

            {/* Add New Bin Dialog */}
            <Dialog open={isAddBinOpen} onOpenChange={setIsAddBinOpen}>
              <DialogContent className="bg-slate-900 border-slate-800 text-slate-100 sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2 text-emerald-400">
                    <Plus className="h-5 w-5" /> Register New Municipal Waste Bin
                  </DialogTitle>
                  <DialogDescription className="text-slate-400">
                    Deploy IoT sensor node with GPS coordinates and capacity.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAddBinSubmit} className="space-y-3 py-2 text-xs">
                  <div>
                    <label className="text-slate-400 block mb-1 font-medium">Bin ID / Serial</label>
                    <Input 
                      value={newBin.id} 
                      onChange={e => setNewBin({...newBin, id: e.target.value})}
                      className="bg-slate-950 border-slate-800 text-white" 
                      required 
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1 font-medium">Location Name / Address</label>
                    <Input 
                      placeholder="e.g. Civic Center Plaza" 
                      value={newBin.locationName} 
                      onChange={e => setNewBin({...newBin, locationName: e.target.value})}
                      className="bg-slate-950 border-slate-800 text-white" 
                      required 
                      data-testid="new-bin-location-input"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-slate-400 block mb-1 font-medium">Zone</label>
                      <select 
                        value={newBin.zone} 
                        onChange={e => setNewBin({...newBin, zone: e.target.value})}
                        className="w-full bg-slate-950 border border-slate-800 rounded-md p-2 text-white"
                      >
                        <option value="North Zone">North Zone</option>
                        <option value="South Zone">South Zone</option>
                        <option value="East Zone">East Zone</option>
                        <option value="West Zone">West Zone</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1 font-medium">Capacity (Liters)</label>
                      <input 
                        type="number"
                        value={newBin.capacity} 
                        onChange={e => setNewBin({...newBin, capacity: parseInt(e.target.value)})}
                        className="w-full bg-slate-950 border border-slate-800 rounded-md p-2 text-white font-mono" 
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1 font-medium">Initial Fill Level (%)</label>
                    <div className="flex items-center gap-3">
                      <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        value={newBin.currentFill} 
                        onChange={e => setNewBin({...newBin, currentFill: parseInt(e.target.value)})}
                        className="w-full accent-emerald-500" 
                      />
                      <span className="font-mono font-bold text-emerald-400 w-12 text-right">{newBin.currentFill}%</span>
                    </div>
                  </div>
                  <DialogFooter className="pt-3">
                    <Button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs" data-testid="save-new-bin-btn">
                      Save & Register IoT Bin
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </TabsContent>

          {/* TAB 3: ML FILL-LEVEL PREDICTION */}
          <TabsContent value="ml" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* ML Model Overview Card */}
              <Card className="bg-slate-900/80 border-slate-800 shadow-lg lg:col-span-1">
                <CardHeader>
                  <CardTitle className="text-base font-bold text-white flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-teal-400" /> Random Forest Regressor
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-400">
                    scikit-learn machine learning engine analyzing historical fill rates and weather/traffic covariates
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-xs">
                  <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Model Algorithm</span>
                      <span className="font-mono text-white">RandomForestRegressor (n_estimators=150)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Training Dataset</span>
                      <span className="font-mono text-emerald-400">12,450 historical telemetry records</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Validation R² Score</span>
                      <span className="font-mono text-teal-400">0.948 (High Precision)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Mean Absolute Error</span>
                      <span className="font-mono text-white">3.2% Fill variance</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="font-semibold text-slate-200">Key Feature Importance Factors:</p>
                    <div className="space-y-1.5">
                      <div>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-slate-400">Historical Fill Velocity</span>
                          <span className="font-mono text-teal-400">42%</span>
                        </div>
                        <Progress value={42} className="h-1.5 bg-slate-800" />
                      </div>
                      <div>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-slate-400">Day of Week / Weekend Surge</span>
                          <span className="font-mono text-teal-400">28%</span>
                        </div>
                        <Progress value={28} className="h-1.5 bg-slate-800" />
                      </div>
                      <div>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-slate-400">Zone Population Density</span>
                          <span className="font-mono text-teal-400">18%</span>
                        </div>
                        <Progress value={18} className="h-1.5 bg-slate-800" />
                      </div>
                      <div>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-slate-400">Weather & Temperature</span>
                          <span className="font-mono text-teal-400">12%</span>
                        </div>
                        <Progress value={12} className="h-1.5 bg-slate-800" />
                      </div>
                    </div>
                  </div>

                  <Button 
                    onClick={handleRunMLPrediction} 
                    className="w-full bg-teal-500 hover:bg-teal-400 text-black font-bold text-xs gap-2"
                    data-testid="execute-ml-forecast-btn"
                  >
                    <RefreshCw className="h-3.5 w-3.5" /> Run Real-time ML Forecast
                  </Button>
                </CardContent>
              </Card>

              {/* Bins Prediction Rankings */}
              <Card className="bg-slate-900/80 border-slate-800 shadow-lg lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-base font-bold text-white flex items-center justify-between">
                    <span className="flex items-center gap-2"><TrendingUp className="h-4 w-4 text-emerald-400" /> ML Days-Until-Full Rankings</span>
                    <span className="text-xs text-slate-400">Sorted by urgency</span>
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-400">
                    Predictive maintenance schedule preventing municipal overflows
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg border border-slate-800 overflow-hidden max-h-[420px] overflow-y-auto">
                    <Table>
                      <TableHeader className="bg-slate-950">
                        <TableRow className="border-slate-800">
                          <TableHead className="text-xs text-slate-400">Rank & Bin</TableHead>
                          <TableHead className="text-xs text-slate-400">Location</TableHead>
                          <TableHead className="text-xs text-slate-400">Current Fill</TableHead>
                          <TableHead className="text-xs text-slate-400">Est. Time to 100%</TableHead>
                          <TableHead className="text-xs text-slate-400">Priority Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {[...bins].sort((a, b) => a.daysUntilFull - b.daysUntilFull).map((b, idx) => (
                          <TableRow key={b.id} className="border-slate-800 hover:bg-slate-950/50">
                            <TableCell className="font-mono text-xs font-bold text-emerald-400">
                              #{idx + 1} {b.id}
                            </TableCell>
                            <TableCell className="text-xs font-medium text-white">{b.locationName}</TableCell>
                            <TableCell className="text-xs font-mono">{b.currentFill}%</TableCell>
                            <TableCell className="text-xs font-mono font-bold text-teal-400">
                              {b.daysUntilFull} Days ({Math.round(b.daysUntilFull * 24)} hours)
                            </TableCell>
                            <TableCell className="text-xs">
                              <Badge className={`text-[10px] ${
                                b.daysUntilFull <= 0.5 ? 'bg-rose-500/20 text-rose-400 border-rose-500/30 font-bold' :
                                b.daysUntilFull <= 1.5 ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
                                'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                              }`}>
                                {b.daysUntilFull <= 0.5 ? 'URGENT DISPATCH' : b.daysUntilFull <= 1.5 ? 'Scheduled Soon' : 'Stable'}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>

            </div>
          </TabsContent>

          {/* TAB 4: ROUTE OPTIMIZATION */}
          <TabsContent value="route" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Route Generator Control Panel */}
              <Card className="bg-slate-900/80 border-slate-800 shadow-lg lg:col-span-1">
                <CardHeader>
                  <CardTitle className="text-base font-bold text-white flex items-center gap-2">
                    <Navigation className="h-4 w-4 text-sky-400" /> Route Optimizer Engine
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-400">
                    Traveling Salesman Problem (TSP) algorithm calculating shortest fuel-efficient collection path
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-xs">
                  <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 space-y-2.5">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Target Bins Threshold</span>
                      <span className="font-mono text-white">&gt; 75% Fill Level ({criticalBins.length} bins)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Fleet Depot Starting Point</span>
                      <span className="font-mono text-emerald-400">Central Municipal Garage (Bay 4)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Algorithm</span>
                      <span className="font-mono text-sky-400">Genetic TSP + GIS Dijkstra</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="font-semibold text-slate-200">Optimization Metrics:</p>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                        <span className="text-slate-400 text-[10px] block">Distance Saved</span>
                        <span className="text-base font-bold text-emerald-400 font-mono">14.2 km</span>
                      </div>
                      <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                        <span className="text-slate-400 text-[10px] block">Fuel Saved</span>
                        <span className="text-base font-bold text-teal-400 font-mono">6.8 Litres</span>
                      </div>
                      <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                        <span className="text-slate-400 text-[10px] block">CO₂ Reduction</span>
                        <span className="text-base font-bold text-sky-400 font-mono">18.5 kg</span>
                      </div>
                      <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                        <span className="text-slate-400 text-[10px] block">Time Efficiency</span>
                        <span className="text-base font-bold text-emerald-400 font-mono">34.6%</span>
                      </div>
                    </div>
                  </div>

                  <Button 
                    onClick={handleGenerateRoute} 
                    disabled={isOptimizing}
                    className="w-full bg-sky-500 hover:bg-sky-400 text-black font-bold text-xs gap-2 py-5"
                    data-testid="generate-optimized-route-btn"
                  >
                    <Play className="h-4 w-4 fill-current" /> {isOptimizing ? "Optimizing Route..." : "Generate Optimized Route"}
                  </Button>
                </CardContent>
              </Card>

              {/* Route Sequence & Interactive Map Display */}
              <Card className="bg-slate-900/80 border-slate-800 shadow-lg lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-base font-bold text-white flex items-center justify-between">
                    <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-emerald-400" /> Optimized Collection Sequence</span>
                    {optimizedRoute && <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">Ready for Truck Dispatch</Badge>}
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-400">
                    Sequential stop-by-stop route for municipal truck #TR-402
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {!optimizedRoute ? (
                    <div className="bg-slate-950/80 rounded-lg border border-slate-800 p-12 text-center space-y-3">
                      <Navigation className="h-12 w-12 text-slate-600 mx-auto animate-pulse" />
                      <p className="text-sm font-semibold text-slate-300">No optimized route generated yet.</p>
                      <p className="text-xs text-slate-500 max-w-md mx-auto">Click "Generate Optimized Route" on the left panel to calculate the shortest path for all critical bins requiring collection today.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 flex items-center justify-between text-xs">
                        <div>
                          <span className="text-slate-400 block">Assigned Fleet Truck</span>
                          <strong className="text-white text-sm">Truck #TR-402 (Compactor Unit)</strong>
                        </div>
                        <div>
                          <span className="text-slate-400 block">Total Est. Collection Time</span>
                          <strong className="text-teal-400 text-sm">{optimizedRoute.estimatedTimeMins} Minutes</strong>
                        </div>
                        <div>
                          <span className="text-slate-400 block">Stops Included</span>
                          <strong className="text-emerald-400 text-sm">{optimizedRoute.bins.length} Critical Bins</strong>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="font-semibold text-xs text-slate-300">Stop-by-Stop Navigation Sequence:</p>
                        <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
                          {optimizedRoute.bins.map((b, idx) => (
                            <div key={b.id} className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className="h-7 w-7 rounded-full bg-sky-500/20 text-sky-400 border border-sky-500/40 flex items-center justify-center font-mono font-bold text-xs">
                                  {idx + 1}
                                </div>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="font-bold text-xs text-white">{b.id}</span>
                                    <span className="text-[10px] text-slate-400">({b.zone})</span>
                                  </div>
                                  <p className="text-xs text-slate-300">{b.locationName}</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <span className="font-mono font-bold text-rose-400 text-xs">{b.currentFill}% Fill</span>
                                <span className="text-[10px] text-slate-400 block">Est. 4.2 km to next</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <Button 
                        onClick={() => toast.success("Route successfully dispatched to Truck #TR-402 onboard tablet terminal!")}
                        className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs"
                        data-testid="dispatch-driver-tablet-btn"
                      >
                        Dispatch Route to Driver Tablet
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

            </div>
          </TabsContent>

          {/* TAB 5: ANALYTICS & REPORTS */}
          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Fill Trends Chart */}
              <Card className="bg-slate-900/80 border-slate-800 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-sm font-bold text-white flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-emerald-400" /> Weekly Fill Rate & Overflow Trend
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-400">Average municipal bin fill percentage across past 7 days</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[285px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={trendData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                        <XAxis dataKey="day" stroke="#64748b" textAnchor="end" fontSize={11} />
                        <YAxis stroke="#64748b" fontSize={11} />
                        <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "8px", fontSize: "12px", color: "#fff" }} />
                        <Area type="monotone" dataKey="fillRate" stroke="#10b981" fillOpacity={1} fill="url(#colorFill)" name="Avg Fill %" />
                        <defs>
                          <linearGradient id="colorFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                          </linearGradient>
                        </defs>
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Collections by Zone Bar Chart */}
              <Card className="bg-slate-900/80 border-slate-800 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-sm font-bold text-white flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-teal-400" /> Municipal Zones Fill Comparison
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-400">Average current fill level breakdown by sector zone</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[285px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={zoneStats}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                        <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                        <YAxis stroke="#64748b" fontSize={11} />
                        <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "8px", fontSize: "12px", color: "#fff" }} />
                        <Bar dataKey="avgFill" fill="#2dd4bf" radius={[4, 4, 0, 0]} name="Avg Fill %" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

            </div>

            {/* Export Reports Card */}
            <Card className="bg-slate-900/80 border-slate-800 shadow-lg">
              <CardHeader>
                <CardTitle className="text-base font-bold text-white flex items-center gap-2">
                  <Download className="h-4 w-4 text-emerald-400" /> Municipal Collection Reports Export
                </CardTitle>
                <CardDescription className="text-xs text-slate-400">
                  Export official compliance and efficiency reports as CSV or PDF format for city council presentation
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-slate-950 p-4 rounded-lg border border-slate-800">
                <div>
                  <p className="font-semibold text-xs text-slate-200">EcoSync Municipal Waste Audit Summary - June 2026</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Includes 20 active bins, ML prediction logs, fuel savings, and driver collection timestamps.</p>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <Button 
                    onClick={() => {
                      toast.loading("Generating CSV Report...", { id: "csv-export" });
                      setTimeout(() => toast.success("ecosync_collection_report_june2026.csv downloaded successfully!", { id: "csv-export" }), 1000);
                    }}
                    variant="outline" 
                    className="bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800 text-xs gap-2"
                    data-testid="export-csv-report-btn"
                  >
                    <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-400" /> Export CSV
                  </Button>
                  <Button 
                    onClick={() => {
                      toast.loading("Rendering PDF Report with Charts...", { id: "pdf-export" });
                      setTimeout(() => toast.success("EcoSync_Municipal_Audit_Report.pdf generated & downloaded!", { id: "pdf-export" }), 1200);
                    }}
                    className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs gap-2"
                    data-testid="export-pdf-report-btn"
                  >
                    <Download className="h-3.5 w-3.5" /> Download PDF Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

        </Tabs>
      </div>
    </div>
  );
}

// Helper Dropdown Menu Component
function DropdownMenuDemo({ userRole, onRoleChange, onLogout }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <Button 
        variant="outline" 
        size="sm" 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800 text-xs gap-1.5"
        data-testid="user-role-dropdown-btn"
      >
        <ShieldAlert className="h-3.5 w-3.5 text-emerald-400" /> Role: {userRole}
      </Button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-slate-900 border border-slate-700 rounded-lg shadow-2xl py-1 z-50 text-xs">
          <div className="px-3 py-2 border-b border-slate-800 text-slate-400 font-mono text-[10px]">
            Switch User Role (JWT)
          </div>
          <button 
            onClick={() => { onRoleChange('admin'); setIsOpen(false); }}
            className={`w-full text-left px-3 py-2 hover:bg-slate-800 flex items-center justify-between ${userRole === 'admin' ? 'text-emerald-400 font-bold' : 'text-slate-300'}`}
            data-testid="role-admin-option"
          >
            <span>Municipal Admin</span>
            {userRole === 'admin' && <Check className="h-3.5 w-3.5" />}
          </button>
          <button 
            onClick={() => { onRoleChange('viewer'); setIsOpen(false); }}
            className={`w-full text-left px-3 py-2 hover:bg-slate-800 flex items-center justify-between ${userRole === 'viewer' ? 'text-emerald-400 font-bold' : 'text-slate-300'}`}
            data-testid="role-viewer-option"
          >
            <span>Zone Viewer / Inspector</span>
            {userRole === 'viewer' && <Check className="h-3.5 w-3.5" />}
          </button>
        </div>
      )}
    </div>
  );
}
