"use client";

import React, { useState } from "react";
import { formatINR } from "@/lib/utils";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Calculator, RotateCcw, Info, Sparkles } from "lucide-react";

interface SalaryState {
  basic: number;
  hra: number;
  specialAllowance: number;
  pf: number;
  tax: number;
  profTax: number;
}

const PRESETS = {
  junior: {
    label: "Junior Engineer",
    data: { basic: 30000, hra: 12000, specialAllowance: 8000, pf: 3600, tax: 2000, profTax: 200 },
  },
  senior: {
    label: "Senior Backend Dev",
    data: { basic: 75000, hra: 30000, specialAllowance: 25000, pf: 9000, tax: 14000, profTax: 200 },
  },
  lead: {
    label: "Tech Lead",
    data: { basic: 120000, hra: 48000, specialAllowance: 42000, pf: 14400, tax: 35000, profTax: 200 },
  },
};

export function PayrollPlayground() {
  const [values, setValues] = useState<SalaryState>(PRESETS.senior.data);

  const totalAllowances = Math.max(0, values.hra) + Math.max(0, values.specialAllowance);
  const grossSalary = Math.max(0, values.basic) + totalAllowances;
  const totalDeductions = Math.max(0, values.pf) + Math.max(0, values.tax) + Math.max(0, values.profTax);
  const netSalary = Math.max(0, grossSalary - totalDeductions);

  const handleChange = (field: keyof SalaryState, val: string) => {
    const num = parseFloat(val) || 0;
    setValues((prev) => ({ ...prev, [field]: num }));
  };

  const handleReset = () => {
    setValues(PRESETS.senior.data);
  };

  return (
    <Card variant="surface" showCornerTicks cornerLabel="LAB_01 // PAYROLL_ENGINE" className="p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[#252B26]">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-[#C4FF4D] mb-1">
            <Calculator className="w-4 h-4" />
            <span>LAB 01 — PAYROLL CALCULATION PLAYGROUND</span>
          </div>
          <p className="text-xs text-[#929991]">
            Deterministic salary engine simulation with live allowance, deduction, and gross/net calculation.
          </p>
        </div>

        {/* Presets & Reset */}
        <div className="flex items-center gap-2">
          {Object.entries(PRESETS).map(([key, item]) => (
            <button
              key={key}
              onClick={() => setValues(item.data)}
              className="text-[10px] font-mono uppercase px-2.5 py-1 rounded-xs bg-[#171D18] border border-[#252B26] hover:border-[#C4FF4D] text-[#929991] hover:text-[#F4F5F1] transition-colors"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={handleReset}
            className="p-1.5 rounded-xs bg-[#171D18] border border-[#252B26] hover:text-[#C4FF4D] text-[#929991] transition-colors"
            title="Reset to defaults"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Parameters */}
        <div className="lg:col-span-7 space-y-6">
          {/* Earnings Section */}
          <div>
            <span className="font-mono text-xs text-[#C4FF4D] uppercase tracking-wider block mb-3">
              // EARNINGS & ALLOWANCES
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-mono text-[11px] text-[#929991] mb-1">
                  Basic Salary (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  value={values.basic || ""}
                  onChange={(e) => handleChange("basic", e.target.value)}
                  className="w-full bg-[#171D18] border border-[#252B26] focus:border-[#C4FF4D] rounded-xs px-3 py-2 font-mono text-xs text-[#F4F5F1] outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] text-[#929991] mb-1">
                  HRA (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  value={values.hra || ""}
                  onChange={(e) => handleChange("hra", e.target.value)}
                  className="w-full bg-[#171D18] border border-[#252B26] focus:border-[#C4FF4D] rounded-xs px-3 py-2 font-mono text-xs text-[#F4F5F1] outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] text-[#929991] mb-1">
                  Special Allowance (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  value={values.specialAllowance || ""}
                  onChange={(e) => handleChange("specialAllowance", e.target.value)}
                  className="w-full bg-[#171D18] border border-[#252B26] focus:border-[#C4FF4D] rounded-xs px-3 py-2 font-mono text-xs text-[#F4F5F1] outline-none transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Deductions Section */}
          <div className="pt-4 border-t border-[#252B26]">
            <span className="font-mono text-xs text-amber-400 uppercase tracking-wider block mb-3">
              // DEDUCTIONS & TAXES
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-mono text-[11px] text-[#929991] mb-1">
                  Provident Fund (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  value={values.pf || ""}
                  onChange={(e) => handleChange("pf", e.target.value)}
                  className="w-full bg-[#171D18] border border-[#252B26] focus:border-amber-400 rounded-xs px-3 py-2 font-mono text-xs text-[#F4F5F1] outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] text-[#929991] mb-1">
                  Income Tax TDS (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  value={values.tax || ""}
                  onChange={(e) => handleChange("tax", e.target.value)}
                  className="w-full bg-[#171D18] border border-[#252B26] focus:border-amber-400 rounded-xs px-3 py-2 font-mono text-xs text-[#F4F5F1] outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] text-[#929991] mb-1">
                  Professional Tax (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  value={values.profTax || ""}
                  onChange={(e) => handleChange("profTax", e.target.value)}
                  className="w-full bg-[#171D18] border border-[#252B26] focus:border-amber-400 rounded-xs px-3 py-2 font-mono text-xs text-[#F4F5F1] outline-none transition-colors"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Calculated Breakdown Display */}
        <div className="lg:col-span-5 p-5 rounded-xs bg-[#171D18] border border-[#252B26] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#252B26]">
              <span className="font-mono text-xs font-bold text-[#F4F5F1] uppercase">
                PAYROLL SLIP BREAKDOWN
              </span>
              <Badge variant="accent">LIVE ENGINE</Badge>
            </div>

            <div className="space-y-2.5 font-mono text-xs">
              <div className="flex justify-between text-[#929991]">
                <span>Basic Salary</span>
                <span className="text-[#F4F5F1]">{formatINR(values.basic)}</span>
              </div>
              <div className="flex justify-between text-[#929991]">
                <span>Total Allowances</span>
                <span className="text-[#C4FF4D]">+{formatINR(totalAllowances)}</span>
              </div>
              <div className="flex justify-between text-[#F4F5F1] font-bold pt-2 border-t border-[#252B26]">
                <span>Gross Monthly Salary</span>
                <span>{formatINR(grossSalary)}</span>
              </div>
              <div className="flex justify-between text-amber-400/90 pt-1">
                <span>Total Deductions</span>
                <span>-{formatINR(totalDeductions)}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#252B26] bg-[#101411] p-4 rounded-xs">
            <span className="font-mono text-[10px] text-[#929991] uppercase tracking-wider block mb-1">
              NET DISBURSED SALARY
            </span>
            <div className="text-2xl sm:text-3xl font-display font-bold text-[#C4FF4D]">
              {formatINR(netSalary)}
              <span className="text-xs font-mono text-[#929991] font-normal ml-2">/ month</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-[#252B26] flex items-center gap-2 text-[11px] font-mono text-[#929991]">
        <Info className="w-3.5 h-3.5 text-[#C4FF4D] shrink-0" />
        <span>
          Note: This is an illustrative mathematical simulation demonstrating backend calculation logic, not an employer proprietary engine.
        </span>
      </div>
    </Card>
  );
}
