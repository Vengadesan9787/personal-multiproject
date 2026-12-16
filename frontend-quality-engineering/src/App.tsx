import React, { useState } from "react";
import {
  Shield,
  Lock,
  Search,
  UserCheck,
  AlertCircle,
  LogOut,
  CheckCircle2,
} from "lucide-react";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Dashboard state
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Customer Form state
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerType, setCustomerType] = useState("Enterprise");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  const mockRecords = [
    {
      id: "REC-101",
      name: "Acme Global Financials",
      category: "Enterprise",
      status: "Active",
    },
    {
      id: "REC-102",
      name: "Apex Cloud Solutions",
      category: "Mid-Market",
      status: "Pending",
    },
    {
      id: "REC-103",
      name: "Starlight Tech Inc",
      category: "Enterprise",
      status: "Inactive",
    },
    {
      id: "REC-104",
      name: "Nexus Cyber Security",
      category: "Startup",
      status: "Active",
    },
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");

    if (
      userEmail === "qa.engineer@company.com" &&
      password === "SecurePass123!"
    ) {
      setIsAuthenticated(true);
    } else {
      setLoginError("Invalid security credentials. Check email or password.");
    }
  };

  const handleCreateCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!customerName.trim()) {
      setFormError("Customer organization name is required.");
      return;
    }
    if (!customerEmail.includes("@")) {
      setFormError("Please enter a valid corporate email address.");
      return;
    }

    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setCustomerName("");
      setCustomerEmail("");
    }, 3000);
  };

  const filteredRecords = mockRecords.filter((r) => {
    const matchesSearch =
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl w-full max-w-md space-y-6 shadow-2xl">
          <div className="text-center space-y-2">
            <div className="inline-flex bg-blue-600/20 p-3 rounded-xl border border-blue-500/30 text-blue-400">
              <Shield className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold text-white">
              Quality Engineering Portal
            </h1>
            <p className="text-xs text-slate-400">
              Enterprise Access Security Console
            </p>
          </div>

          {loginError && (
            <div
              data-testid="login-error-alert"
              className="p-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg text-xs flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="email-input"
                className="block text-xs font-semibold uppercase text-slate-400 mb-1"
              >
                Email Address
              </label>
              <input
                id="email-input"
                type="email"
                placeholder="qa.engineer@company.com"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="password-input"
                className="block text-xs font-semibold uppercase text-slate-400 mb-1"
              >
                Password
              </label>
              <input
                id="password-input"
                type="password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg text-sm transition flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" /> Sign In to Workspace
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">
              Quality Engineering Hub
            </h1>
            <p className="text-xs text-slate-400">
              Authenticated Operational Testing Console
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsAuthenticated(false)}
          data-testid="logout-button"
          className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition"
        >
          <LogOut className="w-3.5 h-3.5" /> Sign Out
        </button>
      </header>

      <main className="flex-1 p-6 max-w-6xl w-full mx-auto space-y-8">
        {/* Navigation & Search Section */}
        <section className="bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Search className="w-5 h-5 text-blue-400" /> Customer Registry &
            Search
          </h2>

          <div className="flex flex-col md:flex-row gap-4 justify-between">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search by customer name or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="search-input"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-4 pr-4 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              data-testid="status-filter-select"
              className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-blue-500"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <div className="overflow-x-auto border border-slate-800 rounded-lg">
            <table
              className="w-full text-left text-sm text-slate-300"
              data-testid="records-table"
            >
              <thead className="bg-slate-950 text-slate-400 text-xs uppercase border-b border-slate-800">
                <tr>
                  <th className="p-3">Record ID</th>
                  <th className="p-3">Organization Name</th>
                  <th className="p-3">Tier</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredRecords.length > 0 ? (
                  filteredRecords.map((r) => (
                    <tr key={r.id} className="hover:bg-slate-800/50">
                      <td className="p-3 font-mono text-xs text-blue-400">
                        {r.id}
                      </td>
                      <td className="p-3 font-semibold text-white">{r.name}</td>
                      <td className="p-3">
                        <span className="text-xs px-2 py-0.5 bg-slate-800 rounded">
                          {r.category}
                        </span>
                      </td>
                      <td className="p-3">
                        <span
                          className={`text-xs px-2.5 py-0.5 rounded font-semibold ${
                            r.status === "Active"
                              ? "bg-emerald-500/10 text-emerald-400"
                              : "bg-amber-500/10 text-amber-400"
                          }`}
                        >
                          {r.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="p-6 text-center text-slate-500"
                      data-testid="no-records-message"
                    >
                      No customer records match filter query.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Customer Onboarding Form */}
        <section className="bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-blue-400" /> Onboard New
            Organization
          </h2>

          {formSubmitted && (
            <div
              data-testid="form-success-alert"
              className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-lg flex items-center gap-3"
            >
              <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm font-semibold">
                Customer record successfully provisioned!
              </p>
            </div>
          )}

          {formError && (
            <div
              data-testid="form-error-alert"
              className="p-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg text-xs flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          <form onSubmit={handleCreateCustomer} className="space-y-4 max-w-xl">
            <div>
              <label
                htmlFor="customer-name-input"
                className="block text-xs font-semibold uppercase text-slate-400 mb-1"
              >
                Organization Name
              </label>
              <input
                id="customer-name-input"
                type="text"
                placeholder="e.g., Cyberdyne Systems"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                data-testid="customer-name-input"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="customer-email-input"
                className="block text-xs font-semibold uppercase text-slate-400 mb-1"
              >
                Contact Email
              </label>
              <input
                id="customer-email-input"
                type="email"
                placeholder="contact@cyberdyne.com"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                data-testid="customer-email-input"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="customer-tier-select"
                className="block text-xs font-semibold uppercase text-slate-400 mb-1"
              >
                Account Tier
              </label>
              <select
                id="customer-tier-select"
                value={customerType}
                onChange={(e) => setCustomerType(e.target.value)}
                data-testid="customer-tier-select"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-blue-500"
              >
                <option value="Enterprise">Enterprise</option>
                <option value="Mid-Market">Mid-Market</option>
                <option value="Startup">Startup</option>
              </select>
            </div>

            <button
              type="submit"
              data-testid="submit-customer-button"
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-5 py-2.5 rounded-lg text-sm transition"
            >
              Provision Customer
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
