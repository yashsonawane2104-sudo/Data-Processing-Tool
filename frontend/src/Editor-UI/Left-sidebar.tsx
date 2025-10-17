"use client";

import * as React from "react";
import { useState } from "react";

interface LeftSidebarProps {
  handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleImputeMissingValues: () => void;
  onVisualizationClick: () => void;
  onDataSummaryClick: () => void;
  onCorrelationAnalysisClick: () => void;
  onMissingValuesClick?: () => void;
  onNormalizationClick?: () => void;
  disabled?: boolean;
}

interface CollapsibleSectionProps {
  title: string;
  icon: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  disabled?: boolean;
  collapsed: boolean;
}

function CollapsibleSection({
  title,
  icon,
  isOpen,
  onToggle,
  children,
  disabled = false,
  collapsed,
}: CollapsibleSectionProps) {
  // Center-align icon perfectly when collapsed, show tooltip via title
  if (collapsed) {
    return (
      <div className="mb-1 flex justify-center">
        <button
          onClick={() => {
            if (!disabled) onToggle();
          }}
          disabled={disabled}
          title={title}
          className={`flex items-center justify-center p-2 rounded-md transition-colors ${
            disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-[#1e1e1e]"
          }`}
        >
          {icon}
        </button>
      </div>
    );
  }

  // Expanded mode
  return (
    <div className="mb-1">
      <button
        onClick={onToggle}
        disabled={disabled}
        className={`w-full flex items-center justify-between px-2 py-1.5 text-sm font-medium rounded-md transition-colors ${
          disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-[#1e1e1e]"
        }`}
      >
        <div className="flex items-center">
          {icon}
          <span className="ml-2">{title}</span>
        </div>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`h-4 w-4 transition-transform ${
            isOpen ? "transform rotate-180" : ""
          }`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {isOpen && <div className="pl-6 pr-2 py-1 space-y-1">{children}</div>}
    </div>
  );
}

