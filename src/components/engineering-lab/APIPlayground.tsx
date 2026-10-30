"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Terminal, Play, RotateCcw, Clock } from "lucide-react";

interface EndpointPreset {
  method: "GET" | "POST" | "PATCH" | "DELETE";
  path: string;
  defaultBody?: string;
  mockResponse: {
    status: number;
    statusText: string;
    data: unknown;
  };
}

const PRESETS: EndpointPreset[] = [
  {
    method: "GET",
    path: "/api/v1/employees",
    mockResponse: {
      status: 200,
      statusText: "OK",
      data: {
        success: true,
        count: 2,
        data: [
          { id: 101, name: "Saikrishna Ennam", role: "Backend Developer", department: "Engineering", status: "Active" },
          { id: 102, name: "Priya Sharma", role: "HR Operations Lead", department: "Human Resources", status: "Active" },
        ],
        pagination: { page: 1, limit: 10, totalPages: 1 },
      },
    },
  },
  {
    method: "GET",
    path: "/api/v1/employees/101",
    mockResponse: {
      status: 200,
      statusText: "OK",
      data: {
        success: true,
        data: {
          id: 101,
          name: "Saikrishna Ennam",
          email: "saikrishnaennam@gmail.com",
          role: "Backend Developer",
          department: "Engineering",
          joiningDate: "2025-08-01",
          salaryTemplateId: "TMPL_SR_ENG",
          assignedAssets: ["AST-MBP-2024", "AST-MON-4K"],
        },
      },
    },
  },
  {
    method: "POST",
    path: "/api/v1/leads",
    defaultBody: JSON.stringify(
      {
        fullName: "Rohan Verma",
        email: "rohan.v@techcorp.in",
        phone: "+91 9123456780",
        sourceWebsite: "teksversity.org",
        consent: true,
      },
      null,
      2
    ),
    mockResponse: {
      status: 201,
      statusText: "Created",
      data: {
        success: true,
        message: "Lead validated and forwarded to CRM queue",
        leadId: "LD-98241",
        timestamp: "2026-10-30T17:15:00.000Z",
      },
    },
  },
  {
    method: "PATCH",
    path: "/api/v1/employees/101",
    defaultBody: JSON.stringify(
      {
        role: "Senior Backend Developer",
        salaryRevision: { effectiveFrom: "2026-11-01", incrementPercentage: 15 },
      },
      null,
      2
    ),
    mockResponse: {
      status: 200,
      statusText: "OK",
      data: {
        success: true,
        message: "Employee records and salary revision log updated",
        updatedFields: ["role", "salaryTemplateId"],
        auditRevisionId: "REV-2026-881",
      },
    },
  },
  {
    method: "DELETE",
    path: "/api/v1/employees/101",
    mockResponse: {
      status: 200,
      statusText: "OK",
      data: {
        success: true,
        message: "Employee deactivated and asset handover flag raised",
        deactivatedAt: "2026-10-30T17:15:00.000Z",
      },
    },
  },
];

export function APIPlayground() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const currentPreset = PRESETS[selectedIdx];

  const [requestBody, setRequestBody] = useState(currentPreset.defaultBody || "");
  const [response, setResponse] = useState<EndpointPreset["mockResponse"] | null>(currentPreset.mockResponse);
  const [latency, setLatency] = useState(42);
  const [loading, setLoading] = useState(false);

  const handleSelectPreset = (idx: number) => {
    setSelectedIdx(idx);
    setRequestBody(PRESETS[idx].defaultBody || "");
    setResponse(PRESETS[idx].mockResponse);
  };

  const handleExecute = async () => {
    setLoading(true);
    const start = performance.now();
    await new Promise((r) => setTimeout(r, 150 + Math.random() * 120));
    const end = performance.now();
    setLatency(Math.round(end - start));
    setResponse(currentPreset.mockResponse);
    setLoading(false);
  };

  return (
    <Card variant="surface" showCornerTicks cornerLabel="LAB_04 // API_EXPLORER" className="p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[#252B26]">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-[#C4FF4D] mb-1">
            <Terminal className="w-4 h-4" />
            <span>LAB 04 — API REQUEST / RESPONSE PLAYGROUND</span>
          </div>
          <p className="text-xs text-[#929991]">
            Mock API environment demonstrating RESTful status codes, structured JSON payloads, and response headers.
          </p>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {PRESETS.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleSelectPreset(idx)}
              className={`px-2.5 py-1 rounded-xs font-mono text-[11px] uppercase transition-colors ${
                selectedIdx === idx
                  ? "bg-[#C4FF4D] text-[#080A09] font-bold"
                  : "bg-[#171D18] text-[#929991] hover:text-[#F4F5F1] border border-[#252B26]"
              }`}
            >
              {p.method} {p.path.split("/").pop()}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Request Pane */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center gap-2">
            <span
              className={`px-2.5 py-1.5 rounded-xs font-mono text-xs font-bold ${
                currentPreset.method === "GET"
                  ? "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                  : currentPreset.method === "POST"
                  ? "bg-green-500/20 text-[#C4FF4D] border border-green-500/30"
                  : currentPreset.method === "PATCH"
                  ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                  : "bg-red-500/20 text-red-400 border border-red-500/30"
              }`}
            >
              {currentPreset.method}
            </span>
            <input
              type="text"
              readOnly
              value={currentPreset.path}
              className="flex-1 bg-[#171D18] border border-[#252B26] rounded-xs px-3 py-1.5 font-mono text-xs text-[#F4F5F1] outline-none"
            />
            <Button onClick={handleExecute} disabled={loading} variant="primary" size="sm" icon={<Play className="w-3 h-3" />}>
              Send
            </Button>
          </div>

          <div>
            <div className="flex items-center justify-between font-mono text-[11px] text-[#929991] mb-1">
              <span>REQUEST BODY (JSON)</span>
              <span>application/json</span>
            </div>
            <textarea
              rows={9}
              value={requestBody}
              onChange={(e) => setRequestBody(e.target.value)}
              placeholder={currentPreset.method === "GET" ? "// No request body required for GET requests" : ""}
              className="w-full bg-[#080A09] border border-[#252B26] focus:border-[#C4FF4D] rounded-xs p-3 font-mono text-xs text-[#F4F5F1] outline-none resize-none leading-relaxed"
            />
          </div>
        </div>

        {/* Response Pane */}
        <div className="lg:col-span-6 flex flex-col justify-between bg-[#080A09] border border-[#252B26] rounded-xs p-4">
          <div>
            <div className="flex items-center justify-between pb-2 mb-3 border-b border-[#252B26] font-mono text-xs">
              <div className="flex items-center gap-2">
                <span className="text-[#929991]">RESPONSE:</span>
                {response && (
                  <span
                    className={`font-bold px-2 py-0.5 rounded-xs ${
                      response.status >= 200 && response.status < 300
                        ? "bg-[#C4FF4D]/15 text-[#C4FF4D]"
                        : "bg-red-500/15 text-red-400"
                    }`}
                  >
                    {response.status} {response.statusText}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1 text-[11px] text-[#929991]">
                <Clock className="w-3 h-3" />
                <span>{latency} ms</span>
              </div>
            </div>

            <pre className="font-mono text-xs text-[#C4FF4D] overflow-x-auto max-h-[220px] leading-relaxed">
              {response ? JSON.stringify(response.data, null, 2) : "// Awaiting dispatch..."}
            </pre>
          </div>

          <div className="pt-3 border-t border-[#252B26] font-mono text-[10px] text-[#929991] flex items-center justify-between">
            <span>HEADERS: x-request-id, cache-control: no-cache</span>
            <span>Content-Type: application/json</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
