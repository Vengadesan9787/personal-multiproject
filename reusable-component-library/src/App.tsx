import { useState } from 'react';
import { Button } from './components/Button/Button';
import { Input } from './components/Input/Input';
import { Modal } from './components/Modal/Modal';
import { Dropdown, DropdownOption } from './components/Dropdown/Dropdown';
import { Table } from './components/Table/Table';
import { ToggleSwitch } from './components/FormControl/ToggleSwitch';
import { Layers } from 'lucide-react';
import { ToastProvider, useToast } from './components/Toast/Toast';
import { Tabs } from './components/Tabs/Tabs';
import { Tooltip } from './components/Tooltip/Tooltip';
import { Pagination } from './components/Pagination/Pagination';
import { SearchableSelect } from './components/SearchableSelect/SearchableSelect';
import { DatePicker } from './components/DatePicker/DatePicker';
import { Drawer } from './components/Drawer/Drawer';

interface MockRow {
  id: string;
  name: string;
  role: string;
  status: string;
}

function LibraryShowcase() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedDropdown, setSelectedDropdown] = useState<DropdownOption | undefined>();
  const [selectedRole, setSelectedRole] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [currentPage, setCurrentPage] = useState(2);
  const [toggleActive, setToggleActive] = useState(true);
  const [inputValue, setInputValue] = useState('');
  const { notify } = useToast();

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
            <h1 className="text-xl font-bold text-white">Vengadesan Design System</h1>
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

        <section className="bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-4">
          <h2 className="text-lg font-bold text-white border-b border-slate-800 pb-2">5. Enterprise Components</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase text-slate-400">Notifications</p>
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => notify({ title: 'Changes saved', description: 'Your workspace settings are up to date.', variant: 'success' })}>
                  Show success
                </Button>
                <Button variant="danger" onClick={() => notify({ title: 'Action failed', description: 'Please retry the request.', variant: 'error' })}>
                  Show error
                </Button>
              </div>
            </div>
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase text-slate-400">Tooltip and side panel</p>
              <div className="flex flex-wrap items-center gap-4">
                <Tooltip content="Additional details about this action">
                  <Button variant="secondary">Hover or focus me</Button>
                </Tooltip>
                <Button onClick={() => setIsDrawerOpen(true)}>Open drawer</Button>
              </div>
            </div>
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase text-slate-400">Searchable select</p>
              <SearchableSelect
                label="Assign role"
                value={selectedRole}
                onChange={setSelectedRole}
                options={[
                  { label: 'Platform Administrator', value: 'admin' },
                  { label: 'Operations Analyst', value: 'analyst' },
                  { label: 'Read-only Auditor', value: 'auditor' }
                ]}
              />
            </div>
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase text-slate-400">Date picker</p>
              <DatePicker label="Review date" helperText="Choose a date for the next review." />
            </div>
          </div>
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase text-slate-400">Tabs</p>
            <Tabs
              label="Workspace sections"
              value={activeTab}
              onChange={setActiveTab}
              items={[
                { id: 'overview', label: 'Overview', content: <p className="text-sm text-slate-300">Review team activity and workspace health.</p> },
                { id: 'members', label: 'Members', content: <p className="text-sm text-slate-300">Manage team access and role assignments.</p> },
                { id: 'audit', label: 'Audit log', content: <p className="text-sm text-slate-300">Inspect recent administrative events.</p> }
              ]}
            />
          </div>
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase text-slate-400">Pagination</p>
            <Pagination page={currentPage} pageCount={5} onPageChange={setCurrentPage} />
          </div>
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
      <Drawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} title="Workspace details">
        <p className="text-sm text-slate-300">Review settings and context in a dismissible side panel.</p>
      </Drawer>
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <LibraryShowcase />
    </ToastProvider>
  );
}
