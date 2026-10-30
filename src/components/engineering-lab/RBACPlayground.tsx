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
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[#252B26]">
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
              className={`px-3 py-1.5 rounded-xs font-mono text-xs uppercase tracking-wider transition-all ${
                selectedRole === r
                  ? "bg-[#C4FF4D] text-[#080A09] font-bold shadow-[0_0_12px_rgba(196,255,77,0.3)]"
                  : "bg-[#171D18] text-[#929991] hover:text-[#F4F5F1] border border-[#252B26]"
              }`}
            >
              {r.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Permission Matrix Table */}
        <div className="lg:col-span-8 overflow-x-auto">
          <table className="w-full text-left font-mono text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#252B26] text-[#929991]">
                <th className="py-2.5 px-3">MODULE</th>
                <th className="py-2.5 px-3 text-center">CREATE</th>
                <th className="py-2.5 px-3 text-center">READ</th>
                <th className="py-2.5 px-3 text-center">UPDATE</th>
                <th className="py-2.5 px-3 text-center">DELETE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#252B26]/60">
              {(Object.keys(MODULE_LABELS) as Module[]).map((mod) => (
                <tr key={mod} className="hover:bg-[#171D18]/50 transition-colors">
                  <td className="py-3 px-3 text-[#F4F5F1] font-semibold">
                    {MODULE_LABELS[mod]}
                  </td>
                  {(["create", "read", "update", "delete"] as Operation[]).map((op) => {
                    const permitted = matrix[mod][op];
                    return (
                      <td key={op} className="py-3 px-3 text-center">
                        <span
                          className={`inline-flex items-center justify-center w-6 h-6 rounded-xs ${
                            permitted
                              ? "bg-[#C4FF4D]/10 text-[#C4FF4D] border border-[#C4FF4D]/30"
                              : "bg-[#171D18] text-[#929991]/40 border border-[#252B26]"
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
        <div className="lg:col-span-4 p-5 rounded-xs bg-[#171D18] border border-[#252B26] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-[#C4FF4D] uppercase font-bold mb-4 pb-2 border-b border-[#252B26]">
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
                  className="w-full bg-[#101411] border border-[#252B26] focus:border-[#C4FF4D] rounded-xs px-2.5 py-1.5 font-mono text-xs text-[#F4F5F1] outline-none"
                >
                  {(Object.keys(MODULE_LABELS) as Module[]).map((m) => (
                    <option key={m} value={m}>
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
                  className="w-full bg-[#101411] border border-[#252B26] focus:border-[#C4FF4D] rounded-xs px-2.5 py-1.5 font-mono text-xs text-[#F4F5F1] outline-none"
                >
                  <option value="create">CREATE (POST)</option>
                  <option value="read">READ (GET)</option>
                  <option value="update">UPDATE (PATCH/PUT)</option>
                  <option value="delete">DELETE (DELETE)</option>
                </select>
              </div>
            </div>
          </div>

          <div
            className={`mt-6 p-4 rounded-xs border text-center transition-all ${
              isAllowed
                ? "bg-[#C4FF4D]/10 border-[#C4FF4D] text-[#C4FF4D]"
                : "bg-red-500/10 border-red-500 text-red-400"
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
