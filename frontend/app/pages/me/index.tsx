
import { BsCreditCard, BsPlusCircle } from 'react-icons/bs';
import { FaChartBar, FaHome, FaUsers } from 'react-icons/fa';
import { FiFileText } from 'react-icons/fi';
// import { LayoutDashboard, FileText, Users, CreditCard, BarChart3, PlusCircle } from 'lucide-react';
import type { Invoice, PurchaseRequest } from '~/types/types';


const Dashboard = () => {
    // Mock data representing the system state [cite: 107]
    const [requests] = useState<PurchaseRequest[]>([
        { id: 'PR-001', itemDescription: 'Laptop - Dell Latitude', department: 'Academic Affairs', estimatedCost: 1200, status: 'Pending', dateSubmitted: '2026-01-20', requester: 'John Phiri' },
        { id: 'PR-002', itemDescription: 'Lab Chemicals', department: 'Science Dept', estimatedCost: 850, status: 'Approved', dateSubmitted: '2026-01-22', requester: 'Sarah Banda' },
    ]);

    return (
        <div className="flex h-screen bg-gray-50 font-sans">
            {/* Sidebar Navigation  */}
            <aside className="w-64 bg-blue-900 text-white p-6 hidden md:block">
                <h1 className="text-xl font-bold mb-8">DCE Procurement</h1>
                <nav className="space-y-4">
                    <NavItem icon={<FaHome size={20} />} label="Dashboard" active />
                    <NavItem icon={<FiFileText size={20} />} label="Requests" />
                    <NavItem icon={<FaUsers size={20} />} label="Vendors" />
                    <NavItem icon={<BsCreditCard size={20} />} label="Payments" />
                    <NavItem icon={<FaChartBar size={20} />} label="Reports" />
                </nav>
            </aside>

            {/* Main Content [cite: 156] */}
            <main className="flex-1 overflow-y-auto p-8">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h2 className="text-2xl font-semibold text-gray-800">Operational Overview</h2>
                        <p className="text-gray-500 text-sm">Real-time expenditure and workflow tracking</p>
                    </div>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition">
                        <BsPlusCircle size={18} /> New Purchase Request
                    </button>
                </header>

                {/* Stats Cards [cite: 175] */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <StatCard title="Total Expenditure" value="MK 4,500,000" trend="+12%" />
                    <StatCard title="Pending Approvals" value="8" color="text-orange-600" />
                    <StatCard title="Active Vendors" value="45" />
                </div>

                {/* Request Table [cite: 181, 182] */}
                <section className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                        <h3 className="font-bold text-gray-700">Recent Purchase Requests</h3>
                        <span className="text-blue-600 text-sm font-medium cursor-pointer">View All</span>
                    </div>
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-gray-400 uppercase text-xs font-semibold">
                            <tr>
                                <th className="px-6 py-4">Request ID</th>
                                <th className="px-6 py-4">Item</th>
                                <th className="px-6 py-4">Department</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Cost (USD)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {requests.map((req) => (
                                <tr key={req.id} className="hover:bg-gray-50 transition">
                                    <td className="px-6 py-4 font-medium text-blue-600">{req.id}</td>
                                    <td className="px-6 py-4 text-gray-700">{req.itemDescription}</td>
                                    <td className="px-6 py-4 text-gray-500 text-sm">{req.department}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${req.status === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                                            }`}>
                                            {req.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 font-semibold text-gray-700">${req.estimatedCost}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>

                <ProcurementTables />

                <AnalyticsSection />
            </main>
        </div>
    );
};

// Sub-components for clean UI architecture [cite: 194, 195]
const NavItem = ({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) => (
    <div className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition ${active ? 'bg-blue-800 text-white' : 'text-blue-300 hover:bg-blue-800 hover:text-white'}`}>
        {icon}
        <span className="font-medium">{label}</span>
    </div>
);

const StatCard = ({ title, value, trend, color = "text-gray-800" }: { title: string, value: string, trend?: string, color?: string }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <p className="text-gray-500 text-sm mb-1">{title}</p>
        <div className="flex items-baseline gap-2">
            <h4 className={`text-2xl font-bold ${color}`}>{value}</h4>
            {trend && <span className="text-green-500 text-xs font-medium">{trend}</span>}
        </div>
    </div>
);

export default Dashboard;

import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { FaFileInvoiceDollar, FaHandshake, FaChartLine } from 'react-icons/fa';
import { FiPackage, FiAlertCircle } from 'react-icons/fi';
import { BsCheck2All, BsArrowRight } from 'react-icons/bs';

// Mock Data for Charts
const expenditureData = [
    { month: 'Jan', amount: 4000 },
    { month: 'Feb', amount: 3000 },
    { month: 'Mar', amount: 5000 },
    { month: 'Apr', amount: 2780 },
];

const vendorStatusData = [
    { name: 'Compliant', value: 35 },
    { name: 'Non-Compliant', value: 10 },
];

const COLORS = ['#0088FE', '#FF8042'];

const AnalyticsSection = () => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Expenditure Trend Chart */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-gray-700 font-bold mb-4 flex items-center gap-2">
                    <FaChartLine className="text-blue-600" /> Monthly Expenditure (MK)
                </h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={expenditureData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="month" axisLine={false} tickLine={false} />
                            <YAxis axisLine={false} tickLine={false} />
                            <Tooltip />
                            <Line type="monotone" dataKey="amount" stroke="#1E40AF" strokeWidth={3} dot={{ r: 6 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Vendor Compliance Pie Chart */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-gray-700 font-bold mb-4 flex items-center gap-2">
                    <FaHandshake className="text-blue-600" /> Vendor Compliance Overview
                </h3>
                <div className="h-64 flex justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie data={vendorStatusData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                                {vendorStatusData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};



const ProcurementTables = () => {
    const invoices: Invoice[] = [
        { id: 'INV-102', vendorName: 'Zomba Stationeries', amount: 450, status: 'Pending', dateReceived: '2026-01-25', purchaseOrderId: 'PO-88' },
        { id: 'INV-105', vendorName: 'Global Tech Ltd', amount: 1200, status: 'Paid', dateReceived: '2026-01-20', purchaseOrderId: 'PO-90' },
    ];

    return (
        <div className="space-y-8">
            {/* Invoices Table */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                    <h3 className="font-bold text-gray-700 flex items-center gap-2">
                        <FaFileInvoiceDollar className="text-blue-600" /> Vendor Invoices
                    </h3>
                    <button className="text-sm text-blue-600 font-medium flex items-center gap-1">
                        Process Payments <BsArrowRight />
                    </button>
                </div>
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-400 text-xs font-semibold uppercase">
                        <tr>
                            <th className="px-6 py-4">Invoice ID</th>
                            <th className="px-6 py-4">Vendor</th>
                            <th className="px-6 py-4">Amount</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Link to PO</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {invoices.map((inv) => (
                            <tr key={inv.id} className="hover:bg-gray-50 transition">
                                <td className="px-6 py-4 font-medium">{inv.id}</td>
                                <td className="px-6 py-4 text-gray-700">{inv.vendorName}</td>
                                <td className="px-6 py-4 font-semibold">${inv.amount}</td>
                                <td className="px-6 py-4">
                                    <span className={`flex items-center gap-1 text-xs font-bold ${inv.status === 'Paid' ? 'text-green-600' : 'text-orange-600'
                                        }`}>
                                        {inv.status === 'Paid' ? <BsCheck2All /> : <FiAlertCircle />} {inv.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-blue-500 underline text-sm cursor-pointer">{inv.purchaseOrderId}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            {/* Quotation Comparison Summary Table */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                    <h3 className="font-bold text-gray-700 flex items-center gap-2">
                        <FiPackage className="text-blue-600" /> Pending Quotation Comparisons
                    </h3>
                </div>
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-400 text-xs font-semibold uppercase">
                        <tr>
                            <th className="px-6 py-4">Vendor Name</th>
                            <th className="px-6 py-4">Quoted Price</th>
                            <th className="px-6 py-4">Compliance Status</th>
                            <th className="px-6 py-4">Est. Delivery</th>
                            <th className="px-6 py-4">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        <tr className="bg-blue-50/30">
                            <td className="px-6 py-4 font-medium">Southern Electronics</td>
                            <td className="px-6 py-4 font-bold text-gray-800">$1,100</td>
                            <td className="px-6 py-4"><span className="text-green-600 text-xs font-bold uppercase">Verified</span></td>
                            <td className="px-6 py-4">3 Days</td>
                            <td className="px-6 py-4">
                                <button className="bg-blue-600 text-white text-xs px-3 py-1 rounded-md">Recommend</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </section>
        </div>
    );
};