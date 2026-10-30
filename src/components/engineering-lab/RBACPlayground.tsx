"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ShieldCheck, UserCheck, Lock, Unlock, Check, X } from "lucide-react";

type Role = "admin" | "hr_manager" | "employee";
type Module = "employees" | "payroll" | "assets" | "reports" | "settings";
type Operation = "create" | "read" | "update" | "delete";

const ROLE_PERMISSIONS: Record<Role, Record<Module, Record<Operation, boolean>>> = {
  admin: {
    employees: { create: true, read: true, update: true, delete: true },
    payroll: { create: true, read: true, update: true, delete: true },
    assets: { create: true, read: true, update: true, delete: true },
    reports: { create: true, read: true, update: true, delete: true },
    settings: { create: true, read: true, update: true, delete: true },
  },
  hr_manager: {
    employees: { create: true, read: true, update: true, delete: false },
    payroll: { create: true, read: true, update: true, delete: false },
    assets: { create: true, read: true, update: true, delete: false },
    reports: { create: true, read: true, update: false, delete: false },
    settings: { create: false, read: true, update: false, delete: false },
  },
  employee: {
    employees: { create: false, read: true, update: false, delete: false },
    payroll: { create: false, read: true, update: false, delete: false }, // Payslip only
    assets: { create: false, read: true, update: false, delete: false }, // Assigned only
    reports: { create: false, read: false, update: false, delete: false },
    settings: { create: false, read: false, update: false, delete: false },
  },
};

const MODULE_LABELS: Record<Module, string> = {
  employees: "Employee Directory",
  payroll: "Payroll & Salary Structures",
  assets: "Hardware Assets",
  reports: "Financial Analytics & Reports",
  settings: "System Global Settings",
};

export function RBACPlayground() {
  const [selectedRole, setSelectedRole] = useState<Role>("hr_manager");
  const [testModule, setTestModule] = useState<Module>("payroll");
  const [testOp, setTestOp] = useState<Operation>("delete");

  const matrix = ROLE_PERMISSIONS[selectedRole];
  const isAllowed = matrix[testModule][testOp];

  return (
    <Card variant="surface" showCornerTicks cornerLabel="LAB_03 // RBAC_MATRIX" className="p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-[#C4FF4D] mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>LAB 03 — ROLE-BASED ACCESS CONTROL (RBAC) PLAYGROUND</span>
          </div>
          <p className="text-xs text-[#929991]">
            Interactive permission matrix simulator testing real-time authorization decisions across multi-tier user hierarchies.
          </p>
        </div>

        {/* Role Switcher */}
        <div className="flex items-center gap-2">
          {(["admin", "hr_manager", "employee"] as Role[]).map((r) => (
            <button
              key={r}
              onClick={() => setSelectedRole(r)}
              className={`px-4 py-1.5 rounded-full font-mono text-xs uppercase tracking-wider transition-all ${
                selectedRole === r
                  ? "liquid-btn-primary font-bold shadow-[0_0_15px_rgba(196,255,77,0.4)]"
                  : "liquid-glass text-[#929991] hover:text-[#F4F5F1] border border-white/10"
              }`}
            >
              {r.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Permission Matrix Table */}
        <div className="lg:col-span-8 overflow-x-auto p-4 rounded-xl liquid-glass border border-white/10">
          <table className="w-full text-left font-mono text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-[#929991]">
                <th className="py-2.5 px-3">MODULE</th>
                <th className="py-2.5 px-3 text-center">CREATE</th>
                <th className="py-2.5 px-3 text-center">READ</th>
                <th className="py-2.5 px-3 text-center">UPDATE</th>
                <th className="py-2.5 px-3 text-center">DELETE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {(Object.keys(MODULE_LABELS) as Module[]).map((mod) => (
                <tr key={mod} className="hover:bg-white/[0.04] transition-colors">
                  <td className="py-3 px-3 text-[#F4F5F1] font-semibold">
                    {MODULE_LABELS[mod]}
                  </td>
                  {(["create", "read", "update", "delete"] as Operation[]).map((op) => {
                    const permitted = matrix[mod][op];
                    return (
                      <td key={op} className="py-3 px-3 text-center">
                        <span
                          className={`inline-flex items-center justify-center w-7 h-7 rounded-lg transition-all ${
                            permitted
                              ? "bg-[#C4FF4D]/20 text-[#C4FF4D] border border-[#C4FF4D]/50 shadow-[0_0_10px_rgba(196,255,77,0.3)] backdrop-blur-sm"
                              : "bg-white/[0.03] text-[#929991]/30 border border-white/5"
                          }`}
                        >
                          {permitted ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Live Decision Tester */}
        <div className="lg:col-span-4 p-6 rounded-xl liquid-glass-elevated border border-white/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-[#C4FF4D] uppercase font-bold mb-4 pb-2 border-b border-white/10">
              <UserCheck className="w-4 h-4" />
              <span>TEST ACCESS DECISION</span>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block font-mono text-[11px] text-[#929991] mb-1">
                  Target Module
                </label>
                <select
                  value={testModule}
                  onChange={(e) => setTestModule(e.target.value as Module)}
                  className="w-full liquid-glass-inset rounded-xl px-3 py-2 font-mono text-xs text-[#F4F5F1] outline-none"
                >
                  {(Object.keys(MODULE_LABELS) as Module[]).map((m) => (
                    <option key={m} value={m} className="bg-[#080A09] text-[#F4F5F1]">
                      {MODULE_LABELS[m]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-mono text-[11px] text-[#929991] mb-1">
                  Requested Operation
                </label>
                <select
                  value={testOp}
                  onChange={(e) => setTestOp(e.target.value as Operation)}
                  className="w-full liquid-glass-inset rounded-xl px-3 py-2 font-mono text-xs text-[#F4F5F1] outline-none"
                >
                  <option value="create" className="bg-[#080A09] text-[#F4F5F1]">CREATE (POST)</option>
                  <option value="read" className="bg-[#080A09] text-[#F4F5F1]">READ (GET)</option>
                  <option value="update" className="bg-[#080A09] text-[#F4F5F1]">UPDATE (PATCH/PUT)</option>
                  <option value="delete" className="bg-[#080A09] text-[#F4F5F1]">DELETE (DELETE)</option>
                </select>
              </div>
            </div>
          </div>

          <div
            className={`mt-6 p-4 rounded-xl border text-center transition-all backdrop-blur-md ${
              isAllowed
                ? "bg-[#C4FF4D]/15 border-[#C4FF4D] text-[#C4FF4D] shadow-[0_0_20px_rgba(196,255,77,0.25)]"
                : "bg-red-500/15 border-red-500 text-red-400 shadow-[0_0_20px_rgba(239,68,68,0.2)]"
            }`}
          >
            <div className="flex items-center justify-center gap-2 font-mono text-xs font-bold uppercase mb-1">
              {isAllowed ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
              <span>DECISION: {isAllowed ? "HTTP 200 AUTHORIZED" : "HTTP 403 FORBIDDEN"}</span>
            </div>
            <p className="font-mono text-[10px] text-[#929991]">
              Role [{selectedRole.toUpperCase()}] {isAllowed ? "HAS" : "LACKS"} permission to [{testOp.toUpperCase()}] on [{testModule}].
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
