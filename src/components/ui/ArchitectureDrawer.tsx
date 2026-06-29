import React from 'react';
import { useStore } from '../../store/useStore';
import { X, Server, Database, Cloud, Activity, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ArchitectureDrawer: React.FC = () => {
  const activeArchitectureProject = useStore((state) => state.activeArchitectureProject);
  const setActiveArchitectureProject = useStore((state) => state.setActiveArchitectureProject);

  const handleClose = () => {
    setActiveArchitectureProject(null);
  };

  return (
    <AnimatePresence>
      {activeArchitectureProject && (
        <div className="fixed inset-0 z-50 flex justify-end font-mono text-xs">
          
          {/* Backdrop overlay */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.55 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-zinc-950 backdrop-blur-sm cursor-pointer"
          />

          {/* Drawer Panel Container */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 22, stiffness: 150 }}
            className="relative w-full max-w-lg md:max-w-2xl h-screen bg-zinc-950 border-l border-zinc-800 p-8 flex flex-col justify-between shadow-2xl z-10 overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-400" />
                <h3 className="text-sm font-bold text-zinc-100 uppercase tracking-widest">
                  System Architecture Schematic
                </h3>
              </div>
              <button 
                onClick={handleClose}
                className="text-zinc-500 hover:text-zinc-200 p-1 bg-zinc-900 rounded-md border border-zinc-850 hover:border-zinc-700 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content Diagrams */}
            <div className="flex-1 py-8 flex flex-col gap-6">
              
              {activeArchitectureProject === 'proj-oap' ? (
                /* CASE A: OAP Sync AWS Event-Driven Schematic */
                <div className="flex flex-col gap-6 animate-fade-in">
                  <div>
                    <h4 className="text-sm font-bold text-zinc-200">OAP SYNC INTEGRATION PIPELINE</h4>
                    <p className="text-[11px] text-zinc-500 mt-1 leading-relaxed">
                      AWS serverless pipeline synchronizing inventory feeds. Events trigger on file creation, routing data to transactional databases.
                    </p>
                  </div>

                  {/* SVG Blueprint Flow */}
                  <div className="w-full bg-zinc-900/40 border border-zinc-850 p-6 rounded-xl flex items-center justify-center">
                    <svg viewBox="0 0 540 180" className="w-full h-auto text-zinc-300 font-mono text-[9px]">
                      {/* S3 Node */}
                      <rect x="10" y="50" width="70" height="40" rx="4" fill="#18181b" stroke="#06b6d4" strokeWidth="1" />
                      <text x="45" y="74" textAnchor="middle" fill="#06b6d4" fontWeight="bold">Amazon S3</text>
                      <text x="45" y="84" textAnchor="middle" fill="#71717a">Bucket Store</text>

                      {/* Arrow 1 */}
                      <line x1="80" y1="70" x2="135" y2="70" stroke="#52525b" strokeWidth="1" strokeDasharray="3" />
                      <polygon points="135,70 128,66 128,74" fill="#52525b" />
                      <text x="107" y="62" textAnchor="middle" fill="#71717a" fontSize="7">S3 Event</text>

                      {/* SNS Node */}
                      <rect x="140" y="50" width="70" height="40" rx="4" fill="#18181b" stroke="#8b5cf6" strokeWidth="1" />
                      <text x="175" y="74" textAnchor="middle" fill="#8b5cf6" fontWeight="bold">AWS SNS</text>
                      <text x="175" y="84" textAnchor="middle" fill="#71717a">Message Topic</text>

                      {/* Arrow 2 */}
                      <line x1="210" y1="70" x2="265" y2="70" stroke="#52525b" strokeWidth="1" strokeDasharray="3" />
                      <polygon points="265,70 258,66 258,74" fill="#52525b" />
                      <text x="237" y="62" textAnchor="middle" fill="#71717a" fontSize="7">Trigger</text>

                      {/* Lambda Node */}
                      <rect x="270" y="50" width="80" height="40" rx="4" fill="#18181b" stroke="#eab308" strokeWidth="1" />
                      <text x="310" y="74" textAnchor="middle" fill="#eab308" fontWeight="bold">AWS Lambda</text>
                      <text x="310" y="84" textAnchor="middle" fill="#71717a">Compute Engine</text>

                      {/* Split Arrow */}
                      <path d="M 350,70 L 390,70 L 390,40 L 435,40" fill="none" stroke="#52525b" strokeWidth="1" strokeDasharray="3" />
                      <polygon points="435,40 428,36 428,44" fill="#52525b" />
                      
                      <path d="M 350,70 L 390,70 L 390,100 L 435,100" fill="none" stroke="#52525b" strokeWidth="1" strokeDasharray="3" />
                      <polygon points="435,100 428,96 428,104" fill="#52525b" />

                      {/* DynamoDB Node */}
                      <rect x="440" y="20" width="85" height="35" rx="4" fill="#18181b" stroke="#a855f7" strokeWidth="1" />
                      <text x="482" y="41" textAnchor="middle" fill="#a855f7" fontWeight="bold">AWS DynamoDB</text>

                      {/* CRM API Node */}
                      <rect x="440" y="80" width="85" height="35" rx="4" fill="#18181b" stroke="#3b82f6" strokeWidth="1" />
                      <text x="482" y="101" textAnchor="middle" fill="#3b82f6" fontWeight="bold">CRM REST API</text>
                    </svg>
                  </div>

                  <div className="flex flex-col gap-3 pt-4 border-t border-zinc-900">
                    <span className="text-[10px] text-zinc-550 uppercase">Architecture Highlights</span>
                    <ul className="list-disc list-inside space-y-1.5 text-zinc-450 leading-relaxed text-[11px] font-sans">
                      <li>**Serverless Scalability**: AWS Lambda handles burst throughput dynamically without maintaining active servers.</li>
                      <li>**Event-Driven Routing**: Decoupling file ingestion (S3) from processing via SNS topics ensures robust queue fallback mechanisms.</li>
                      <li>**Data Partitioning**: DynamoDB indexes are set up for primary key lookups, resolving queries under 10ms.</li>
                    </ul>
                  </div>
                </div>
              ) : (
                /* CASE B: Mevakart Checkout Schematic */
                <div className="flex flex-col gap-6 animate-fade-in">
                  <div>
                    <h4 className="text-sm font-bold text-zinc-200">MEVAKART TRANSACTION NETWORK</h4>
                    <p className="text-[11px] text-zinc-500 mt-1 leading-relaxed">
                      MERN stack transaction and order processing route. Secures payment verification checks using API webhooks.
                    </p>
                  </div>

                  {/* SVG Blueprint Flow */}
                  <div className="w-full bg-zinc-900/40 border border-zinc-850 p-6 rounded-xl flex items-center justify-center">
                    <svg viewBox="0 0 540 180" className="w-full h-auto text-zinc-300 font-mono text-[9px]">
                      {/* React Client Node */}
                      <rect x="10" y="50" width="80" height="40" rx="4" fill="#18181b" stroke="#06b6d4" strokeWidth="1" />
                      <text x="50" y="74" textAnchor="middle" fill="#06b6d4" fontWeight="bold">React Client</text>
                      <text x="50" y="84" textAnchor="middle" fill="#71717a">Tailwind UI</text>

                      {/* Arrow 1 */}
                      <line x1="90" y1="70" x2="145" y2="70" stroke="#52525b" strokeWidth="1" strokeDasharray="3" />
                      <polygon points="145,70 138,66 138,74" fill="#52525b" />
                      <text x="117" y="62" textAnchor="middle" fill="#71717a" fontSize="7">Checkout Req</text>

                      {/* Express Router Node */}
                      <rect x="150" y="50" width="80" height="40" rx="4" fill="#18181b" stroke="#eab308" strokeWidth="1" />
                      <text x="190" y="74" textAnchor="middle" fill="#eab308" fontWeight="bold">Node / Express</text>
                      <text x="190" y="84" textAnchor="middle" fill="#71717a">API Controller</text>

                      {/* Split paths */}
                      <path d="M 230,70 L 270,70 L 270,40 L 305,40" fill="none" stroke="#52525b" strokeWidth="1" strokeDasharray="3" />
                      <polygon points="305,40 298,36 298,44" fill="#52525b" />
                      <text x="260" y="32" textAnchor="middle" fill="#71717a" fontSize="6">Razorpay SDK</text>

                      <path d="M 230,70 L 270,70 L 270,100 L 305,100" fill="none" stroke="#52525b" strokeWidth="1" strokeDasharray="3" />
                      <polygon points="305,100 298,96 298,104" fill="#52525b" />
                      <text x="260" y="112" textAnchor="middle" fill="#71717a" fontSize="6">Database sync</text>

                      {/* Razorpay API Node */}
                      <rect x="310" y="20" width="85" height="35" rx="4" fill="#18181b" stroke="#3b82f6" strokeWidth="1" />
                      <text x="352" y="41" textAnchor="middle" fill="#3b82f6" fontWeight="bold">Razorpay API</text>

                      {/* MongoDB Node */}
                      <rect x="310" y="80" width="85" height="35" rx="4" fill="#18181b" stroke="#10b981" strokeWidth="1" />
                      <text x="352" y="101" textAnchor="middle" fill="#10b981" fontWeight="bold">MongoDB Core</text>

                      {/* Feedback Webhook Arrow */}
                      <path d="M 395,37 L 450,37 L 450,70 L 420,70" fill="none" stroke="#52525b" strokeWidth="1" strokeDasharray="3" />
                      <polygon points="420,70 427,74 427,66" fill="#52525b" />
                      <text x="455" y="56" textAnchor="middle" fill="#71717a" fontSize="6">Webhook callback</text>
                    </svg>
                  </div>

                  <div className="flex flex-col gap-3 pt-4 border-t border-zinc-900">
                    <span className="text-[10px] text-zinc-550 uppercase">Architecture Highlights</span>
                    <ul className="list-disc list-inside space-y-1.5 text-zinc-450 leading-relaxed text-[11px] font-sans">
                      <li>**Secure Transaction Verification**: Webhook checks ensure payments are fully validated server-side, preventing client-side spoofing.</li>
                      <li>**Collection Indexing**: Mongoose indexing arrays speed up purchase logging and transaction query lookups.</li>
                      <li>**Tailwind Integration**: Built with clean, responsive Tailwind wrappers mapping responsive states.</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-zinc-900 pt-6">
              <button 
                onClick={handleClose}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-200 hover:border-zinc-700 transition-colors"
              >
                <span>CLOSE ARCHITECTURE SCHEMA</span>
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
export default ArchitectureDrawer;
