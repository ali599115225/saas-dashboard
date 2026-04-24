"use client";

import { useState } from "react";
import ProtectedPage from "@/components/ProtectedPage";
import { useSettings } from "@/hooks/useSettings";

import GeneralTab from "./tabs/GeneralTab";
import BrandingTab from "./tabs/BrandingTab";
import EmailTab from "./tabs/EmailTab";
import SmsTab from "./tabs/SmsTab";
import ApiTab from "./tabs/ApiTab";
import SecurityTab from "./tabs/SecurityTab";
import MaintenanceTab from "./tabs/MaintenanceTab";

export default function SettingsPage() {
  const { settings, loading, message, save } = useSettings();
  const [tab, setTab] = useState("general");

  const tabs = [
    { id: "general", label: "General" },
    { id: "branding", label: "Branding" },
    { id: "email", label: "Email (SMTP)" },
    { id: "sms", label: "SMS" },
    { id: "api", label: "API Keys" },
    { id: "security", label: "Security" },
    { id: "maintenance", label: "Maintenance" },
  ];

  return (
    <ProtectedPage permission="settings.view">
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6">Settings</h1>

        {message && (
          <div className="mb-4 p-3 bg-green-600 text-white rounded">
            {message}
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-3 mb-6 border-b dark:border-gray-700 pb-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              className={`px-4 py-2 rounded ${
                tab === t.id
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700"
              }`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow">
          {loading ? (
            <p>Loading...</p>
          ) : (
            <>
              {tab === "general" && <GeneralTab settings={settings} save={save} />}
              {tab === "branding" && <BrandingTab settings={settings} save={save} />}
              {tab === "email" && <EmailTab settings={settings} save={save} />}
              {tab === "sms" && <SmsTab settings={settings} save={save} />}
              {tab === "api" && <ApiTab settings={settings} save={save} />}
              {tab === "security" && <SecurityTab settings={settings} save={save} />}
              {tab === "maintenance" && <MaintenanceTab settings={settings} save={save} />}
            </>
          )}
        </div>
      </div>
    </ProtectedPage>
  );
}
