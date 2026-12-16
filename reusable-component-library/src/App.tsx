import React, { useState } from 'react';
import { Button } from './components/Button/Button';
import { Input } from './components/Input/Input';
import { Modal } from './components/Modal/Modal';
import { Dropdown, DropdownOption } from './components/Dropdown/Dropdown';
import { Table } from './components/Table/Table';
import { ToggleSwitch } from './components/FormControl/ToggleSwitch';
import { Layers, CheckCircle2, Shield } from 'lucide-react';

interface MockRow {
  id: string;
  name: string;
  role: string;
  status: string;
}

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDropdown, setSelectedDropdown] = useState<DropdownOption | undefined>();
  const [toggleActive, setToggleActive] = useState(true);
  const [inputValue, setInputValue] = useState('');

  const dropdownOptions: DropdownOption[] = [
    { label: 'Senior Frontend Architect', value: 'fe-lead' },
    { label: 'UI Software Engineer', value: 'ui-eng' },
    { label: 'Quality Assurance Lead', value: 'qa-lead' }
  ];

  const tableData: MockRow[] = [
    { id: 'usr-1', name: 'Vengadesan', role: 'Lead Technology', status: 'Active' },
    { id: 'usr-2', name: 'Alex Vance', role: 'UI Architect', status: 'Active' },
    { id: 'usr-3', name: 'Sarah Chen', role: 'Design Technologist', status: 'Inactive' }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Apex Design System</h1>
            <p className="text-xs text-slate-400">Project 3 • Reusable UI Component Library</p>
          </div>
        </div>
      </header>

      <main className="flex-1 p-6 max-w-5xl w-full mx-auto space-y-8">
        {/* Buttons Showcase */}
        <section className="bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-4">
          <h2 className="text-lg font-bold text-white border-b border-slate-800 pb-2">1. Accessible Buttons</h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="primary">Primary Action</Button>
            <Button variant="secondary">Secondary Action</Button>
            <Button variant="danger">Delete Entity</Button>
            <Button variant="ghost">Ghost Option</Button>
            <Button isLoading>Loading State</Button>
          </div>
        </section>

        {/* Form Controls Showcase */}
        <section className="bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-4">
          <h2 className="text-lg font-bold text-white border-b border-slate-800 pb-2">2. Inputs & Form Controls</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="User Full Name"
              placeholder="e.g. Vengadesan"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              helperText="Enforces system naming convention."
            />
            <Input
              label="Email Address"
              value="invalid-email@"
              error="Please supply a valid corporate domain."
            />
          </div>
          <div className="pt-2">
            <ToggleSwitch
              label="Enable System Maintenance Mode"
              checked={toggleActive}
              onChange={setToggleActive}
            />
          </div>
        </section>

        {/* Dropdowns & Modals Showcase */}
        <section className="bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-4">
          <h2 className="text-lg font-bold text-white border-b border-slate-800 pb-2">3. Popups & Menus</h2>
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="w-full md:w-auto">
              <p className="text-xs font-semibold text-slate-400 uppercase mb-2">Dropdown Selector</p>
              <Dropdown
                options={dropdownOptions}
                selectedOption={selectedDropdown}
                onSelect={setSelectedDropdown}
              />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase mb-2">Overlay Modal</p>
              <Button onClick={() => setIsModalOpen(true)}>Open Dialog Modal</Button>
            </div>
          </div>
        </section>

        {/* Tables Showcase */}
        <section className="bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-4">
          <h2 className="text-lg font-bold text-white border-b border-slate-800 pb-2">4. Data Table Component</h2>
          <Table
            data={tableData}
            keyExtractor={(row) => row.id}
            columns={[
              { header: 'ID', accessor: 'id' },
              { header: 'Name', accessor: 'name' },
              { header: 'Role', accessor: 'role' },
              {
                header: 'Status',
                accessor: (row) => (
                  <span className={`px-2 py-0.5 text-xs font-semibold rounded ${row.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-400'}`}>
                    {row.status}
                  </span>
                )
              }
            ]}
          />
        </section>
      </main>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Confirmation Overlay">
        <div className="space-y-4 text-sm text-slate-300">
          <p>This accessible modal traps focus and closes via backdrop tap or ESC key.</p>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Dismiss</Button>
            <Button variant="primary" onClick={() => setIsModalOpen(false)}>Confirm Action</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
