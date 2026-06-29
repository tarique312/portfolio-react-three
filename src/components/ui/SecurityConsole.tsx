import React, { useState, useEffect } from 'react';
import { Terminal, Shield, CheckCircle, RefreshCw } from 'lucide-react';

interface LogLine {
  text: string;
  type: 'info' | 'success' | 'warn' | 'error';
  timestamp: string;
}

const AUDIT_LOGS = [
  { text: 'Starting Security Compliance Audit...', type: 'info' },
  { text: 'Loading RoboShadow vulnerability scanner integrations...', type: 'info' },
  { text: 'Scan target: api.tarique.dev // AWS VPC Environment', type: 'info' },
  { text: '[RoboShadow] Auditing subnets & routing interfaces: Clean.', type: 'success' },
  { text: '[RoboShadow] Scanning open ports & ingress routing: 0 vulnerabilities found.', type: 'success' },
  { text: 'Auditing API endpoint sanitization filters...', type: 'info' },
  { text: '[XSS Remediation] Strict Input-HTML Entity encoding verified.', type: 'success' },
  { text: '[XSS Remediation] DOMPurify payload sanitization verified on CRM models.', type: 'success' },
  { text: 'Auditing AWS Infrastructure storage access rights...', type: 'info' },
  { text: '[Amazon S3] Private access ACL active, block public access: Enabled.', type: 'success' },
  { text: '[WAF Shield] Web Application Firewall layer active (protecting API Gateway).', type: 'success' },
  { text: '[WAF Shield] Rate limiter check: Limit 100 requests/min per IP.', type: 'success' },
  { text: 'Compliance Audit complete. Status: SECURE.', type: 'success' }
];

export const SecurityConsole: React.FC = () => {
  const [logs, setLogs] = useState<LogLine[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    if (currentIndex < AUDIT_LOGS.length && isScanning) {
      const timer = setTimeout(() => {
        const dateStr = new Date().toLocaleTimeString();
        const nextLine = AUDIT_LOGS[currentIndex];
        setLogs((prev) => [
          ...prev, 
          { text: nextLine.text, type: nextLine.type as any, timestamp: dateStr }
        ]);
        setCurrentIndex((prev) => prev + 1);
      }, 450);
      return () => clearTimeout(timer);
    } else if (currentIndex === AUDIT_LOGS.length && isScanning) {
      setIsScanning(false);
    }
  }, [currentIndex, isScanning]);

  const handleStartScan = () => {
    setLogs([]);
    setCurrentIndex(0);
    setIsScanning(true);
  };

  // Run initial scan on mount
  useEffect(() => {
    handleStartScan();
  }, []);

  return (
    <div className="w-full flex flex-col border border-zinc-800 bg-zinc-950 rounded-2xl overflow-hidden shadow-neon-glow font-mono text-xs">
      
      {/* Console Header Bar */}
      <div className="flex items-center justify-between bg-zinc-900 px-6 py-3 border-b border-zinc-800">
        <div className="flex items-center gap-2.5">
          <Shield className="w-4 h-4 text-cyan-400" />
          <span className="text-zinc-350 font-bold tracking-wider text-[11px] uppercase">Compliance Center</span>
        </div>
        
        <button
          onClick={handleStartScan}
          disabled={isScanning}
          className={`flex items-center gap-1.5 px-3 py-1 rounded bg-zinc-950 border border-zinc-850 text-[10px] text-zinc-300 hover:text-cyan-400 hover:border-cyan-400/40 transition-colors ${
            isScanning ? 'opacity-40 cursor-not-allowed' : ''
          }`}
        >
          <RefreshCw className={`w-3 h-3 ${isScanning ? 'animate-spin' : ''}`} />
          <span>RUN COMPLIANCE SCAN</span>
        </button>
      </div>

      {/* Terminal Screen Console logs */}
      <div className="p-6 min-h-[260px] max-h-[300px] overflow-y-auto flex flex-col gap-2 bg-zinc-950/80 backdrop-blur-sm select-text">
        {logs.map((log, index) => (
          <div key={index} className="flex gap-2.5 items-start leading-relaxed animate-fade-in">
            <span className="text-zinc-600 text-[10px] select-none pt-0.5">[{log.timestamp}]</span>
            <span className={
              log.type === 'success' ? 'text-cyan-400' :
              log.type === 'warn' ? 'text-yellow-450' :
              log.type === 'error' ? 'text-rose-500' :
              'text-zinc-400'
            }>
              {log.text}
            </span>
          </div>
        ))}
        {isScanning && (
          <div className="flex gap-1.5 items-center mt-1 text-cyan-400 animate-pulse">
            <span className="w-1.5 h-3 bg-cyan-400 block animate-ping"></span>
            <span>Parsing node security vulnerabilities...</span>
          </div>
        )}
      </div>

      {/* Compliance diagnostics overview footer */}
      <div className="grid grid-cols-3 gap-1.5 border-t border-zinc-800 bg-zinc-900/40 px-6 py-4 text-[10px]">
        <div className="flex flex-col gap-0.5">
          <span className="text-zinc-550 uppercase">Vulnerability Auditing</span>
          <span className="text-zinc-300 font-bold flex items-center gap-1">
            <CheckCircle className="w-3.5 h-3.5 text-cyan-400" /> RoboShadow v3.1
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-zinc-550 uppercase">Input Sanitization</span>
          <span className="text-zinc-300 font-bold flex items-center gap-1">
            <CheckCircle className="w-3.5 h-3.5 text-cyan-400" /> Sanitizer Active
          </span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-zinc-550 uppercase">WAF Policies</span>
          <span className="text-zinc-300 font-bold flex items-center gap-1">
            <CheckCircle className="w-3.5 h-3.5 text-cyan-400" /> Shield Configured
          </span>
        </div>
      </div>

    </div>
  );
};
export default SecurityConsole;
