import React, { useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import { AccountSummaryCards } from "./components/dashboard/AccountSummaryCards";
import { FlowTrendChart } from "./components/dashboard/FlowTrendChart";
import { QuickLauncher } from "./components/dashboard/QuickLauncher";
import { FilterBar } from "./components/transactions/FilterBar";
import { TransactionsTable } from "./components/transactions/TransactionsTable";
import { DetailModal } from "./components/transactions/DetailModal";
import { MultiStepForm } from "./components/transfers/MultiStepForm";
import { SpendingPieChart } from "./components/analytics/SpendingPieChart";
import { Building2 } from "lucide-react";

const DashboardContent = () => {
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "transactions" | "transfers" | "analytics"
  >("dashboard");
  const { transactions } = useApp();

  // Filters State
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch =
      t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      categoryFilter === "All" || t.category === categoryFilter;
    const matchesStatus = statusFilter === "All" || t.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Navigation */}
      <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">
              Vengadesan Banking Operations
            </h1>
            <p className="text-xs text-slate-400">
              Enterprise Operations Dashboard
            </p>
          </div>
        </div>

        <nav className="flex items-center space-x-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
          {(
            ["dashboard", "transactions", "transfers", "analytics"] as const
          ).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition ${
                activeTab === tab
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </header>

      {/* Main View */}
      <main className="flex-1 p-6 max-w-7xl w-full mx-auto space-y-6">
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            <AccountSummaryCards />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <FlowTrendChart />
              </div>
              <div>
                <QuickLauncher onNavigate={(tab) => setActiveTab(tab as any)} />
              </div>
            </div>
          </div>
        )}

        {activeTab === "transactions" && (
          <div className="space-y-4">
            <FilterBar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              categoryFilter={categoryFilter}
              setCategoryFilter={setCategoryFilter}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
            />
            <TransactionsTable transactions={filteredTransactions} />
          </div>
        )}

        {activeTab === "transfers" && (
          <div className="max-w-xl mx-auto">
            <MultiStepForm />
          </div>
        )}

        {activeTab === "analytics" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SpendingPieChart />
            <FlowTrendChart />
          </div>
        )}
      </main>

      <DetailModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <DashboardContent />
    </AppProvider>
  );
}
