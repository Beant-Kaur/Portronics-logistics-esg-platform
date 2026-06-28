import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Truck,
  Package,
  Warehouse,
  MapPin,
  Leaf,
  Calculator,
  Brain,
  BarChart3,
  Info,
  Bell,
  Search,
  Settings,
  User,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle,
  AlertTriangle,
  Zap,
  Target,
  Globe,
  Shield,
  Clock,
  DollarSign,
  Box,
  Map,
  Filter,
  Download,
  RefreshCw,
  Menu,
  X,
  Star,
  Award,
  Activity,
  PieChart,
  LineChart,
  BarChart2,
  Layers,
  GitBranch,
  Cpu,
  Sparkles,
  Lightbulb,
  Gauge,
  Wind,
  Droplets,
  Recycle,
  Factory,
  Radar as RadarIcon
} from 'lucide-react';
import {
  LineChart as RechartsLineChart,
  Line,
  BarChart as RechartsBarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';

// ============================================
// MOCK DATA
// ============================================

const executiveData = {
  totalShipments: 45678,
  monthlyLogisticsCost: 2847500,
  transportationCostPerShipment: 62.35,
  onTimeDelivery: 94.7,
  totalSavings: 487200,
  carbonEmissions: 1247.8,
  esgScore: 87.3,
  activeWarehouses: 12,
  activeCourierPartners: 8,
  aiRiskAlerts: 3,
  supplyChainHealthIndex: 92.4
};

const courierPerformanceData = [
  { name: 'Delhivery', cost: 58.2, deliveryTime: 2.3, slaCompliance: 96.5, damageRate: 0.8, rto: 2.1, satisfaction: 4.6, volume: 12450, delay: 3.5, ranking: 1 },
  { name: 'Blue Dart', cost: 72.5, deliveryTime: 1.8, slaCompliance: 98.2, damageRate: 0.5, rto: 1.8, satisfaction: 4.8, volume: 8920, delay: 1.8, ranking: 2 },
  { name: 'Ecom Express', cost: 45.8, deliveryTime: 3.2, slaCompliance: 91.3, damageRate: 1.2, rto: 3.5, satisfaction: 4.2, volume: 15680, delay: 8.7, ranking: 4 },
  { name: 'Xpressbees', cost: 52.3, deliveryTime: 2.8, slaCompliance: 93.7, damageRate: 0.9, rto: 2.8, satisfaction: 4.4, volume: 11230, delay: 6.3, ranking: 3 },
  { name: 'Shadowfax', cost: 48.9, deliveryTime: 2.5, slaCompliance: 94.8, damageRate: 0.7, rto: 2.3, satisfaction: 4.5, volume: 9870, delay: 5.2, ranking: 5 },
  { name: 'DTDC', cost: 55.6, deliveryTime: 3.5, slaCompliance: 89.2, damageRate: 1.5, rto: 4.2, satisfaction: 4.0, volume: 7650, delay: 10.8, ranking: 7 },
  { name: 'FedEx', cost: 85.3, deliveryTime: 1.5, slaCompliance: 99.1, damageRate: 0.3, rto: 1.2, satisfaction: 4.9, volume: 4320, delay: 0.9, ranking: 6 },
  { name: 'DHL', cost: 92.1, deliveryTime: 1.3, slaCompliance: 99.5, damageRate: 0.2, rto: 0.8, satisfaction: 4.9, volume: 3180, delay: 0.5, ranking: 8 }
];

const transportationCostData = [
  { category: 'Metro Cities', delhivery: 58.2, bluedart: 72.5, ecom: 45.8, xpressbees: 52.3, optimized: 48.5 },
  { category: 'Tier 2', delhivery: 62.5, bluedart: 78.3, ecom: 52.1, xpressbees: 55.8, optimized: 51.2 },
  { category: 'Tier 3', delhivery: 68.9, bluedart: 85.2, ecom: 58.4, xpressbees: 61.5, optimized: 56.8 },
  { category: 'Remote', delhivery: 82.3, bluedart: 98.5, ecom: 72.1, xpressbees: 75.8, optimized: 68.5 },
  { category: 'North Zone', delhivery: 55.8, bluedart: 68.9, ecom: 48.2, xpressbees: 51.5, optimized: 47.2 },
  { category: 'South Zone', delhivery: 61.2, bluedart: 75.8, ecom: 52.8, xpressbees: 55.2, optimized: 50.5 },
  { category: 'East Zone', delhivery: 64.5, bluedart: 79.2, ecom: 55.1, xpressbees: 58.8, optimized: 53.2 },
  { category: 'West Zone', delhivery: 59.8, bluedart: 73.5, ecom: 51.2, xpressbees: 54.5, optimized: 49.8 }
];

const warehouseData = [
  { name: 'Delhi NCR', utilization: 87, inventory: 45680, dispatch: 2340, processingTime: 4.2, loadingEfficiency: 94, productivity: 91, bottlenecks: 2 },
  { name: 'Mumbai', utilization: 92, inventory: 52340, dispatch: 2890, processingTime: 3.8, loadingEfficiency: 96, productivity: 94, bottlenecks: 1 },
  { name: 'Bangalore', utilization: 78, inventory: 38920, dispatch: 1980, processingTime: 4.5, loadingEfficiency: 89, productivity: 86, bottlenecks: 3 },
  { name: 'Chennai', utilization: 85, inventory: 41250, dispatch: 2150, processingTime: 4.1, loadingEfficiency: 92, productivity: 89, bottlenecks: 2 },
  { name: 'Kolkata', utilization: 72, inventory: 28450, dispatch: 1450, processingTime: 5.2, loadingEfficiency: 84, productivity: 79, bottlenecks: 4 },
  { name: 'Hyderabad', utilization: 81, inventory: 35680, dispatch: 1820, processingTime: 4.3, loadingEfficiency: 90, productivity: 87, bottlenecks: 2 },
  { name: 'Pune', utilization: 89, inventory: 42150, dispatch: 2280, processingTime: 3.9, loadingEfficiency: 95, productivity: 92, bottlenecks: 1 },
  { name: 'Ahmedabad', utilization: 76, inventory: 31240, dispatch: 1620, processingTime: 4.6, loadingEfficiency: 87, productivity: 83, bottlenecks: 3 }
];

const esgData = {
  totalCarbonEmissions: 1247.8,
  emissionsByCourier: [
    { name: 'Delhivery', emissions: 312.5, percentage: 25 },
    { name: 'Blue Dart', emissions: 187.2, percentage: 15 },
    { name: 'Ecom Express', emissions: 374.3, percentage: 30 },
    { name: 'Xpressbees', emissions: 249.6, percentage: 20 },
    { name: 'Others', emissions: 124.2, percentage: 10 }
  ],
  sustainablePackaging: 67.8,
  routeOptimizationImpact: 23.5,
  shipmentConsolidationSavings: 18.9,
  paperlessLogistics: 89.2,
  recyclablePackaging: 72.4,
  esgTrend: [
    { month: 'Jan', score: 78.2, emissions: 1456 },
    { month: 'Feb', score: 79.8, emissions: 1423 },
    { month: 'Mar', score: 81.5, emissions: 1389 },
    { month: 'Apr', score: 83.2, emissions: 1342 },
    { month: 'May', score: 84.9, emissions: 1298 },
    { month: 'Jun', score: 86.1, emissions: 1267 },
    { month: 'Jul', score: 87.3, emissions: 1248 }
  ]
};

const aiRecommendations = [
  {
    id: 1,
    title: 'Shift 35% Metro Shipments to Delhivery',
    description: 'Based on historical performance analysis, shifting metro city shipments from Blue Dart to Delhivery will reduce costs while maintaining SLA.',
    financialSavings: 125000,
    co2Reduction: 87.5,
    complexity: 'Low',
    priority: 'High',
    confidence: 94,
    businessImpact: 8.7,
    esgImpact: 7.2
  },
  {
    id: 2,
    title: 'Consolidate Tier-2 Warehouse Dispatches',
    description: 'Combining shipments from Pune and Ahmedabad warehouses for overlapping PIN codes can reduce transportation costs by 18%.',
    financialSavings: 89000,
    co2Reduction: 124.3,
    complexity: 'Medium',
    priority: 'High',
    confidence: 89,
    businessImpact: 7.5,
    esgImpact: 8.9
  },
  {
    id: 3,
    title: 'Implement Sustainable Packaging for Electronics',
    description: 'Switching to 100% recyclable packaging for electronics category will improve ESG score by 4.2 points.',
    financialSavings: 34000,
    co2Reduction: 156.8,
    complexity: 'Medium',
    priority: 'Medium',
    confidence: 91,
    businessImpact: 5.2,
    esgImpact: 9.1
  },
  {
    id: 4,
    title: 'Optimize Kolkata Warehouse Allocation',
    description: 'Redistributing inventory from Kolkata to Hyderabad warehouse will reduce average delivery time by 1.2 days.',
    financialSavings: 67000,
    co2Reduction: 45.2,
    complexity: 'High',
    priority: 'Medium',
    confidence: 82,
    businessImpact: 6.8,
    esgImpact: 5.4
  },
  {
    id: 5,
    title: 'Reduce Empty Truck Miles by 22%',
    description: 'Implementing backhaul optimization for return logistics can significantly reduce fuel consumption and costs.',
    financialSavings: 156000,
    co2Reduction: 234.5,
    complexity: 'High',
    priority: 'High',
    confidence: 87,
    businessImpact: 9.2,
    esgImpact: 9.5
  }
];

const shipmentTrackingData = [
  { id: 'ORD-2024-001234', trackingNo: 'DLV892347561', status: 'In Transit', courier: 'Delhivery', origin: 'Delhi NCR', destination: 'Mumbai', eta: '2024-01-15', progress: 65, delay: false },
  { id: 'ORD-2024-001235', trackingNo: 'BD7823456123', status: 'Out for Delivery', courier: 'Blue Dart', origin: 'Mumbai', destination: 'Pune', eta: '2024-01-14', progress: 92, delay: false },
  { id: 'ORD-2024-001236', trackingNo: 'ECM456789123', status: 'Delayed', courier: 'Ecom Express', origin: 'Bangalore', destination: 'Chennai', eta: '2024-01-16', progress: 45, delay: true },
  { id: 'ORD-2024-001237', trackingNo: 'XPR234567891', status: 'Delivered', courier: 'Xpressbees', origin: 'Delhi NCR', destination: 'Jaipur', eta: '2024-01-13', progress: 100, delay: false },
  { id: 'ORD-2024-001238', trackingNo: 'SFX567891234', status: 'In Transit', courier: 'Shadowfax', origin: 'Hyderabad', destination: 'Bangalore', eta: '2024-01-15', progress: 58, delay: false },
  { id: 'ORD-2024-001239', trackingNo: 'DTD891234567', status: 'Processing', courier: 'DTDC', origin: 'Kolkata', destination: 'Guwahati', eta: '2024-01-17', progress: 15, delay: false },
  { id: 'ORD-2024-001240', trackingNo: 'FDX123456789', status: 'In Transit', courier: 'FedEx', origin: 'Mumbai', destination: 'Ahmedabad', eta: '2024-01-14', progress: 72, delay: false },
  { id: 'ORD-2024-001241', trackingNo: 'DHL987654321', status: 'Delivered', courier: 'DHL', origin: 'Delhi NCR', destination: 'Chandigarh', eta: '2024-01-12', progress: 100, delay: false }
];

const analyticsData = {
  paretoAnalysis: [
    { category: 'Electronics', shipments: 15680, cost: 892340, percentage: 34.3 },
    { category: 'Fashion', shipments: 12450, cost: 678920, percentage: 27.2 },
    { category: 'Home & Living', shipments: 8920, cost: 456780, percentage: 19.5 },
    { category: 'Beauty', shipments: 5340, cost: 298450, percentage: 11.7 },
    { category: 'Sports', shipments: 2180, cost: 134560, percentage: 4.7 },
    { category: 'Others', shipments: 1108, cost: 61230, percentage: 2.6 }
  ],
  abcAnalysis: [
    { item: 'SKU-001', category: 'A', value: 2345000, percentage: 45.2 },
    { item: 'SKU-002', category: 'A', value: 1892000, percentage: 36.5 },
    { item: 'SKU-003', category: 'A', value: 945000, percentage: 18.3 },
    { item: 'SKU-004', category: 'B', value: 456000, percentage: 8.8 },
    { item: 'SKU-005', category: 'B', value: 312000, percentage: 6.0 },
    { item: 'SKU-006', category: 'B', value: 234000, percentage: 4.5 },
    { item: 'SKU-007', category: 'C', value: 89000, percentage: 1.7 },
    { item: 'SKU-008', category: 'C', value: 45000, percentage: 0.9 }
  ],
  trendAnalysis: [
    { month: 'Jul', shipments: 38450, cost: 2345000, onTime: 92.3 },
    { month: 'Aug', shipments: 41230, cost: 2512000, onTime: 93.1 },
    { month: 'Sep', shipments: 39870, cost: 2423000, onTime: 91.8 },
    { month: 'Oct', shipments: 43560, cost: 2678000, onTime: 94.2 },
    { month: 'Nov', shipments: 47890, cost: 2934000, onTime: 95.1 },
    { month: 'Dec', shipments: 45678, cost: 2847500, onTime: 94.7 }
  ],
  forecastData: [
    { month: 'Jan', forecasted: 48500, actual: null },
    { month: 'Feb', forecasted: 51200, actual: null },
    { month: 'Mar', forecasted: 49800, actual: null },
    { month: 'Apr', forecasted: 52300, actual: null },
    { month: 'May', forecasted: 54100, actual: null },
    { month: 'Jun', forecasted: 56800, actual: null }
  ],
  riskHeatmap: [
    { risk: 'Courier Delays', probability: 'High', impact: 'High', score: 9 },
    { risk: 'Cost Overruns', probability: 'Medium', impact: 'High', score: 7 },
    { risk: 'Damage Claims', probability: 'Low', impact: 'Medium', score: 4 },
    { risk: 'RTO Increase', probability: 'Medium', impact: 'Medium', score: 5 },
    { risk: 'SLA Breach', probability: 'Medium', impact: 'High', score: 7 },
    { risk: 'Warehouse Bottleneck', probability: 'Low', impact: 'Medium', score: 3 }
  ]
};

const carbonSimulatorData = {
  baseline: { cost: 2847500, emissions: 1247.8, deliveryTime: 2.8, esgScore: 87.3 },
  scenarios: [
    { name: 'Courier Optimization', cost: 2654000, emissions: 1089.5, deliveryTime: 2.6, esgScore: 89.8, savings: 193500, emissionReduction: 158.3 },
    { name: 'Shipment Consolidation', cost: 2512000, emissions: 987.2, deliveryTime: 3.1, esgScore: 91.2, savings: 335500, emissionReduction: 260.6 },
    { name: 'Sustainable Packaging', cost: 2789000, emissions: 1045.6, deliveryTime: 2.8, esgScore: 92.5, savings: 58500, emissionReduction: 202.2 },
    { name: 'Warehouse Reallocation', cost: 2623000, emissions: 1123.4, deliveryTime: 2.4, esgScore: 88.9, savings: 224500, emissionReduction: 124.4 },
    { name: 'Combined Strategy', cost: 2298000, emissions: 856.3, deliveryTime: 2.7, esgScore: 95.2, savings: 549500, emissionReduction: 391.5 }
  ]
};

// ============================================
// UTILITY COMPONENTS
// ============================================

const Card: React.FC<{ children: React.ReactNode; className?: string; title?: string; icon?: React.ReactNode }> = ({ 
  children, className = '', title, icon 
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    className={`bg-white rounded-xl shadow-sm border border-gray-100 p-6 ${className}`}
  >
    {(title || icon) && (
      <div className="flex items-center gap-3 mb-4">
        {icon && <div className="text-orange-500">{icon}</div>}
        {title && <h3 className="text-lg font-semibold text-gray-900">{title}</h3>}
      </div>
    )}
    {children}
  </motion.div>
);

const StatCard: React.FC<{
  title: string;
  value: string | number;
  change?: number;
  icon: React.ReactNode;
  suffix?: string;
  prefix?: string;
}> = ({ title, value, change, icon, suffix = '', prefix = '' }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    whileHover={{ scale: 1.02 }}
    className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow"
  >
    <div className="flex items-center justify-between mb-3">
      <div className="p-2 bg-orange-50 rounded-lg text-orange-500">{icon}</div>
      {change !== undefined && (
        <div className={`flex items-center gap-1 text-sm font-medium ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
          {change >= 0 ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
          {Math.abs(change)}%
        </div>
      )}
    </div>
    <div className="text-2xl font-bold text-gray-900 mb-1">
      {prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}
    </div>
    <div className="text-sm text-gray-500">{title}</div>
  </motion.div>
);

const TwinOptimizationScore: React.FC<{ businessScore: number; esgScore: number }> = ({ businessScore, esgScore }) => {
  const overallScore = Math.round((businessScore + esgScore) / 2);
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white"
    >
      <div className="flex items-center gap-2 mb-4">
        <Sparkles size={20} />
        <h3 className="font-semibold">Twin Optimization Score™</h3>
      </div>
      <div className="flex items-center justify-between">
        <div className="text-center">
          <div className="text-4xl font-bold">{businessScore}</div>
          <div className="text-sm opacity-80">Business</div>
        </div>
        <div className="h-16 w-px bg-white/30"></div>
        <div className="text-center">
          <div className="text-4xl font-bold">{overallScore}</div>
          <div className="text-sm opacity-80">Overall</div>
        </div>
        <div className="h-16 w-px bg-white/30"></div>
        <div className="text-center">
          <div className="text-4xl font-bold">{esgScore}</div>
          <div className="text-sm opacity-80">ESG</div>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-white/20">
        <div className="flex justify-between text-sm">
          <span>Cost Efficiency</span>
          <span className="font-medium">{businessScore >= 85 ? 'Excellent' : businessScore >= 70 ? 'Good' : 'Needs Improvement'}</span>
        </div>
        <div className="flex justify-between text-sm mt-2">
          <span>Sustainability</span>
          <span className="font-medium">{esgScore >= 85 ? 'Excellent' : esgScore >= 70 ? 'Good' : 'Needs Improvement'}</span>
        </div>
      </div>
    </motion.div>
  );
};

const ProgressBar: React.FC<{ value: number; color?: string; height?: string }> = ({ 
  value, color = 'bg-orange-500', height = 'h-2' 
}) => (
  <div className={`w-full bg-gray-100 rounded-full ${height} overflow-hidden`}>
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: `${Math.min(100, value)}%` }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`${height} ${color} rounded-full`}
    />
  </div>
);

const Badge: React.FC<{ children: React.ReactNode; variant?: 'success' | 'warning' | 'error' | 'info' }> = ({ 
  children, variant = 'info' 
}) => {
  const variants = {
    success: 'bg-green-100 text-green-700',
    warning: 'bg-yellow-100 text-yellow-700',
    error: 'bg-red-100 text-red-700',
    info: 'bg-blue-100 text-blue-700'
  };
  
  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${variants[variant]}`}>
      {children}
    </span>
  );
};

// ============================================
// DASHBOARD MODULES
// ============================================

// 1. Executive Command Center
const ExecutiveDashboard: React.FC = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Executive Command Center</h1>
        <p className="text-gray-500 mt-1">Real-time supply chain intelligence and KPIs</p>
      </div>
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
          <RefreshCw size={16} />
          Refresh
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors">
          <Download size={16} />
          Export Report
        </button>
      </div>
    </div>

    {/* Twin Optimization Score */}
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className="lg:col-span-1">
        <TwinOptimizationScore businessScore={92} esgScore={87} />
      </div>
      
      {/* Key Metrics */}
      <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Shipments"
          value={executiveData.totalShipments.toLocaleString()}
          change={12.5}
          icon={<Package size={20} />}
        />
        <StatCard
          title="Monthly Cost"
          value={`₹${(executiveData.monthlyLogisticsCost / 100000).toFixed(1)}L`}
          change={-8.3}
          icon={<DollarSign size={20} />}
        />
        <StatCard
          title="On-Time Delivery"
          value={executiveData.onTimeDelivery}
          change={2.1}
          icon={<CheckCircle size={20} />}
          suffix="%"
        />
        <StatCard
          title="Total Savings"
          value={`₹${(executiveData.totalSavings / 1000).toFixed(0)}K`}
          change={23.7}
          icon={<TrendingUp size={20} />}
        />
      </div>
    </div>

    {/* Secondary Metrics */}
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
      <Card className="text-center">
        <div className="text-2xl font-bold text-gray-900">₹{executiveData.transportationCostPerShipment.toFixed(2)}</div>
        <div className="text-sm text-gray-500 mt-1">Cost/Shipment</div>
      </Card>
      <Card className="text-center">
        <div className="text-2xl font-bold text-gray-900">{executiveData.carbonEmissions.toFixed(1)}</div>
        <div className="text-sm text-gray-500 mt-1">CO₂ (tons)</div>
      </Card>
      <Card className="text-center">
        <div className="text-2xl font-bold text-gray-900">{executiveData.esgScore.toFixed(1)}</div>
        <div className="text-sm text-gray-500 mt-1">ESG Score</div>
      </Card>
      <Card className="text-center">
        <div className="text-2xl font-bold text-gray-900">{executiveData.activeWarehouses}</div>
        <div className="text-sm text-gray-500 mt-1">Warehouses</div>
      </Card>
      <Card className="text-center">
        <div className="text-2xl font-bold text-gray-900">{executiveData.activeCourierPartners}</div>
        <div className="text-sm text-gray-500 mt-1">Courier Partners</div>
      </Card>
      <Card className="text-center">
        <div className="text-2xl font-bold text-gray-900">{executiveData.supplyChainHealthIndex.toFixed(1)}</div>
        <div className="text-sm text-gray-500 mt-1">Health Index</div>
      </Card>
    </div>

    {/* Charts Row */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card title="Shipment Trends" icon={<TrendingUp size={20} />} className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={analyticsData.trendAnalysis}>
            <defs>
              <linearGradient id="colorShipments" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
            <YAxis stroke="#9ca3af" fontSize={12} />
            <Tooltip
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
            />
            <Area type="monotone" dataKey="shipments" stroke="#f97316" fill="url(#colorShipments)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <Card title="ESG Performance Trend" icon={<Leaf size={20} />} className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsLineChart data={esgData.esgTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
            <YAxis yAxisId="left" stroke="#f97316" fontSize={12} />
            <YAxis yAxisId="right" orientation="right" stroke="#22c55e" fontSize={12} />
            <Tooltip
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
            />
            <Legend />
            <Line yAxisId="left" type="monotone" dataKey="score" stroke="#f97316" strokeWidth={2} name="ESG Score" />
            <Line yAxisId="right" type="monotone" dataKey="emissions" stroke="#22c55e" strokeWidth={2} name="Emissions" />
          </RechartsLineChart>
        </ResponsiveContainer>
      </Card>
    </div>

    {/* Risk Alerts */}
    <Card title="AI Risk Alerts" icon={<AlertTriangle size={20} />}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex items-start gap-3 p-4 bg-red-50 rounded-lg border border-red-100">
          <AlertTriangle className="text-red-500 mt-0.5" size={20} />
          <div>
            <div className="font-medium text-gray-900">Kolkata Warehouse Bottleneck</div>
            <div className="text-sm text-gray-600 mt-1">Processing time exceeded threshold by 23%</div>
            <div className="text-xs text-red-600 mt-2 font-medium">Action Required</div>
          </div>
        </div>
        <div className="flex items-start gap-3 p-4 bg-yellow-50 rounded-lg border border-yellow-100">
          <AlertTriangle className="text-yellow-500 mt-0.5" size={20} />
          <div>
            <div className="font-medium text-gray-900">Ecom Express SLA Breach Risk</div>
            <div className="text-sm text-gray-600 mt-1">Current performance at 91.3%, below 92% threshold</div>
            <div className="text-xs text-yellow-600 mt-2 font-medium">Monitor Closely</div>
          </div>
        </div>
        <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border border-blue-100">
          <AlertTriangle className="text-blue-500 mt-0.5" size={20} />
          <div>
            <div className="font-medium text-gray-900">Cost Optimization Opportunity</div>
            <div className="text-sm text-gray-600 mt-1">₹193K potential savings through courier reallocation</div>
            <div className="text-xs text-blue-600 mt-2 font-medium">Review Recommendation</div>
          </div>
        </div>
      </div>
    </Card>
  </div>
);

// 2. Courier Performance Intelligence
const CourierPerformanceDashboard: React.FC = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Courier Performance Intelligence</h1>
        <p className="text-gray-500 mt-1">Advanced analytics for logistics partner optimization</p>
      </div>
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
          <Filter size={16} />
          Filter
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors">
          <Download size={16} />
          Export
        </button>
      </div>
    </div>

    {/* Filter Bar */}
    <Card>
      <div className="flex flex-wrap gap-4">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">City:</label>
          <select className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500">
            <option>All Cities</option>
            <option>Metro</option>
            <option>Tier 2</option>
            <option>Tier 3</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">Warehouse:</label>
          <select className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500">
            <option>All Warehouses</option>
            {warehouseData.map(w => <option key={w.name}>{w.name}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">Category:</label>
          <select className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500">
            <option>All Categories</option>
            <option>Electronics</option>
            <option>Fashion</option>
            <option>Home & Living</option>
          </select>
        </div>
      </div>
    </Card>

    {/* Performance Table */}
    <Card title="Courier Partner Comparison" icon={<BarChart2 size={20} />}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Rank</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Courier</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">Avg Cost (₹)</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">Delivery Time (days)</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">SLA %</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">Damage %</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">RTO %</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">Satisfaction</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">Volume</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">Delay %</th>
            </tr>
          </thead>
          <tbody>
            {courierPerformanceData.map((courier, index) => (
              <motion.tr
                key={courier.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
              >
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    {courier.ranking <= 3 ? (
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        courier.ranking === 1 ? 'bg-yellow-100 text-yellow-700' :
                        courier.ranking === 2 ? 'bg-gray-100 text-gray-700' :
                        'bg-orange-100 text-orange-700'
                      }`}>
                        {courier.ranking}
                      </div>
                    ) : (
                      <span className="text-gray-400 text-sm">{courier.ranking}</span>
                    )}
                  </div>
                </td>
                <td className="py-4 px-4 font-medium text-gray-900">{courier.name}</td>
                <td className="py-4 px-4 text-right text-gray-600">₹{courier.cost.toFixed(2)}</td>
                <td className="py-4 px-4 text-right text-gray-600">{courier.deliveryTime}</td>
                <td className="py-4 px-4 text-right">
                  <span className={`font-medium ${courier.slaCompliance >= 95 ? 'text-green-600' : courier.slaCompliance >= 90 ? 'text-yellow-600' : 'text-red-600'}`}>
                    {courier.slaCompliance}%
                  </span>
                </td>
                <td className="py-4 px-4 text-right text-gray-600">{courier.damageRate}%</td>
                <td className="py-4 px-4 text-right text-gray-600">{courier.rto}%</td>
                <td className="py-4 px-4 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Star size={14} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-gray-600">{courier.satisfaction}</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-right text-gray-600">{courier.volume.toLocaleString()}</td>
                <td className="py-4 px-4 text-right">
                  <span className={`${courier.delay >= 8 ? 'text-red-600' : courier.delay >= 5 ? 'text-yellow-600' : 'text-green-600'}`}>
                    {courier.delay}%
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>

    {/* Performance Radar Chart */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card title="Performance Comparison" icon={<RadarIcon size={20} />} className="h-96">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={[
            { subject: 'Cost', Delhivery: 75, BlueDart: 60, Ecom: 85, Xpressbees: 80 },
            { subject: 'Speed', Delhivery: 80, BlueDart: 90, Ecom: 65, Xpressbees: 75 },
            { subject: 'SLA', Delhivery: 85, BlueDart: 92, Ecom: 70, Xpressbees: 78 },
            { subject: 'Quality', Delhivery: 88, BlueDart: 95, Ecom: 75, Xpressbees: 82 },
            { subject: 'Coverage', Delhivery: 90, BlueDart: 85, Ecom: 88, Xpressbees: 82 },
            { subject: 'Value', Delhivery: 82, BlueDart: 70, Ecom: 85, Xpressbees: 80 }
          ]} outerRadius={80}>
            <PolarGrid stroke="#e5e7eb" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 12 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#9ca3af', fontSize: 10 }} />
            <Radar name="Delhivery" dataKey="Delhivery" stroke="#f97316" fill="#f97316" fillOpacity={0.3} />
            <Radar name="Blue Dart" dataKey="BlueDart" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
            <Radar name="Ecom Express" dataKey="Ecom" stroke="#22c55e" fill="#22c55e" fillOpacity={0.3} />
            <Radar name="Xpressbees" dataKey="Xpressbees" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
            <Legend />
          </RadarChart>
        </ResponsiveContainer>
      </Card>

      <Card title="Cost vs Performance Matrix" icon={<Target size={20} />} className="h-96">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsBarChart data={courierPerformanceData} layout="vertical" margin={{ left: 80 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis type="number" stroke="#9ca3af" fontSize={12} />
            <YAxis dataKey="name" type="category" stroke="#6b7280" fontSize={11} width={70} />
            <Tooltip
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
            />
            <Bar dataKey="slaCompliance" fill="#22c55e" name="SLA %" radius={[0, 4, 4, 0]} />
            <Bar dataKey="delay" fill="#ef4444" name="Delay %" radius={[0, 4, 4, 0]} />
          </RechartsBarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  </div>
);

// 3. Transportation Cost Optimization
const TransportationCostDashboard: React.FC = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Transportation Cost Optimization</h1>
        <p className="text-gray-500 mt-1">Identify savings opportunities across your logistics network</p>
      </div>
      <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors">
        <Sparkles size={16} />
        AI Optimization
      </button>
    </div>

    {/* Savings Summary */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-green-500 rounded-lg text-white">
            <DollarSign size={20} />
          </div>
          <div className="text-sm text-green-700 font-medium">Potential Monthly Savings</div>
        </div>
        <div className="text-3xl font-bold text-green-700">₹335,500</div>
        <div className="text-sm text-green-600 mt-1">11.8% of current spend</div>
      </Card>
      
      <Card>
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-orange-50 rounded-lg text-orange-500">
            <Truck size={20} />
          </div>
          <div className="text-sm text-gray-600 font-medium">Avg Cost/Shipment</div>
        </div>
        <div className="text-3xl font-bold text-gray-900">₹62.35</div>
        <div className="text-sm text-green-600 mt-1 flex items-center gap-1">
          <TrendingDown size={14} />
          ₹8.20 vs last month
        </div>
      </Card>
      
      <Card>
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-blue-50 rounded-lg text-blue-500">
            <Globe size={20} />
          </div>
          <div className="text-sm text-gray-600 font-medium">Optimization Coverage</div>
        </div>
        <div className="text-3xl font-bold text-gray-900">73%</div>
        <div className="text-sm text-gray-500 mt-1">of shipments analyzed</div>
      </Card>
      
      <Card>
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-purple-50 rounded-lg text-purple-500">
            <Brain size={20} />
          </div>
          <div className="text-sm text-gray-600 font-medium">AI Recommendations</div>
        </div>
        <div className="text-3xl font-bold text-gray-900">12</div>
        <div className="text-sm text-orange-600 mt-1">3 high priority</div>
      </Card>
    </div>

    {/* Cost Comparison Chart */}
    <Card title="Cost Comparison by Region" icon={<BarChart3 size={20} />} className="h-96">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsBarChart data={transportationCostData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="category" stroke="#6b7280" fontSize={11} angle={-15} textAnchor="end" height={60} />
          <YAxis stroke="#9ca3af" fontSize={12} />
          <Tooltip
            contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
          />
          <Legend />
          <Bar dataKey="delhivery" fill="#f97316" name="Delhivery" radius={[4, 4, 0, 0]} />
          <Bar dataKey="bluedart" fill="#3b82f6" name="Blue Dart" radius={[4, 4, 0, 0]} />
          <Bar dataKey="ecom" fill="#22c55e" name="Ecom Express" radius={[4, 4, 0, 0]} />
          <Bar dataKey="optimized" fill="#8b5cf6" name="AI Optimized" radius={[4, 4, 0, 0]} />
        </RechartsBarChart>
      </ResponsiveContainer>
    </Card>

    {/* Optimization Opportunities */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card title="Cost Breakdown by Courier" icon={<PieChart size={20} />}>
        <ResponsiveContainer width="100%" height={300}>
          <RechartsPieChart>
            <Pie
              data={[
                { name: 'Delhivery', value: 35, color: '#f97316' },
                { name: 'Blue Dart', value: 22, color: '#3b82f6' },
                { name: 'Ecom Express', value: 28, color: '#22c55e' },
                { name: 'Xpressbees', value: 15, color: '#8b5cf6' }
              ]}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
            >
              {([
                { name: 'Delhivery', value: 35, color: '#f97316' },
                { name: 'Blue Dart', value: 22, color: '#3b82f6' },
                { name: 'Ecom Express', value: 28, color: '#22c55e' },
                { name: 'Xpressbees', value: 15, color: '#8b5cf6' }
              ]).map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
            />
            <Legend />
          </RechartsPieChart>
        </ResponsiveContainer>
      </Card>

      <Card title="Top Optimization Opportunities" icon={<Lightbulb size={20} />}>
        <div className="space-y-4">
          {[
            { title: 'Shift 40% Metro to Delhivery', savings: 125000, impact: 'High', effort: 'Low' },
            { title: 'Consolidate Tier-2 Shipments', savings: 89000, impact: 'High', effort: 'Medium' },
            { title: 'Optimize Remote Zone Routing', savings: 67000, impact: 'Medium', effort: 'Medium' },
            { title: 'Reduce Express Shipping Usage', savings: 54500, impact: 'Medium', effort: 'Low' }
          ].map((opp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center text-orange-500">
                  <Lightbulb size={16} />
                </div>
                <div>
                  <div className="font-medium text-gray-900">{opp.title}</div>
                  <div className="text-sm text-gray-500">Impact: {opp.impact} | Effort: {opp.effort}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-green-600">₹{(opp.savings / 1000).toFixed(0)}K</div>
                <div className="text-xs text-gray-500">monthly</div>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>
    </div>
  </div>
);

// 4. AI Courier Recommendation Engine
const AIRecommendationEngine: React.FC = () => {
  const [formData, setFormData] = useState({
    origin: '',
    destination: '',
    weight: '',
    dimensions: '',
    category: '',
    priority: 'standard'
  });
  const [showRecommendation, setShowRecommendation] = useState(false);

  const handleRecommend = () => {
    setShowRecommendation(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">AI Courier Recommendation Engine</h1>
          <p className="text-gray-500 mt-1">Get intelligent courier recommendations based on historical performance</p>
        </div>
        <Badge variant="info">Beta</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Form */}
        <Card title="Shipment Details" icon={<Package size={20} />} className="lg:col-span-1">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Origin Warehouse</label>
              <select
                value={formData.origin}
                onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="">Select warehouse</option>
                {warehouseData.map(w => <option key={w.name} value={w.name}>{w.name}</option>)}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Destination PIN Code</label>
              <input
                type="text"
                value={formData.destination}
                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                placeholder="Enter 6-digit PIN"
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Weight (kg)</label>
                <input
                  type="number"
                  value={formData.weight}
                  onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                  placeholder="0.5"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Dimensions (cm)</label>
                <input
                  type="text"
                  value={formData.dimensions}
                  onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
                  placeholder="L x W x H"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Product Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="">Select category</option>
                <option value="electronics">Electronics</option>
                <option value="fashion">Fashion</option>
                <option value="home">Home & Living</option>
                <option value="beauty">Beauty</option>
                <option value="fragile">Fragile</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Delivery Priority</label>
              <div className="flex gap-2">
                {['standard', 'express', 'same-day'].map(priority => (
                  <button
                    key={priority}
                    onClick={() => setFormData({ ...formData, priority })}
                    className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                      formData.priority === priority
                        ? 'bg-orange-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {priority.charAt(0).toUpperCase() + priority.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            
            <button
              onClick={handleRecommend}
              className="w-full py-3 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition-colors flex items-center justify-center gap-2"
            >
              <Brain size={18} />
              Get AI Recommendation
            </button>
          </div>
        </Card>

        {/* Recommendation Result */}
        <div className="lg:col-span-2">
          <AnimatePresence>
            {showRecommendation ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-orange-500 rounded-xl text-white">
                      <Award size={28} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-gray-900">Recommended: Blue Dart</h3>
                        <Badge variant="success">94% Confidence</Badge>
                      </div>
                      <p className="text-gray-600 mb-4">
                        Based on your shipment parameters (Mumbai → 400001, 2.5kg, Electronics, Express), 
                        Blue Dart offers the optimal balance of speed, reliability, and cost efficiency.
                      </p>
                      <div className="grid grid-cols-4 gap-4">
                        <div className="text-center p-3 bg-white rounded-lg">
                          <div className="text-2xl font-bold text-gray-900">₹72.50</div>
                          <div className="text-xs text-gray-500">Estimated Cost</div>
                        </div>
                        <div className="text-center p-3 bg-white rounded-lg">
                          <div className="text-2xl font-bold text-gray-900">1.8 days</div>
                          <div className="text-xs text-gray-500">Transit Time</div>
                        </div>
                        <div className="text-center p-3 bg-white rounded-lg">
                          <div className="text-2xl font-bold text-green-600">98.2%</div>
                          <div className="text-xs text-gray-500">SLA Compliance</div>
                        </div>
                        <div className="text-center p-3 bg-white rounded-lg">
                          <div className="text-2xl font-bold text-gray-900">4.8</div>
                          <div className="text-xs text-gray-500">Customer Rating</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Twin Optimization Score for Recommendation */}
                <TwinOptimizationScore businessScore={91} esgScore={85} />

                {/* Alternative Options */}
                <Card title="Alternative Options" icon={<GitBranch size={20} />}>
                  <div className="space-y-3">
                    {[
                      { name: 'Delhivery', cost: 58.2, time: 2.3, sla: 96.5, reason: 'Best cost efficiency' },
                      { name: 'FedEx', cost: 85.3, time: 1.5, sla: 99.1, reason: 'Fastest delivery' },
                      { name: 'Xpressbees', cost: 52.3, time: 2.8, sla: 93.7, reason: 'Good value option' }
                    ].map((alt) => (
                      <div
                        key={alt.name}
                        className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 font-medium">
                            {alt.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{alt.name}</div>
                            <div className="text-sm text-gray-500">{alt.reason}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <div className="font-medium text-gray-900">₹{alt.cost.toFixed(2)}</div>
                            <div className="text-xs text-gray-500">{alt.time} days</div>
                          </div>
                          <div className="text-right">
                            <div className="font-medium text-green-600">{alt.sla}%</div>
                            <div className="text-xs text-gray-500">SLA</div>
                          </div>
                          <ChevronRight size={20} className="text-gray-400" />
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Explainable AI */}
                <Card title="Why This Recommendation?" icon={<Brain size={20} />}>
                  <div className="space-y-3">
                    {[
                      { factor: 'Historical Performance', score: 95, description: 'Blue Dart has 98.2% SLA compliance on similar routes' },
                      { factor: 'Cost Efficiency', score: 78, description: 'Competitive pricing for express delivery category' },
                      { factor: 'Delivery Speed', score: 92, description: 'Average 1.8 days transit time for this PIN code' },
                      { factor: 'Product Handling', score: 88, description: 'Low damage rate (0.5%) for electronics shipments' },
                      { factor: 'Carbon Footprint', score: 82, description: 'Moderate emissions with route optimization' }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-4">
                        <div className="w-32 text-sm font-medium text-gray-700">{item.factor}</div>
                        <div className="flex-1">
                          <ProgressBar value={item.score} height="h-2.5" />
                        </div>
                        <div className="w-12 text-right text-sm font-medium text-gray-900">{item.score}%</div>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ) : (
              <Card className="h-full flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                  <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Brain size={40} className="text-orange-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">AI Recommendation Engine</h3>
                  <p className="text-gray-500 max-w-md">
                    Enter your shipment details to receive an intelligent courier recommendation 
                    based on historical performance, cost efficiency, and delivery reliability.
                  </p>
                </div>
              </Card>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

// 5. Warehouse Intelligence
const WarehouseDashboard: React.FC = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Warehouse Intelligence</h1>
        <p className="text-gray-500 mt-1">Monitor warehouse operations and optimize utilization</p>
      </div>
      <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors">
        <Map size={16} />
        View All Warehouses
      </button>
    </div>

    {/* Warehouse Overview */}
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
      <StatCard title="Active Warehouses" value={warehouseData.length} icon={<Warehouse size={20} />} />
      <StatCard title="Total Inventory" value={`${(warehouseData.reduce((a, b) => a + b.inventory, 0) / 1000).toFixed(1)}K`} icon={<Box size={20} />} />
      <StatCard title="Avg Utilization" value={`${Math.round(warehouseData.reduce((a, b) => a + b.utilization, 0) / warehouseData.length)}%`} icon={<Gauge size={20} />} change={3.2} />
      <StatCard title="Daily Dispatches" value={warehouseData.reduce((a, b) => a + b.dispatch, 0).toLocaleString()} icon={<Truck size={20} />} change={8.5} />
      <StatCard title="Avg Processing Time" value={`${(warehouseData.reduce((a, b) => a + b.processingTime, 0) / warehouseData.length).toFixed(1)}h`} icon={<Clock size={20} />} change={-5.2} />
      <StatCard title="Total Bottlenecks" value={warehouseData.reduce((a, b) => a + b.bottlenecks, 0)} icon={<AlertTriangle size={20} />} />
    </div>

    {/* Warehouse Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {warehouseData.map((warehouse, index) => (
        <motion.div
          key={warehouse.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
        >
          <Card className="h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">{warehouse.name}</h3>
              <Badge variant={warehouse.utilization >= 90 ? 'warning' : warehouse.utilization >= 80 ? 'success' : 'info'}>
                {warehouse.utilization}% Utilized
              </Badge>
            </div>
            
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-500">Utilization</span>
                  <span className="font-medium text-gray-900">{warehouse.utilization}%</span>
                </div>
                <ProgressBar value={warehouse.utilization} color={warehouse.utilization >= 90 ? 'bg-yellow-500' : 'bg-green-500'} />
              </div>
              
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-100">
                <div>
                  <div className="text-xs text-gray-500">Inventory</div>
                  <div className="font-medium text-gray-900">{(warehouse.inventory / 1000).toFixed(1)}K</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Dispatches</div>
                  <div className="font-medium text-gray-900">{warehouse.dispatch}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Processing</div>
                  <div className="font-medium text-gray-900">{warehouse.processingTime}h</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Efficiency</div>
                  <div className="font-medium text-green-600">{warehouse.loadingEfficiency}%</div>
                </div>
              </div>
              
              {warehouse.bottlenecks > 2 && (
                <div className="flex items-center gap-2 mt-3 p-2 bg-red-50 rounded-lg">
                  <AlertTriangle size={14} className="text-red-500" />
                  <span className="text-xs text-red-600 font-medium">{warehouse.bottlenecks} bottlenecks detected</span>
                </div>
              )}
            </div>
          </Card>
        </motion.div>
      ))}
    </div>

    {/* Warehouse Analytics */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card title="Warehouse Utilization Trends" icon={<TrendingUp size={20} />} className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsBarChart data={warehouseData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" stroke="#6b7280" fontSize={10} angle={-20} textAnchor="end" height={50} />
            <YAxis stroke="#9ca3af" fontSize={12} domain={[0, 100]} />
            <Tooltip
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
            />
            <Bar dataKey="utilization" fill="#f97316" name="Utilization %" radius={[4, 4, 0, 0]} />
          </RechartsBarChart>
        </ResponsiveContainer>
      </Card>

      <Card title="Productivity Comparison" icon={<Activity size={20} />} className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsLineChart data={warehouseData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" stroke="#6b7280" fontSize={10} angle={-20} textAnchor="end" height={50} />
            <YAxis stroke="#9ca3af" fontSize={12} domain={[0, 100]} />
            <Tooltip
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
            />
            <Legend />
            <Line type="monotone" dataKey="productivity" stroke="#f97316" strokeWidth={2} name="Productivity" />
            <Line type="monotone" dataKey="loadingEfficiency" stroke="#22c55e" strokeWidth={2} name="Loading Efficiency" />
          </RechartsLineChart>
        </ResponsiveContainer>
      </Card>
    </div>
  </div>
);

// 6. Shipment Tracking Center
const ShipmentTrackingDashboard: React.FC = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Shipment Tracking Center</h1>
        <p className="text-gray-500 mt-1">Real-time visibility across your entire shipment network</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by Order ID, Tracking #..."
            className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 w-80"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
          <Filter size={16} />
          Filters
        </button>
      </div>
    </div>

    {/* Status Overview */}
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {[
        { status: 'In Transit', count: 234, color: 'blue' },
        { status: 'Out for Delivery', count: 89, color: 'green' },
        { status: 'Delivered', count: 12456, color: 'gray' },
        { status: 'Delayed', count: 23, color: 'red' },
        { status: 'Processing', count: 156, color: 'yellow' }
      ].map((item) => (
        <Card key={item.status} className="text-center">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-3 ${
            item.color === 'blue' ? 'bg-blue-100 text-blue-700' :
            item.color === 'green' ? 'bg-green-100 text-green-700' :
            item.color === 'red' ? 'bg-red-100 text-red-700' :
            item.color === 'yellow' ? 'bg-yellow-100 text-yellow-700' :
            'bg-gray-100 text-gray-700'
          }`}>
            <div className={`w-2 h-2 rounded-full ${
              item.color === 'blue' ? 'bg-blue-500' :
              item.color === 'green' ? 'bg-green-500' :
              item.color === 'red' ? 'bg-red-500' :
              item.color === 'yellow' ? 'bg-yellow-500' :
              'bg-gray-500'
            }`} />
            {item.status}
          </div>
          <div className="text-3xl font-bold text-gray-900">{item.count.toLocaleString()}</div>
          <div className="text-sm text-gray-500">shipments</div>
        </Card>
      ))}
    </div>

    {/* Shipment List */}
    <Card title="Recent Shipments" icon={<MapPin size={20} />}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Order ID</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Tracking #</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Courier</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Route</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Status</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Progress</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">ETA</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Alerts</th>
            </tr>
          </thead>
          <tbody>
            {shipmentTrackingData.map((shipment, index) => (
              <motion.tr
                key={shipment.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
              >
                <td className="py-4 px-4 font-medium text-gray-900">{shipment.id}</td>
                <td className="py-4 px-4 text-gray-600 font-mono text-sm">{shipment.trackingNo}</td>
                <td className="py-4 px-4">
                  <span className="px-2.5 py-1 bg-gray-100 rounded text-xs font-medium text-gray-700">
                    {shipment.courier}
                  </span>
                </td>
                <td className="py-4 px-4 text-gray-600">
                  {shipment.origin} → {shipment.destination}
                </td>
                <td className="py-4 px-4">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                    shipment.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                    shipment.status === 'Delayed' ? 'bg-red-100 text-red-700' :
                    shipment.status === 'Out for Delivery' ? 'bg-blue-100 text-blue-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${
                      shipment.status === 'Delivered' ? 'bg-green-500' :
                      shipment.status === 'Delayed' ? 'bg-red-500' :
                      'bg-yellow-500'
                    }`} />
                    {shipment.status}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    <ProgressBar value={shipment.progress} height="h-1.5" />
                    <span className="text-sm text-gray-600 w-10">{shipment.progress}%</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-gray-600 text-sm">{shipment.eta}</td>
                <td className="py-4 px-4">
                  {shipment.delay ? (
                    <Badge variant="error">Delayed</Badge>
                  ) : (
                    <span className="text-gray-400">-</span>
                  )}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>

    {/* Delivery Heatmap Placeholder */}
    <Card title="Delivery Heatmap - India" icon={<Map size={20} />}>
      <div className="h-64 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg flex items-center justify-center">
        <div className="text-center">
          <Map size={48} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-500">Interactive delivery heatmap visualization</p>
          <p className="text-sm text-gray-400">Showing shipment density and delivery performance across regions</p>
        </div>
      </div>
    </Card>
  </div>
);

// 7. ESG Logistics Dashboard
const ESGDashboard: React.FC = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">ESG Logistics Dashboard</h1>
        <p className="text-gray-500 mt-1">Sustainability metrics integrated with logistics operations</p>
      </div>
      <button className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 transition-colors">
        <Download size={16} />
        ESG Report
      </button>
    </div>

    {/* ESG Score Card */}
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white lg:col-span-1">
        <div className="flex items-center gap-3 mb-4">
          <Leaf size={24} />
          <h3 className="font-semibold">ESG Score</h3>
        </div>
        <div className="text-5xl font-bold mb-2">{esgData.esgTrend[esgData.esgTrend.length - 1].score.toFixed(1)}</div>
        <div className="flex items-center gap-2 text-green-100">
          <TrendingUp size={16} />
          <span>+9.1 points vs last year</span>
        </div>
        <div className="mt-6 pt-4 border-t border-green-400/30">
          <div className="flex justify-between text-sm">
            <span>Environmental</span>
            <span className="font-medium">88.2</span>
          </div>
          <div className="flex justify-between text-sm mt-2">
            <span>Social</span>
            <span className="font-medium">85.7</span>
          </div>
          <div className="flex justify-between text-sm mt-2">
            <span>Governance</span>
            <span className="font-medium">88.0</span>
          </div>
        </div>
      </Card>

      <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          title="Total CO₂ Emissions"
          value={esgData.totalCarbonEmissions.toFixed(1)}
          change={-14.3}
          icon={<Wind size={20} />}
          suffix=" tons"
        />
        <StatCard
          title="Sustainable Packaging"
          value={esgData.sustainablePackaging}
          change={12.5}
          icon={<Recycle size={20} />}
          suffix="%"
        />
        <StatCard
          title="Route Optimization"
          value={esgData.routeOptimizationImpact}
          change={8.2}
          icon={<Map size={20} />}
          suffix="% savings"
        />
        <StatCard
          title="Paperless Logistics"
          value={esgData.paperlessLogistics}
          change={15.7}
          icon={<FileText size={20} />}
          suffix="%"
        />
      </div>
    </div>

    {/* Emissions by Courier */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card title="CO₂ Emissions by Courier Partner" icon={<Wind size={20} />} className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsBarChart data={esgData.emissionsByCourier} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis type="number" stroke="#9ca3af" fontSize={12} />
            <YAxis dataKey="name" type="category" stroke="#6b7280" fontSize={11} width={90} />
            <Tooltip
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              formatter={(value) => [`${Number(value).toFixed(1)} tons`, 'CO₂ Emissions']}
            />
            <Bar dataKey="emissions" fill="#22c55e" radius={[0, 4, 4, 0]} />
          </RechartsBarChart>
        </ResponsiveContainer>
      </Card>

      <Card title="ESG Performance Trend" icon={<TrendingUp size={20} />} className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={esgData.esgTrend}>
            <defs>
              <linearGradient id="colorEsg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
            <YAxis stroke="#9ca3af" fontSize={12} domain={[70, 95]} />
            <Tooltip
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
            />
            <Area type="monotone" dataKey="score" stroke="#22c55e" fill="url(#colorEsg)" strokeWidth={3} name="ESG Score" />
          </AreaChart>
        </ResponsiveContainer>
      </Card>
    </div>

    {/* ESG Metrics Grid */}
    <Card title="Sustainability Metrics" icon={<Globe size={20} />}>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { icon: Recycle, label: 'Recyclable Packaging', value: esgData.recyclablePackaging, unit: '%', color: 'green' },
          { icon: Box, label: 'Shipment Consolidation', value: esgData.shipmentConsolidationSavings, unit: '% savings', color: 'blue' },
          { icon: Truck, label: 'Empty Miles Reduced', value: 18.7, unit: '%', color: 'orange' },
          { icon: Leaf, label: 'Carbon Offset', value: 234.5, unit: 'tons', color: 'green' },
          { icon: FileText, label: 'Digital Documentation', value: 94.2, unit: '%', color: 'blue' },
          { icon: Droplets, label: 'Water Saved', value: 12.4, unit: 'KL', color: 'cyan' },
          { icon: Zap, label: 'Energy Efficiency', value: 87.3, unit: '%', color: 'yellow' },
          { icon: Shield, label: 'Supplier Compliance', value: 96.8, unit: '%', color: 'purple' }
        ].map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className="text-center p-4 bg-gray-50 rounded-xl"
          >
            <div className={`inline-flex p-3 rounded-xl mb-3 ${
              metric.color === 'green' ? 'bg-green-100 text-green-600' :
              metric.color === 'blue' ? 'bg-blue-100 text-blue-600' :
              metric.color === 'orange' ? 'bg-orange-100 text-orange-600' :
              metric.color === 'yellow' ? 'bg-yellow-100 text-yellow-600' :
              metric.color === 'purple' ? 'bg-purple-100 text-purple-600' :
              'bg-cyan-100 text-cyan-600'
            }`}>
              <metric.icon size={20} />
            </div>
            <div className="text-2xl font-bold text-gray-900">{metric.value}{metric.unit && <span className="text-lg text-gray-500 ml-1">{metric.unit}</span>}</div>
            <div className="text-sm text-gray-500 mt-1">{metric.label}</div>
          </motion.div>
        ))}
      </div>
    </Card>
  </div>
);

// Helper component for FileText icon (not in lucide-react by default, using a substitute)
const FileText: React.FC<{ size?: number; className?: string }> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <line x1="10" y1="9" x2="8" y2="9" />
  </svg>
);

// 8. Carbon Reduction Simulator
const CarbonSimulator: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState(carbonSimulatorData.scenarios[4]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Carbon Reduction Simulator</h1>
          <p className="text-gray-500 mt-1">Model environmental and financial impact of logistics decisions</p>
        </div>
        <Badge variant="info">Interactive</Badge>
      </div>

      {/* Scenario Selection */}
      <Card title="Select Optimization Scenario" icon={<Calculator size={20} />}>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {carbonSimulatorData.scenarios.map((scenario) => (
            <motion.button
              key={scenario.name}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedScenario(scenario)}
              className={`p-4 rounded-xl border-2 text-left transition-all ${
                selectedScenario.name === scenario.name
                  ? 'border-orange-500 bg-orange-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="font-medium text-gray-900 mb-1">{scenario.name}</div>
              <div className="text-sm text-gray-500">Save ₹{(scenario.savings / 1000).toFixed(0)}K</div>
              <div className="text-sm text-green-600">-{scenario.emissionReduction.toFixed(0)} tons CO₂</div>
            </motion.button>
          ))}
        </div>
      </Card>

      {/* Before/After Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Baseline */}
        <Card title="Current State (Baseline)" icon={<Factory size={20} />}>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-600">Monthly Logistics Cost</span>
              <span className="font-bold text-gray-900">₹{(carbonSimulatorData.baseline.cost / 100000).toFixed(2)}L</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-600">CO₂ Emissions</span>
              <span className="font-bold text-gray-900">{carbonSimulatorData.baseline.emissions.toFixed(1)} tons</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-600">Avg Delivery Time</span>
              <span className="font-bold text-gray-900">{carbonSimulatorData.baseline.deliveryTime} days</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-600">ESG Score</span>
              <span className="font-bold text-gray-900">{carbonSimulatorData.baseline.esgScore.toFixed(1)}</span>
            </div>
          </div>
        </Card>

        {/* Optimized */}
        <Card title={`Optimized State (${selectedScenario.name})`} icon={<Sparkles size={20} />} className="border-green-200 bg-green-50/30">
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
              <span className="text-gray-600">Monthly Logistics Cost</span>
              <div className="text-right">
                <div className="font-bold text-gray-900">₹{(selectedScenario.cost / 100000).toFixed(2)}L</div>
                <div className="text-sm text-green-600">-₹{(selectedScenario.savings / 1000).toFixed(0)}K saved</div>
              </div>
            </div>
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
              <span className="text-gray-600">CO₂ Emissions</span>
              <div className="text-right">
                <div className="font-bold text-gray-900">{selectedScenario.emissions.toFixed(1)} tons</div>
                <div className="text-sm text-green-600">-{selectedScenario.emissionReduction.toFixed(1)} tons reduced</div>
              </div>
            </div>
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
              <span className="text-gray-600">Avg Delivery Time</span>
              <span className="font-bold text-gray-900">{selectedScenario.deliveryTime} days</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
              <span className="text-gray-600">ESG Score</span>
              <div className="text-right">
                <div className="font-bold text-gray-900">{selectedScenario.esgScore.toFixed(1)}</div>
                <div className="text-sm text-green-600">+{(selectedScenario.esgScore - carbonSimulatorData.baseline.esgScore).toFixed(1)} points</div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Annual Projection */}
      <Card title="Annual Impact Projection" icon={<TrendingUp size={20} />}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
            <div className="text-3xl font-bold text-green-700 mb-1">₹{(selectedScenario.savings * 12 / 100000).toFixed(1)}L</div>
            <div className="text-sm text-green-600">Annual Cost Savings</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
            <div className="text-3xl font-bold text-blue-700 mb-1">{(selectedScenario.emissionReduction * 12).toFixed(0)}</div>
            <div className="text-sm text-blue-600">Tons CO₂ Reduced/Year</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl">
            <div className="text-3xl font-bold text-orange-700 mb-1">{(selectedScenario.esgScore - carbonSimulatorData.baseline.esgScore).toFixed(1)}</div>
            <div className="text-sm text-orange-600">ESG Score Improvement</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
            <div className="text-3xl font-bold text-purple-700 mb-1">{((selectedScenario.savings * 12) / (selectedScenario.emissionReduction * 12)).toFixed(0)}</div>
            <div className="text-sm text-purple-600">₹ Saved per Ton CO₂</div>
          </div>
        </div>
      </Card>

      {/* Twin Optimization Score */}
      <TwinOptimizationScore 
        businessScore={Math.round(85 + (selectedScenario.savings / 10000))} 
        esgScore={Math.round(80 + (selectedScenario.emissionReduction / 5))} 
      />
    </div>
  );
};

// 9. AI ESG Recommendation Center
const AIESGRecommendations: React.FC = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">AI ESG Recommendation Center</h1>
        <p className="text-gray-500 mt-1">Intelligent suggestions to improve both business and environmental outcomes</p>
      </div>
      <button className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 transition-colors">
        <Sparkles size={16} />
        Generate New Insights
      </button>
    </div>

    {/* Twin Optimization Score */}
    <TwinOptimizationScore businessScore={89} esgScore={87} />

    {/* Recommendations */}
    <div className="grid grid-cols-1 gap-6">
      {aiRecommendations.map((rec, index) => (
        <motion.div
          key={rec.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className="hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-xl ${
                rec.priority === 'High' ? 'bg-red-100 text-red-600' :
                rec.priority === 'Medium' ? 'bg-yellow-100 text-yellow-600' :
                'bg-blue-100 text-blue-600'
              }`}>
                <Lightbulb size={24} />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-semibold text-gray-900">{rec.title}</h3>
                      <Badge variant={rec.priority === 'High' ? 'error' : rec.priority === 'Medium' ? 'warning' : 'info'}>
                        {rec.priority} Priority
                      </Badge>
                    </div>
                    <p className="text-gray-600 mt-2">{rec.description}</p>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-green-100 text-green-700 rounded-lg">
                    <Brain size={16} />
                    <span className="font-medium">{rec.confidence}% Confidence</span>
                  </div>
                </div>

                {/* Twin Impact Metrics */}
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <DollarSign size={16} className="text-blue-600" />
                      <span className="text-sm font-medium text-blue-700">Business Impact</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xl font-bold text-gray-900">₹{(rec.financialSavings / 1000).toFixed(0)}K</div>
                        <div className="text-xs text-gray-500">Monthly Savings</div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-blue-600">{rec.businessImpact}</div>
                        <div className="text-xs text-gray-500">Impact Score</div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Leaf size={16} className="text-green-600" />
                      <span className="text-sm font-medium text-green-700">ESG Impact</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xl font-bold text-gray-900">{rec.co2Reduction.toFixed(1)}</div>
                        <div className="text-xs text-gray-500">Tons CO₂ Reduced</div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-600">{rec.esgImpact}</div>
                        <div className="text-xs text-gray-500">Impact Score</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Implementation Details */}
                <div className="flex items-center gap-6 mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <Gauge size={16} className="text-gray-400" />
                    <span className="text-sm text-gray-600">Complexity: <span className="font-medium">{rec.complexity}</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-gray-400" />
                    <span className="text-sm text-gray-600">Est. Implementation: <span className="font-medium">2-4 weeks</span></span>
                  </div>
                  <button className="ml-auto px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  </div>
);

// 10. Business Analytics Lab
const BusinessAnalyticsLab: React.FC = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Business Analytics Lab</h1>
        <p className="text-gray-500 mt-1">Advanced analytics techniques for logistics optimization</p>
      </div>
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
          <Layers size={16} />
          Export Dashboard
        </button>
      </div>
    </div>

    {/* Analytics Modules */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {[
        { name: 'Pareto Analysis', icon: BarChart2, description: '80/20 rule for shipment categories', color: 'orange' },
        { name: 'ABC Analysis', icon: PieChart, description: 'Inventory value classification', color: 'blue' },
        { name: 'Trend Analysis', icon: LineChart, description: 'Historical performance patterns', color: 'green' },
        { name: 'Forecasting', icon: TrendingUp, description: 'Predictive demand modeling', color: 'purple' },
        { name: 'Cost Variance', icon: DollarSign, description: 'Budget vs actual analysis', color: 'red' },
        { name: 'Route Efficiency', icon: Map, description: 'Optimal path analysis', color: 'cyan' },
        { name: 'SLA Performance', icon: Target, description: 'Service level compliance', color: 'yellow' },
        { name: 'Risk Heatmap', icon: AlertTriangle, description: 'Risk probability matrix', color: 'pink' }
      ].map((module, index) => (
        <motion.div
          key={module.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          whileHover={{ scale: 1.02 }}
          className="p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer"
        >
          <div className={`inline-flex p-3 rounded-xl mb-3 ${
            module.color === 'orange' ? 'bg-orange-100 text-orange-600' :
            module.color === 'blue' ? 'bg-blue-100 text-blue-600' :
            module.color === 'green' ? 'bg-green-100 text-green-600' :
            module.color === 'purple' ? 'bg-purple-100 text-purple-600' :
            module.color === 'red' ? 'bg-red-100 text-red-600' :
            module.color === 'cyan' ? 'bg-cyan-100 text-cyan-600' :
            module.color === 'yellow' ? 'bg-yellow-100 text-yellow-600' :
            'bg-pink-100 text-pink-600'
          }`}>
            <module.icon size={20} />
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">{module.name}</h3>
          <p className="text-sm text-gray-500">{module.description}</p>
        </motion.div>
      ))}
    </div>

    {/* Pareto Analysis Chart */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card title="Pareto Analysis - Shipment Categories" icon={<BarChart2 size={20} />} className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsBarChart data={analyticsData.paretoAnalysis}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="category" stroke="#6b7280" fontSize={11} />
            <YAxis yAxisId="left" stroke="#f97316" fontSize={12} />
            <YAxis yAxisId="right" orientation="right" stroke="#3b82f6" fontSize={12} />
            <Tooltip
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
            />
            <Legend />
            <Bar yAxisId="left" dataKey="shipments" fill="#f97316" name="Shipments" radius={[4, 4, 0, 0]} />
            <Line yAxisId="right" type="monotone" dataKey="percentage" stroke="#3b82f6" strokeWidth={2} name="Cumulative %" />
          </RechartsBarChart>
        </ResponsiveContainer>
      </Card>

      <Card title="ABC Analysis - Inventory Value" icon={<PieChart size={20} />} className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsBarChart data={analyticsData.abcAnalysis} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis type="number" stroke="#9ca3af" fontSize={12} />
            <YAxis dataKey="item" type="category" stroke="#6b7280" fontSize={10} width={60} />
            <Tooltip
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
            />
            <Bar dataKey="value" name="Value" radius={[0, 4, 4, 0]}>
              {analyticsData.abcAnalysis.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.category === 'A' ? '#f97316' : entry.category === 'B' ? '#3b82f6' : '#22c55e'}
                />
              ))}
            </Bar>
          </RechartsBarChart>
        </ResponsiveContainer>
      </Card>
    </div>

    {/* Trend Analysis */}
    <Card title="Trend Analysis - Shipments & Costs" icon={<LineChart size={20} />} className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsLineChart data={analyticsData.trendAnalysis}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
          <YAxis yAxisId="left" stroke="#f97316" fontSize={12} />
          <YAxis yAxisId="right" orientation="right" stroke="#3b82f6" fontSize={12} />
          <Tooltip
            contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
          />
          <Legend />
          <Line yAxisId="left" type="monotone" dataKey="shipments" stroke="#f97316" strokeWidth={2} name="Shipments" />
          <Line yAxisId="right" type="monotone" dataKey="onTime" stroke="#22c55e" strokeWidth={2} name="On-Time %" />
        </RechartsLineChart>
      </ResponsiveContainer>
    </Card>

    {/* Risk Heatmap */}
    <Card title="Risk Heatmap" icon={<AlertTriangle size={20} />}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Risk Factor</th>
              <th className="text-center py-3 px-4 text-sm font-medium text-gray-500">Probability</th>
              <th className="text-center py-3 px-4 text-sm font-medium text-gray-500">Impact</th>
              <th className="text-center py-3 px-4 text-sm font-medium text-gray-500">Risk Score</th>
              <th className="text-center py-3 px-4 text-sm font-medium text-gray-500">Priority</th>
            </tr>
          </thead>
          <tbody>
            {analyticsData.riskHeatmap.map((risk) => (
              <tr key={risk.risk} className="border-b border-gray-50">
                <td className="py-4 px-4 font-medium text-gray-900">{risk.risk}</td>
                <td className="py-4 px-4 text-center">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    risk.probability === 'High' ? 'bg-red-100 text-red-700' :
                    risk.probability === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {risk.probability}
                  </span>
                </td>
                <td className="py-4 px-4 text-center">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    risk.impact === 'High' ? 'bg-red-100 text-red-700' :
                    risk.impact === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {risk.impact}
                  </span>
                </td>
                <td className="py-4 px-4 text-center">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full font-bold text-white" style={{
                    backgroundColor: risk.score >= 8 ? '#ef4444' : risk.score >= 5 ? '#f59e0b' : '#22c55e'
                  }}>
                    {risk.score}
                  </div>
                </td>
                <td className="py-4 px-4 text-center">
                  <ProgressBar value={risk.score * 10} color={risk.score >= 8 ? 'bg-red-500' : risk.score >= 5 ? 'bg-yellow-500' : 'bg-green-500'} height="h-2" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  </div>
);

// 11. About the Project
const AboutProject: React.FC = () => (
  <div className="space-y-8 max-w-5xl mx-auto">
    <div className="text-center">
      <div className="inline-flex items-center gap-3 px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-medium mb-4">
        <Sparkles size={16} />
        Portronics Logistics & ESG Intelligence Platform
      </div>
      <h1 className="text-4xl font-bold text-gray-900 mb-4">Project Vision</h1>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto">
        An enterprise-grade AI-powered logistics decision support system designed to optimize 
        transportation costs, improve courier performance, and track ESG impact.
      </p>
    </div>

    {/* Business Problem */}
    <Card title="The Business Challenge" icon={<AlertTriangle size={20} />}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-4 bg-red-50 rounded-lg">
          <div className="text-3xl font-bold text-red-600 mb-2">₹2.8M+</div>
          <div className="text-sm text-gray-600">Monthly logistics spend requiring optimization</div>
        </div>
        <div className="p-4 bg-yellow-50 rounded-lg">
          <div className="text-3xl font-bold text-yellow-600 mb-2">8+ Partners</div>
          <div className="text-sm text-gray-600">Courier partners needing performance comparison</div>
        </div>
        <div className="p-4 bg-blue-50 rounded-lg">
          <div className="text-3xl font-bold text-blue-600 mb-2">1,247 tons</div>
          <div className="text-sm text-gray-600">CO₂ emissions requiring reduction strategies</div>
        </div>
      </div>
    </Card>

    {/* Solution Architecture */}
    <Card title="System Architecture" icon={<Layers size={20} />}>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { layer: 'Data Layer', items: ['Shipment Data', 'Courier APIs', 'Warehouse Systems', 'IoT Sensors'], color: 'blue' },
          { layer: 'Analytics Layer', items: ['ML Models', 'Statistical Analysis', 'Pattern Recognition', 'Forecasting'], color: 'purple' },
          { layer: 'Intelligence Layer', items: ['AI Recommendations', 'Optimization Engine', 'Risk Assessment', 'ESG Scoring'], color: 'orange' },
          { layer: 'Presentation Layer', items: ['Dashboards', 'Reports', 'Alerts', 'APIs'], color: 'green' }
        ].map((layer) => (
          <div key={layer.layer} className={`p-4 rounded-xl ${
            layer.color === 'blue' ? 'bg-blue-50 border border-blue-200' :
            layer.color === 'purple' ? 'bg-purple-50 border border-purple-200' :
            layer.color === 'orange' ? 'bg-orange-50 border border-orange-200' :
            'bg-green-50 border border-green-200'
          }`}>
            <h4 className="font-semibold text-gray-900 mb-3">{layer.layer}</h4>
            <ul className="space-y-2">
              {layer.items.map(item => (
                <li key={item} className="text-sm text-gray-600 flex items-center gap-2">
                  <CheckCircle size={14} className={
                    layer.color === 'blue' ? 'text-blue-500' :
                    layer.color === 'purple' ? 'text-purple-500' :
                    layer.color === 'orange' ? 'text-orange-500' :
                    'text-green-500'
                  } />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Card>

    {/* Technology Stack */}
    <Card title="Technology Stack" icon={<Cpu size={20} />}>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { category: 'Frontend', techs: ['React 19', 'TypeScript', 'Tailwind CSS', 'Framer Motion'] },
          { category: 'Visualization', techs: ['Recharts', 'D3.js', 'Custom SVG', 'Interactive Charts'] },
          { category: 'Analytics', techs: ['Statistical Models', 'ML Algorithms', 'Forecasting', 'Optimization'] },
          { category: 'Architecture', techs: ['Component-Based', 'State Management', 'API Integration', 'Real-time'] }
        ].map((stack) => (
          <div key={stack.category}>
            <h4 className="font-semibold text-gray-900 mb-3">{stack.category}</h4>
            <ul className="space-y-2">
              {stack.techs.map(tech => (
                <li key={tech} className="text-sm text-gray-600 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Card>

    {/* Business Value */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card title="Business Value Delivered" icon={<DollarSign size={20} />}>
        <div className="space-y-4">
          {[
            { metric: 'Cost Reduction', value: '11.8%', description: 'Monthly logistics cost optimization' },
            { metric: 'SLA Improvement', value: '+2.1%', description: 'On-time delivery performance' },
            { metric: 'Savings Identified', value: '₹335K', description: 'Monthly optimization opportunities' },
            { metric: 'Decision Speed', value: '10x', description: 'Faster courier selection process' }
          ].map((item) => (
            <div key={item.metric} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">{item.value}</div>
              <div>
                <div className="font-medium text-gray-900">{item.metric}</div>
                <div className="text-sm text-gray-500">{item.description}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card title="ESG Value Delivered" icon={<Leaf size={20} />}>
        <div className="space-y-4">
          {[
            { metric: 'CO₂ Reduction', value: '391 tons', description: 'Annual emission reduction potential' },
            { metric: 'ESG Score', value: '+9.1 pts', description: 'Year-over-year improvement' },
            { metric: 'Sustainable Packaging', value: '67.8%', description: 'Adoption rate achieved' },
            { metric: 'Paperless Logistics', value: '89.2%', description: 'Digital documentation rate' }
          ].map((item) => (
            <div key={item.metric} className="flex items-center gap-4 p-3 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{item.value}</div>
              <div>
                <div className="font-medium text-gray-900">{item.metric}</div>
                <div className="text-sm text-gray-500">{item.description}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>

    {/* Future Roadmap */}
    <Card title="AI Roadmap" icon={<Brain size={20} />}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { phase: 'Phase 1', title: 'Predictive Analytics', items: ['Demand Forecasting', 'Delay Prediction', 'Cost Projection'], timeline: 'Q1 2025' },
          { phase: 'Phase 2', title: 'Prescriptive AI', items: ['Auto-optimization', 'Dynamic Routing', 'Smart Allocation'], timeline: 'Q2 2025' },
          { phase: 'Phase 3', title: 'Autonomous Operations', items: ['Self-learning Models', 'Auto-execution', 'Continuous Optimization'], timeline: 'Q3 2025' }
        ].map((phase) => (
          <div key={phase.phase} className="p-4 border border-gray-200 rounded-xl">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-orange-600">{phase.phase}</span>
              <span className="text-xs text-gray-500">{phase.timeline}</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-3">{phase.title}</h4>
            <ul className="space-y-2">
              {phase.items.map(item => (
                <li key={item} className="text-sm text-gray-600 flex items-center gap-2">
                  <ChevronRight size={14} className="text-orange-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Card>

    {/* KPIs */}
    <Card title="Key Performance Indicators" icon={<Target size={20} />}>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {[
          { kpi: 'On-Time Delivery', target: '95%', current: '94.7%' },
          { kpi: 'Cost/Shipment', target: '₹60', current: '₹62.35' },
          { kpi: 'ESG Score', target: '90', current: '87.3' },
          { kpi: 'SLA Compliance', target: '95%', current: '94.2%' },
          { kpi: 'Damage Rate', target: '<1%', current: '0.8%' },
          { kpi: 'RTO Rate', target: '<2%', current: '2.4%' }
        ].map((item) => (
          <div key={item.kpi} className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-xs text-gray-500 mb-2">{item.kpi}</div>
            <div className="text-lg font-bold text-gray-900">{item.current}</div>
            <div className="text-xs text-gray-400">Target: {item.target}</div>
          </div>
        ))}
      </div>
    </Card>
  </div>
);

// ============================================
// MAIN APP COMPONENT
// ============================================

const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState('executive');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navigation = [
    { id: 'executive', name: 'Executive Dashboard', icon: LayoutDashboard },
    { id: 'courier', name: 'Courier Performance', icon: Truck },
    { id: 'transport', name: 'Cost Optimization', icon: DollarSign },
    { id: 'ai-recommend', name: 'AI Recommendations', icon: Brain },
    { id: 'warehouse', name: 'Warehouse Intelligence', icon: Warehouse },
    { id: 'tracking', name: 'Shipment Tracking', icon: MapPin },
    { id: 'esg', name: 'ESG Dashboard', icon: Leaf },
    { id: 'carbon', name: 'Carbon Simulator', icon: Calculator },
    { id: 'ai-esg', name: 'AI ESG Insights', icon: Sparkles },
    { id: 'analytics', name: 'Analytics Lab', icon: BarChart3 },
    { id: 'about', name: 'Project Vision', icon: Info }
  ];

  const renderModule = () => {
    switch (activeModule) {
      case 'executive': return <ExecutiveDashboard />;
      case 'courier': return <CourierPerformanceDashboard />;
      case 'transport': return <TransportationCostDashboard />;
      case 'ai-recommend': return <AIRecommendationEngine />;
      case 'warehouse': return <WarehouseDashboard />;
      case 'tracking': return <ShipmentTrackingDashboard />;
      case 'esg': return <ESGDashboard />;
      case 'carbon': return <CarbonSimulator />;
      case 'ai-esg': return <AIESGRecommendations />;
      case 'analytics': return <BusinessAnalyticsLab />;
      case 'about': return <AboutProject />;
      default: return <ExecutiveDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 280 : 80 }}
        className="fixed left-0 top-0 h-full bg-white border-r border-gray-200 z-50"
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
              P
            </div>
            {sidebarOpen && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="font-bold text-gray-900">Portronics</div>
                <div className="text-xs text-gray-500">PLEIP</div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100vh-4rem)]">
          {navigation.map((item) => (
            <motion.button
              key={item.id}
              whileHover={{ x: 4 }}
              onClick={() => setActiveModule(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeModule === item.id
                  ? 'bg-orange-50 text-orange-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <item.icon size={20} className={activeModule === item.id ? 'text-orange-500' : 'text-gray-400'} />
              {sidebarOpen && (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  {item.name}
                </motion.span>
              )}
              {activeModule === item.id && sidebarOpen && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="ml-auto"
                >
                  <ChevronRight size={16} />
                </motion.div>
              )}
            </motion.button>
          ))}
        </nav>
      </motion.aside>

      {/* Main Content */}
      <main 
        className="transition-all duration-300"
        style={{ marginLeft: sidebarOpen ? 280 : 80 }}
      >
        {/* Top Bar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search shipments, orders, analytics..."
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 w-96"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell size={20} className="text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Settings size={20} className="text-gray-600" />
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
              <div className="w-9 h-9 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-medium">
                <User size={18} />
              </div>
              <div className="hidden md:block">
                <div className="text-sm font-medium text-gray-900">Admin User</div>
                <div className="text-xs text-gray-500">Logistics Manager</div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              {renderModule()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default App;