export function LeftSidebar({
  handleFileUpload,
  handleImputeMissingValues,
  onVisualizationClick,
  onDataSummaryClick,
  onCorrelationAnalysisClick,
  onMissingValuesClick,
  onNormalizationClick,
  disabled = false,
}: LeftSidebarProps) {
  const [openSections, setOpenSections] = useState({
    importData: true,
    exploreData: true,
    cleanData: true,
    engineerFeatures: true,
    aiSuggestions: true,
    saveExport: true,
  });
  const [collapsed, setCollapsed] = useState(false);

  const toggleSection = (section: keyof typeof openSections) => {
    if (disabled) return;
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleHamburgerClick = () => {
    setCollapsed((prev) => !prev);
    // Optionally: close sections when collapsing
    // if (!collapsed) {
    //   setOpenSections({ importData: false, exploreData: false, cleanData: false, engineerFeatures: false, aiSuggestions: false, saveExport: false })
    // }
  };

  // Color classes for each icon:
  const iconColors = {
    importData: "text-blue-400",
    exploreData: "text-green-400",
    cleanData: "text-yellow-400",
    normalization: "text-purple-400",
    outliers: "text-red-400",
    engineerFeatures: "text-teal-400",
    aiSuggestions: "text-indigo-400",
    saveExport: "text-pink-400",
    settings: "text-gray-400",
    hamburger: "text-gray-300",
  };

  return (
    <div
      className={`flex flex-col overflow-y-auto border-r border-[#2a2a2a] bg-[#000000] transition-[width] duration-200 ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      {/* Header with hamburger */}
      <div className="p-4 border-b border-[#2a2a2a] flex items-center justify-between">
        <button
          onClick={handleHamburgerClick}
          disabled={disabled}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={`flex items-center justify-center p-1 rounded-md transition-colors ${
            disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-[#1e1e1e]"
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`h-5 w-5 ${iconColors.hamburger}`}
          >
            <line x1="4" x2="20" y1="12" y2="12"></line>
            <line x1="4" x2="20" y1="6" y2="6"></line>
            <line x1="4" x2="20" y1="18" y2="18"></line>
          </svg>
        </button>
        {!collapsed && (
          <span className="text-sm font-medium text-gray-400">Tools</span>
        )}
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-2">
          {/* Import Data Section */}
          <CollapsibleSection
            title="Import Data"
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`h-4 w-4 ${iconColors.importData}`}
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" x2="12" y1="3" y2="15" />
              </svg>
            }
            isOpen={openSections.importData}
            onToggle={() => toggleSection("importData")}
            disabled={disabled}
            collapsed={collapsed}
          >
            <button
              className={`w-full text-left px-2 py-1 text-xs rounded-md transition-colors ${
                disabled
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-[#1e1e1e]"
              }`}
              onClick={() =>
                !disabled && document.getElementById("fileUpload")?.click()
              }
              disabled={disabled}
            >
              Import CSV
            </button>
            <input
              type="file"
              id="fileUpload"
              accept=".csv,.xlsx,.xls"
              onChange={handleFileUpload}
              className="hidden"
              disabled={disabled}
            />
            <button
              className={`w-full text-left px-2 py-1 text-xs rounded-md transition-colors ${
                disabled
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-[#1e1e1e]"
              }`}
              disabled={disabled}
              title="SQL Query"
            >
              SQL Query
            </button>
            <button
              className={`w-full text-left px-2 py-1 text-xs rounded-md transition-colors ${
                disabled
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-[#1e1e1e]"
              }`}
              disabled={disabled}
              title="API Connection"
            >
              API Connection
            </button>
          </CollapsibleSection>

          {/* Explore Data Section */}
          <CollapsibleSection
            title="Explore Data"
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`h-4 w-4 ${iconColors.exploreData}`}
              >
                <rect width="18" height="18" x="3" y="3" rx="2" />
                <path d="M3 9h18" />
                <path d="M9 21V9" />
              </svg>
            }
            isOpen={openSections.exploreData}
            onToggle={() => toggleSection("exploreData")}
            disabled={disabled}
            collapsed={collapsed}
          >
            <button
              className={`w-full text-left px-2 py-1 text-xs rounded-md transition-colors ${
                disabled
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-[#1e1e1e]"
              }`}
              onClick={onDataSummaryClick}
              disabled={disabled}
            >
              Data Summary
            </button>
            <button
              className={`w-full text-left px-2 py-1 text-xs rounded-md transition-colors ${
                disabled
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-[#1e1e1e]"
              }`}
              onClick={onVisualizationClick}
              disabled={disabled}
            >
              Visualize
            </button>
            <button
              className={`w-full text-left px-2 py-1 text-xs rounded-md transition-colors ${
                disabled
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-[#1e1e1e]"
              }`}
              onClick={onCorrelationAnalysisClick}
              disabled={disabled}
            >
              Correlation Analysis
            </button>
          </CollapsibleSection>

          {/* Handle Missing Values Section */}
          <CollapsibleSection
            title="Handle Missing Values"
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`h-4 w-4 ${iconColors.cleanData}`}
              >
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
              </svg>
            }
            isOpen={openSections.cleanData}
            onToggle={() => toggleSection("cleanData")}
            disabled={disabled}
            collapsed={collapsed}
          >
            <button
              className={`w-full text-left px-2 py-1 text-xs rounded-md transition-colors ${
                disabled
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-[#1e1e1e]"
              }`}
              onClick={onMissingValuesClick}
              disabled={disabled}
            >
              Advanced Imputation
            </button>
            <button
              className={`w-full text-left px-2 py-1 text-xs rounded-md transition-colors ${
                disabled
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-[#1e1e1e]"
              }`}
              onClick={handleImputeMissingValues}
              disabled={disabled}
            >
              Quick Impute (Mean)
            </button>
          </CollapsibleSection>

          {/* Normalize Button */}
          <div className={collapsed ? "flex justify-center mb-1" : ""}>
            <button
              className={`w-full flex items-center ${
                collapsed ? "justify-center" : "justify-start"
              } px-2 py-1.5 text-sm font-medium rounded-md transition-colors ${
                disabled
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-[#1e1e1e]"
              }`}
              onClick={onNormalizationClick}
              disabled={disabled}
              title={collapsed ? "Normalize, encode, scale" : undefined}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`h-4 w-4 ${iconColors.normalization}`}
              >
                <path d="M18.5 2h-13A2.5 2.5 0 0 0 3 4.5v15A2.5 2.5 0 0 0 5.5 22h13a2.5 2.5 0 0 0 2.5-2.5v-15A2.5 2.5 0 0 0 18.5 2z" />
                <path d="M7 12h10" />
                <path d="M12 17V7" />
              </svg>
              {!collapsed && (
                <span className="ml-2">Normalize, encode, scale</span>
              )}
            </button>
          </div>

          {/* Remove Outliers Button */}
          <div className={collapsed ? "flex justify-center mb-1" : ""}>
            <button
              className={`w-full flex items-center ${
                collapsed ? "justify-center" : "justify-start"
              } px-2 py-1.5 text-sm font-medium rounded-md transition-colors ${
                disabled
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-[#1e1e1e]"
              }`}
              disabled={disabled}
              title={collapsed ? "Remove outliers" : undefined}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`h-4 w-4 ${iconColors.outliers}`}
              >
                <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />
              </svg>
              {!collapsed && <span className="ml-2">Remove outliers</span>}
            </button>
          </div>

          {/* Engineer Features Section */}
          <CollapsibleSection
            title="Engineer Features"
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`h-4 w-4 ${iconColors.engineerFeatures}`}
              >
                <path d="m21.95 2.05-19.9 19.9" />
                <path d="m2.05 2.05 19.9 19.9" />
                <path d="m7 7 10 10" />
                <path d="m12 2v20" />
                <path d="M2 12h20" />
              </svg>
            }
            isOpen={openSections.engineerFeatures}
            onToggle={() => toggleSection("engineerFeatures")}
            disabled={disabled}
            collapsed={collapsed}
          >
            <button
              className={`w-full text-left px-2 py-1 text-xs rounded-md transition-colors ${
                disabled
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-[#1e1e1e]"
              }`}
              disabled={disabled}
            >
              Create Features
            </button>
            <button
              className={`w-full text-left px-2 py-1 text-xs rounded-md transition-colors ${
                disabled
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-[#1e1e1e]"
              }`}
              disabled={disabled}
            >
              Select Features
            </button>
            <button
              className={`w-full text-left px-2 py-1 text-xs rounded-md transition-colors ${
                disabled
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-[#1e1e1e]"
              }`}
              disabled={disabled}
            >
              Reduce Dimensions
            </button>
          </CollapsibleSection>

          {/* AI-Powered Suggestions Section */}
          <CollapsibleSection
            title="AI-Powered Suggestions"
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`h-4 w-4 ${iconColors.aiSuggestions}`}
              >
                <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            }
            isOpen={openSections.aiSuggestions}
            onToggle={() => toggleSection("aiSuggestions")}
            disabled={disabled}
            collapsed={collapsed}
          >
            <button
              className={`w-full text-left px-2 py-1 text-xs rounded-md transition-colors ${
                disabled
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-[#1e1e1e]"
              }`}
              disabled={disabled}
            >
              Get Recommendations
            </button>
            <button
              className={`w-full text-left px-2 py-1 text-xs rounded-md transition-colors ${
                disabled
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-[#1e1e1e]"
              }`}
              disabled={disabled}
            >
              Auto-Clean Data
            </button>
          </CollapsibleSection>

          {/* Save & Export Section */}
          <CollapsibleSection
            title="Save & Export"
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`h-4 w-4 ${iconColors.saveExport}`}
              >
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                <polyline points="17 21 17 13 7 13 7 21" />
                <polyline points="7 3 7 8 15 8" />
              </svg>
            }
            isOpen={openSections.saveExport}
            onToggle={() => toggleSection("saveExport")}
            disabled={disabled}
            collapsed={collapsed}
          >
            <button
              className={`w-full text-left px-2 py-1 text-xs rounded-md transition-colors ${
                disabled
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-[#1e1e1e]"
              }`}
              disabled={disabled}
            >
              Save Project
            </button>
            <button
              className={`w-full text-left px-2 py-1 text-xs rounded-md transition-colors ${
                disabled
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-[#1e1e1e]"
              }`}
              disabled={disabled}
            >
              Export CSV
            </button>
            <button
              className={`w-full text-left px-2 py-1 text-xs rounded-md transition-colors ${
                disabled
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-[#1e1e1e]"
              }`}
              disabled={disabled}
            >
              Export to Database
            </button>
          </CollapsibleSection>
        </div>
      </div>

      {/* Footer / Settings */}
      <div className="p-2 mt-auto border-t border-[#2a2a2a]">
        <button
          className={`w-full flex items-center justify-center px-2 py-1 text-xs rounded-md transition-colors ${
            disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-[#1e1e1e]"
          }`}
          disabled={disabled}
          title={collapsed ? "Settings" : undefined}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`h-4 w-4 ${iconColors.settings}`}
          >
            <rect width="18" height="18" x="3" y="3" rx="2" />
            <path d="M7 7h10" />
            <path d="M7 12h10" />
            <path d="M7 17h10" />
          </svg>
          {!collapsed && <span className="ml-2">Settings</span>}
        </button>
      </div>
    </div>
  );
}
