"use client";

import { useState } from "react";
import { Brain, Building2, Bell, Globe, Plus, X, Radio, Upload } from "lucide-react";
import { toast } from "sonner";
import { DemoActionGuard } from "@/components/demo/demo-action-guard";
import { ProviderCard } from "@/components/settings/provider-card";
import { DEFAULT_MODELS, PROVIDER_INFO } from "@/types/settings";
import type { AiProvider } from "@/types/settings";

export default function DemoSettingsPage() {
  const [selectedProvider, setSelectedProvider] = useState<AiProvider>("openai");
  const [apiKey, setApiKey] = useState("sk-••••••••••••••••");
  const [defaultModel, setDefaultModel] = useState("gpt-4o");
  const [baseUrl, setBaseUrl] = useState("");
  const [orgName, setOrgName] = useState("Acme Digital Agency");
  const [primaryColor, setPrimaryColor] = useState("#003ec7");
  const [tagline, setTagline] = useState("We build brands that matter.");
  const [description, setDescription] = useState("A full-service digital agency specializing in brand strategy, web development, and growth marketing.");
  const [services, setServices] = useState<string[]>([
    "Brand Strategy",
    "Web Development",
    "UI/UX Design",
    "SEO & Content Marketing",
    "Social Media Management",
    "Paid Advertising",
  ]);
  const [website, setWebsite] = useState("https://acme-digital.example.com");
  const [newService, setNewService] = useState("");

  const isLocalLLM = selectedProvider === "local_llm";
  const PROVIDERS: AiProvider[] = ["openai", "anthropic", "groq", "gemini", "openrouter", "deepseek", "local_llm"];

  const addService = () => {
    const trimmed = newService.trim();
    if (trimmed && !services.includes(trimmed)) {
      setServices([...services, trimmed]);
      setNewService("");
    }
  };

  const removeService = (index: number) => {
    setServices(services.filter((_, i) => i !== index));
  };

  return (
    <>
      <div className="mx-auto max-w-375 lg:p-6 lg:py-0 px-2 pt-18">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[#dee1e6] pb-6">
          <div>
            <h1 className="text-[32px] font-normal leading-9 tracking-tight text-[#0a0b0d]">
              Settings
            </h1>
            <p className="mt-1 max-w-[546px] text-base leading-6 text-[#7c828a]">
              Manage your institutional AI configuration and organization preferences.
            </p>
          </div>
        </div>

        <div className="mt-12 space-y-6">
          {/* ────────── AI Provider Section ────────── */}
          <div className="rounded-2xl border border-[#dee1e6] bg-white px-8 py-8 shadow-[0_4px_12px_rgba(0,0,0,0.04)]">
            <div className="flex items-center gap-3">
              <Brain className="h-5 w-5 text-[#003ec7]" />
              <h2 className="text-lg font-semibold text-[#0a0b0d]">AI Provider Configuration</h2>
            </div>

            <div className="mt-8 space-y-4">
              <label className="block text-base text-[#0a0b0d]">Select Intelligence Provider</label>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {PROVIDERS.map((p) => (
                  <ProviderCard
                    key={p}
                    provider={p}
                    isSelected={selectedProvider === p}
                    onSelect={setSelectedProvider}
                  />
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#dee1e6] pt-8 sm:grid-cols-2">
              {isLocalLLM ? (
                <>
                  <div className="space-y-1">
                    <label className="text-sm text-[#0a0b0d]">Base URL</label>
                    <input
                      type="text"
                      value={baseUrl}
                      onChange={(e) => setBaseUrl(e.target.value)}
                      placeholder="http://localhost:1234"
                      className="h-12 w-full rounded-lg border border-[#dee1e6] bg-[#eef0f3] px-4 text-sm text-[#0a0b0d] placeholder:text-[#7c828a] outline-none transition-colors focus:border-[#003ec7] focus:ring-1 focus:ring-[#003ec7]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm text-[#0a0b0d]">Model Name</label>
                    <input
                      type="text"
                      value={defaultModel}
                      onChange={(e) => setDefaultModel(e.target.value)}
                      placeholder="llama-3.2-3b-instruct"
                      className="h-12 w-full rounded-lg border border-[#dee1e6] bg-[#eef0f3] px-4 text-sm text-[#0a0b0d] placeholder:text-[#7c828a] outline-none transition-colors focus:border-[#003ec7] focus:ring-1 focus:ring-[#003ec7]"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-1">
                    <label className="text-sm text-[#0a0b0d]">API Key</label>
                    <input
                      type="password"
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      placeholder={apiKey ? "••••••••••••••••" : "Enter your API key"}
                      className="h-12 w-full rounded-lg border border-[#dee1e6] bg-[#eef0f3] px-4 text-sm text-[#0a0b0d] outline-none transition-colors focus:border-[#003ec7] focus:ring-1 focus:ring-[#003ec7]"
                    />
                    <p className="pt-1 text-xs text-[#7c828a]">Your API key is stored encrypted</p>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm text-[#0a0b0d]">Model Name</label>
                    <input
                      type="text"
                      value={defaultModel}
                      onChange={(e) => setDefaultModel(e.target.value)}
                      placeholder={DEFAULT_MODELS[selectedProvider]?.[0] || "Enter model name"}
                      className="h-12 w-full rounded-lg border border-[#dee1e6] bg-[#eef0f3] px-4 text-sm text-[#0a0b0d] placeholder:text-[#7c828a] outline-none transition-colors focus:border-[#003ec7] focus:ring-1 focus:ring-[#003ec7]"
                    />
                  </div>
                </>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#dee1e6] pt-6">
              <DemoActionGuard label="Save AI Settings">
                <button className="inline-flex items-center gap-2 rounded-full bg-[#0052ff] px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-[#003ec7]">
                  Save AI Settings
                </button>
              </DemoActionGuard>
              <DemoActionGuard label="Test Connection">
                <button className="inline-flex items-center gap-2 rounded-full bg-[#eef0f3] px-8 py-4 text-base font-semibold text-[#0a0b0d] transition-colors hover:bg-[#dee1e6]">
                  <Radio className="h-[13px] w-[13px]" />
                  Test Connection
                </button>
              </DemoActionGuard>
            </div>
          </div>

          {/* ────────── Organization Section ────────── */}
          <div className="rounded-2xl border border-[#dee1e6] bg-white px-8 py-8 shadow-[0_4px_12px_rgba(0,0,0,0.04)]">
            <div className="flex items-center gap-3">
              <Building2 className="h-5 w-5 text-[#003ec7]" />
              <h2 className="text-lg font-semibold text-[#0a0b0d]">Organization Settings</h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-1">
                <label className="text-sm text-[#0a0b0d]">Organization Name</label>
                <input
                  type="text"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  className="h-12 w-full rounded-lg border border-[#dee1e6] bg-[#eef0f3] px-4 text-sm text-[#0a0b0d] outline-none transition-colors focus:border-[#003ec7] focus:ring-1 focus:ring-[#003ec7]"
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm text-[#0a0b0d]">Primary Brand Color</label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="h-12 w-16 cursor-pointer rounded-lg border border-[#dee1e6] bg-[#eef0f3] p-1"
                  />
                  <input
                    type="text"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    placeholder="#2563eb"
                    className="h-12 flex-1 rounded-lg border border-[#dee1e6] bg-[#eef0f3] px-4 text-sm text-[#0a0b0d] outline-none transition-colors focus:border-[#003ec7] focus:ring-1 focus:ring-[#003ec7]"
                  />
                </div>
              </div>
            </div>

            {/* Brand Identity */}
            <div className="mt-8 border-t border-[#dee1e6] pt-8">
              <h3 className="text-base font-semibold text-[#0a0b0d]">Brand Identity</h3>
              <p className="mt-1 text-sm text-[#7c828a]">
                Upload your organization's primary logo. Recommended 400x400px SVG or PNG.
              </p>

              <div className="mt-6 flex items-center gap-8">
                {/* Logo preview area */}
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#dee1e6] bg-[#eef0f3]">
                  <Building2 className="h-8 w-8 text-[#7c828a]/40" />
                </div>

                <div className="flex flex-col gap-2">
                  <DemoActionGuard label="Upload Logo">
                    <button className="inline-flex items-center gap-2 rounded-full bg-[#eef0f3] px-6 py-3 text-sm font-semibold text-[#0a0b0d] transition-colors hover:bg-[#dee1e6]">
                      <Upload className="h-4 w-4" />
                      Upload Logo
                    </button>
                  </DemoActionGuard>
                </div>
              </div>
            </div>

            {/* Save Organization button */}
            <div className="mt-6 border-t border-[#dee1e6] pt-6">
              <DemoActionGuard label="Save Organization">
                <button className="inline-flex items-center gap-2 rounded-full bg-[#0052ff] px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-[#003ec7]">
                  Save Organization
                </button>
              </DemoActionGuard>
            </div>
          </div>

          {/* ────────── Agency Profile Section ────────── */}
          <div className="rounded-2xl border border-[#dee1e6] bg-white px-8 py-8 shadow-[0_4px_12px_rgba(0,0,0,0.04)]">
            <div className="flex items-center gap-3">
              <Building2 className="h-5 w-5 text-[#003ec7]" />
              <h2 className="text-lg font-semibold text-[#0a0b0d]">Agency Profile</h2>
            </div>
            <p className="mt-1 text-sm text-[#7c828a]">
              This information is used by the AI to personalize proposal content — especially the Executive Summary — with details about your agency.
            </p>

            <div className="mt-8 space-y-6">
              {/* Tagline */}
              <div className="space-y-1">
                <label className="text-sm text-[#0a0b0d]">Tagline</label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="e.g. Award-winning digital agency specializing in Web3 & AI"
                  className="h-12 w-full rounded-lg border border-[#dee1e6] bg-[#eef0f3] px-4 text-sm text-[#0a0b0d] outline-none transition-colors focus:border-[#003ec7] focus:ring-1 focus:ring-[#003ec7]"
                />
              </div>

              {/* Description */}
              <div className="space-y-1">
                <label className="text-sm text-[#0a0b0d]">Company Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe what your agency does, your mission, and what makes you unique..."
                  rows={4}
                  className="w-full rounded-lg border border-[#dee1e6] bg-[#eef0f3] px-4 py-3 text-sm text-[#0a0b0d] outline-none transition-colors focus:border-[#003ec7] focus:ring-1 focus:ring-[#003ec7] resize-none"
                />
              </div>

              {/* Website */}
              <div className="space-y-1">
                <label className="text-sm text-[#0a0b0d]">Website</label>
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7c828a]" />
                  <input
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://agency.com"
                    className="h-12 w-full rounded-lg border border-[#dee1e6] bg-[#eef0f3] pl-10 pr-4 text-sm text-[#0a0b0d] outline-none transition-colors focus:border-[#003ec7] focus:ring-1 focus:ring-[#003ec7]"
                  />
                </div>
              </div>

              {/* Services */}
              <div className="space-y-1">
                <label className="text-sm text-[#0a0b0d]">Services Offered</label>
                <div className="flex flex-wrap gap-2">
                  {services.map((service, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#eef0f3] px-3 py-1.5 text-sm text-[#0a0b0d]"
                    >
                      {service}
                      <button
                        onClick={() => removeService(index)}
                        className="text-[#7c828a] hover:text-red-500"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="mt-2 flex gap-2">
                  <input
                    type="text"
                    value={newService}
                    onChange={(e) => setNewService(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addService(); } }}
                    placeholder="Add a service..."
                    className="h-10 flex-1 rounded-lg border border-[#dee1e6] bg-[#eef0f3] px-4 text-sm text-[#0a0b0d] outline-none transition-colors focus:border-[#003ec7] focus:ring-1 focus:ring-[#003ec7]"
                  />
                  <DemoActionGuard label="Add Service">
                    <button
                      onClick={addService}
                      disabled={!newService.trim()}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#eef0f3] px-4 py-2 text-sm font-medium text-[#0a0b0d] transition-colors hover:bg-[#dee1e6] disabled:opacity-50"
                    >
                      <Plus className="h-4 w-4" />
                      Add
                    </button>
                  </DemoActionGuard>
                </div>
              </div>
            </div>

            {/* Save button */}
            <div className="mt-8 border-t border-[#dee1e6] pt-6">
              <DemoActionGuard label="Save Agency Profile">
                <button className="inline-flex items-center gap-2 rounded-full bg-[#0052ff] px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-[#003ec7]">
                  Save Agency Profile
                </button>
              </DemoActionGuard>
            </div>
          </div>

          {/* ────────── Notification Section ────────── */}
          <div className="rounded-2xl border border-[#dee1e6] bg-white px-8 py-8 shadow-[0_4px_12px_rgba(0,0,0,0.04)]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-[#003ec7]" />
                <h2 className="text-lg font-semibold text-[#0a0b0d]">Notification Preferences</h2>
              </div>
              <span className="rounded-full bg-[#e1e1ef] px-4 py-1 text-[10px] font-bold uppercase tracking-[1px] text-[#7c828a]">
                Coming Soon
              </span>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between border-b border-[#dee1e6]/50 py-4">
                <div>
                  <p className="text-sm font-medium text-[#0a0b0d]">Proposal Approved</p>
                  <p className="text-sm text-[#7c828a]">
                    Receive an email when a draft is approved for client delivery.
                  </p>
                </div>
                <div className="h-6 w-12 rounded-full bg-[#dee1e6] p-1">
                  <div className="h-4 w-4 rounded-full bg-white" />
                </div>
              </div>
              <div className="flex items-center justify-between py-4">
                <div>
                  <p className="text-sm font-medium text-[#0a0b0d]">Knowledge Base Updates</p>
                  <p className="text-sm text-[#7c828a]">
                    Get notified when new institutional data is indexed.
                  </p>
                </div>
                <div className="h-6 w-12 rounded-full bg-[#dee1e6] p-1">
                  <div className="h-4 w-4 rounded-full bg-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}