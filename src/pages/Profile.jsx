import { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';
import {
  Bell, Volume2, Moon, CloudUpload, Download, Upload,
  Info, FileText, Shield, Trash2, ChevronRight,
} from 'lucide-react';

function SettingRow({ icon, iconBg, iconColor, title, description, right }) {
  return (
    <div className="flex items-center gap-4 py-3.5 px-5">
      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: iconBg }}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-800">{title}</p>
        <p className="text-xs text-gray-400 mt-0.5">{description}</p>
      </div>
      <div className="flex-shrink-0">{right}</div>
    </div>
  );
}

function Toggle({ checked, onChange, disabled }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={`relative w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none ${
        checked ? 'bg-primary' : 'bg-gray-200'
      } ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );
}

function SectionHeader({ label }) {
  return (
    <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest px-1 mb-2 mt-6">
      {label}
    </p>
  );
}

function ActionRow({ icon, iconBg, title, description, onClick, danger }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-4 py-3.5 px-5 hover:bg-gray-50 transition-colors text-left"
    >
      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: iconBg }}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-semibold ${danger ? 'text-red-500' : 'text-gray-800'}`}>{title}</p>
        <p className="text-xs text-gray-400 mt-0.5">{description}</p>
      </div>
      <ChevronRight size={16} className={danger ? 'text-red-400' : 'text-gray-300'} />
    </button>
  );
}

const comingSoon = () => alert('Coming soon!');

export default function Profile() {
  const { userName, saveUserName } = useUser();
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { setName(userName); }, [userName]);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    const ok = saveUserName(name.trim());
    setSaving(false);
    if (ok) { setSaved(true); setTimeout(() => setSaved(false), 2000); }
  };

  return (
    <div className="max-w-lg mx-auto pb-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Profile</h1>

      {/* Avatar */}
      <div className="flex justify-center mb-8">
        <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center">
          <span className="text-white font-bold text-4xl">
            {name ? name.charAt(0).toUpperCase() : 'P'}
          </span>
        </div>
      </div>

      {/* Name */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-3">
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            />
          </div>
          <button
            type="submit"
            disabled={saving || !name.trim()}
            className="w-full bg-primary text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-primary-dark transition-colors disabled:opacity-50"
          >
            {saving ? 'Saving...' : saved ? '✓ Saved!' : 'Save Name'}
          </button>
        </form>
      </div>

      <button
        onClick={comingSoon}
        className="w-full bg-white border border-gray-200 text-gray-700 py-2.5 rounded-xl font-semibold text-sm hover:bg-gray-50 transition-colors mb-2"
      >
        Login / Sign Up
      </button>

      {/* Notifications */}
      <SectionHeader label="Notifications" />
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-50">
        <SettingRow
          icon={<Bell size={18} color="#6366f1" />}
          iconBg="#e0e7ff"
          title="Push Notifications"
          description="Receive notifications for reminders and tasks"
          right={<Toggle checked={false} disabled />}
        />
        <SettingRow
          icon={<Volume2 size={18} color="#8b5cf6" />}
          iconBg="#ede9fe"
          title="Sound"
          description="Play sound with notifications"
          right={<Toggle checked={false} disabled />}
        />
      </div>

      {/* Appearance */}
      <SectionHeader label="Appearance" />
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-50">
        <SettingRow
          icon={<Moon size={18} color="#6366f1" />}
          iconBg="#e0e7ff"
          title="Dark Mode"
          description="Enable dark theme"
          right={<Toggle checked={false} disabled />}
        />
      </div>

      {/* Data & Storage */}
      <SectionHeader label="Data & Storage" />
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-50 overflow-hidden">
        <SettingRow
          icon={<CloudUpload size={18} color="#10b981" />}
          iconBg="#d1fae5"
          title="Auto Backup"
          description="Automatically backup your data"
          right={<Toggle checked={false} disabled />}
        />
        <ActionRow
          icon={<Download size={18} color="#3b82f6" />}
          iconBg="#dbeafe"
          title="Export Data"
          description="Export all your data to a file"
          onClick={comingSoon}
        />
        <ActionRow
          icon={<Upload size={18} color="#f59e0b" />}
          iconBg="#fef3c7"
          title="Import Data"
          description="Import data from a file"
          onClick={comingSoon}
        />
      </div>

      {/* About */}
      <SectionHeader label="About" />
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-50 overflow-hidden">
        <ActionRow
          icon={<Info size={18} color="#6366f1" />}
          iconBg="#e0e7ff"
          title="About App"
          description="AI Tools v1.0.0"
          onClick={() => alert('AI Tools v1.0.0\n\nA productivity suite to help you manage your daily tasks, finances, and time.')}
        />
        <ActionRow
          icon={<FileText size={18} color="#8b5cf6" />}
          iconBg="#ede9fe"
          title="Privacy Policy"
          description="Read our privacy policy"
          onClick={comingSoon}
        />
        <ActionRow
          icon={<Shield size={18} color="#10b981" />}
          iconBg="#d1fae5"
          title="Terms of Service"
          description="Read our terms of service"
          onClick={comingSoon}
        />
      </div>

      {/* Danger Zone */}
      <SectionHeader label="Danger Zone" />
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <ActionRow
          icon={<Trash2 size={18} color="#ef4444" />}
          iconBg="#fee2e2"
          title="Clear All Data"
          description="Delete all app data permanently"
          onClick={comingSoon}
          danger
        />
      </div>

      <p className="text-center text-xs text-gray-400 mt-8">
        Made with ♥ for productivity
      </p>
    </div>
  );
}
