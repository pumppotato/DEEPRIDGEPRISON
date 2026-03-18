import { useState } from 'react';
import { motion } from 'motion/react';
import { factions } from '../data';
import { Shield, Users, FileText, AlertTriangle } from 'lucide-react';

export default function Portal() {
  const [activeTab, setActiveTab] = useState('notice');
  const [selectedProfile, setSelectedProfile] = useState<any>(null);

  const inmates = factions.filter(f => f.id !== 'wardens').flatMap(f => f.characters.map(c => ({...c, faction: f.name})));
  const staff = factions.find(f => f.id === 'wardens')?.characters || [];

  return (
    <div className="min-h-screen bg-dr-bg flex flex-col font-mono text-sm">
      {/* Header */}
      <header className="border-b border-dr-border bg-dr-panel px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-2 h-2 bg-dr-accent animate-pulse" />
          <h1 className="text-dr-accent tracking-widest uppercase font-bold">Deep Ridge Penitentiary // Civil Service</h1>
        </div>
        <div className="text-dr-muted text-xs">
          SESSION: ACTIVE | SECURE CONNECTION
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 border-r border-dr-border bg-dr-panel/50 p-4 flex flex-col gap-2">
          <button 
            onClick={() => setActiveTab('notice')}
            className={`flex items-center gap-3 px-4 py-3 text-left transition-colors ${activeTab === 'notice' ? 'bg-dr-accent/10 text-dr-accent border border-dr-accent/30' : 'text-dr-muted hover:text-gray-300 hover:bg-dr-border/30 border border-transparent'}`}
          >
            <AlertTriangle className="w-4 h-4" />
            <span>공지사항 (Notice)</span>
          </button>
          <button 
            onClick={() => setActiveTab('inmates')}
            className={`flex items-center gap-3 px-4 py-3 text-left transition-colors ${activeTab === 'inmates' ? 'bg-dr-accent/10 text-dr-accent border border-dr-accent/30' : 'text-dr-muted hover:text-gray-300 hover:bg-dr-border/30 border border-transparent'}`}
          >
            <Users className="w-4 h-4" />
            <span>수용자 조회 (Inmates)</span>
          </button>
          <button 
            onClick={() => setActiveTab('staff')}
            className={`flex items-center gap-3 px-4 py-3 text-left transition-colors ${activeTab === 'staff' ? 'bg-dr-accent/10 text-dr-accent border border-dr-accent/30' : 'text-dr-muted hover:text-gray-300 hover:bg-dr-border/30 border border-transparent'}`}
          >
            <Shield className="w-4 h-4" />
            <span>직원 조회 (Staff)</span>
          </button>
          <button 
            onClick={() => setActiveTab('complaint')}
            className={`flex items-center gap-3 px-4 py-3 text-left transition-colors ${activeTab === 'complaint' ? 'bg-dr-accent/10 text-dr-accent border border-dr-accent/30' : 'text-dr-muted hover:text-gray-300 hover:bg-dr-border/30 border border-transparent'}`}
          >
            <FileText className="w-4 h-4" />
            <span>민원 접수 (Complaint)</span>
          </button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'notice' && (
              <div className="max-w-3xl space-y-6">
                <h2 className="text-2xl text-white uppercase tracking-widest border-b border-dr-border pb-4">System Notice</h2>
                <div className="bg-dr-panel border border-dr-border p-6 text-dr-text leading-relaxed space-y-4">
                  <p className="text-dr-accent font-bold">경고: 모든 접속 기록 및 활동은 감시됩니다.</p>
                  <ul className="list-disc list-inside space-y-2 text-dr-muted">
                    <li>본 사이트는 딥릿지 교도소의 공식 온라인 민원 창구입니다.</li>
                    <li>모든 민원 처리에는 '크레딧'이 요구됩니다.</li>
                    <li>수용자의 상벌점(스티커) 현황에 따라 민원이 반려될 수 있습니다.</li>
                    <li>무분별한 민원 제기 시, 관련 수용자에게 벌점이 부과됩니다.</li>
                  </ul>
                  <p className="text-xs text-dr-border pt-4 mt-4 border-t border-dr-border">
                    DEEP RIDGE PENITENTIARY. NO ESCAPE.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'inmates' && (
              <div className="space-y-6">
                <h2 className="text-2xl text-white uppercase tracking-widest border-b border-dr-border pb-4">Inmate Database</h2>
                <div className="border border-dr-border bg-dr-panel overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-dr-border/30 text-dr-muted text-xs uppercase tracking-wider">
                        <th className="p-4 border-b border-dr-border">ID</th>
                        <th className="p-4 border-b border-dr-border">Name</th>
                        <th className="p-4 border-b border-dr-border">Faction</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-dr-border text-gray-300">
                      {inmates.map((inmate) => (
                        <tr key={inmate.id} className="hover:bg-dr-border/10 transition-colors">
                          <td className="p-4 text-dr-accent">{inmate.number || 'UNKNOWN'}</td>
                          <td className="p-4 font-bold cursor-pointer hover:text-dr-accent underline decoration-dr-border hover:decoration-dr-accent transition-colors" onClick={() => setSelectedProfile(inmate)}>{inmate.name}</td>
                          <td className="p-4 text-xs">{inmate.faction}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'staff' && (
              <div className="space-y-6">
                <h2 className="text-2xl text-white uppercase tracking-widest border-b border-dr-border pb-4">Staff Directory</h2>
                <div className="border border-dr-border bg-dr-panel overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-dr-border/30 text-dr-muted text-xs uppercase tracking-wider">
                        <th className="p-4 border-b border-dr-border">Role</th>
                        <th className="p-4 border-b border-dr-border">Name</th>
                        <th className="p-4 border-b border-dr-border">Clearance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-dr-border text-gray-300">
                      {staff.map((member) => (
                        <tr key={member.id} className="hover:bg-dr-border/10 transition-colors">
                          <td className="p-4 text-dr-accent">{member.role}</td>
                          <td 
                            className={`p-4 font-bold ${member.id !== 'rudolf' ? 'cursor-pointer hover:text-dr-accent underline decoration-dr-border hover:decoration-dr-accent transition-colors' : 'text-dr-muted cursor-not-allowed'}`} 
                            onClick={() => member.id !== 'rudolf' && setSelectedProfile({...member, faction: 'STAFF'})}
                          >
                            {member.name}
                            {member.id === 'rudolf' && <span className="ml-2 text-xs text-red-500">[ACCESS DENIED]</span>}
                          </td>
                          <td className="p-4 text-xs">LEVEL {member.age === '불명' ? 'MAX' : '4'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'complaint' && (
              <div className="max-w-2xl space-y-6">
                <h2 className="text-2xl text-white uppercase tracking-widest border-b border-dr-border pb-4">File a Complaint</h2>
                <form className="space-y-6 bg-dr-panel p-6 border border-dr-border" onSubmit={(e) => e.preventDefault()}>
                  <div className="space-y-2">
                    <label className="text-xs text-dr-muted uppercase tracking-wider">Target ID / Name</label>
                    <input type="text" className="w-full bg-black border border-dr-border p-3 text-white focus:outline-none focus:border-dr-accent transition-colors" placeholder="Enter subject..." />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-dr-muted uppercase tracking-wider">Reason for Complaint</label>
                    <textarea className="w-full bg-black border border-dr-border p-3 text-white h-32 focus:outline-none focus:border-dr-accent transition-colors" placeholder="State your business..." />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-dr-muted uppercase tracking-wider">Credit Offering (Bribe)</label>
                    <input type="number" className="w-full bg-black border border-dr-border p-3 text-white focus:outline-none focus:border-dr-accent transition-colors" placeholder="0" />
                  </div>
                  <button className="w-full bg-dr-border hover:bg-dr-accent text-white py-4 uppercase tracking-widest font-bold transition-colors">
                    Submit Request
                  </button>
                  <p className="text-center text-xs text-dr-muted mt-4">
                    * Non-refundable. Processing not guaranteed.
                  </p>
                </form>
              </div>
            )}
          </motion.div>
        </main>
      </div>

      {/* Dossier Modal */}
      {selectedProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#0a0a0a] border border-dr-border w-full max-w-2xl max-h-[90vh] overflow-y-auto relative shadow-2xl shadow-dr-accent/20"
          >
            {/* Header */}
            <div className="border-b border-dr-border p-4 flex justify-between items-center bg-dr-panel sticky top-0 z-10">
              <span className="text-dr-accent font-bold tracking-widest flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                CLASSIFIED DOCUMENT
              </span>
              <button onClick={() => setSelectedProfile(null)} className="text-dr-muted hover:text-white transition-colors">
                CLOSE [X]
              </button>
            </div>
            
            {/* Body */}
            <div className="p-8 font-mono text-sm space-y-6 text-gray-300">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="w-32 h-40 border border-dr-border bg-black shrink-0 relative overflow-hidden">
                  <img 
                    src={`https://raw.githubusercontent.com/pumppotato/DRP/refs/heads/main/${selectedProfile.imageCode}0.png`} 
                    className="w-full h-full object-cover opacity-70" 
                    alt="profile" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-dr-accent/10 mix-blend-overlay"></div>
                </div>
                <div className="space-y-2 flex-1">
                  <div className="border-b border-dr-border pb-2 mb-4">
                    <h3 className="text-3xl text-white font-display tracking-widest uppercase">{selectedProfile.name}</h3>
                    <p className="text-dr-accent text-xs mt-1">ID: {selectedProfile.number || 'CLASSIFIED'}</p>
                  </div>
                  <p><span className="text-dr-muted w-24 inline-block">AGE:</span> {selectedProfile.age}</p>
                  <p><span className="text-dr-muted w-24 inline-block">ROLE:</span> {selectedProfile.role}</p>
                  <p><span className="text-dr-muted w-24 inline-block">FACTION:</span> <span className="uppercase">{selectedProfile.faction || 'STAFF'}</span></p>
                </div>
              </div>
              
              <div className="space-y-4 pt-4 border-t border-dr-border">
                <div>
                  <span className="text-dr-muted block mb-1">RESIDENCE (거주구역):</span>
                  <p className="bg-black border border-dr-border p-3 text-gray-300 leading-relaxed">{selectedProfile.residence}</p>
                </div>
                <div>
                  <span className="text-dr-muted block mb-1">PSYCHOLOGICAL PROFILE:</span>
                  <p className="bg-black border border-dr-border p-3 text-gray-300 leading-relaxed">{selectedProfile.personality}</p>
                </div>
                <div>
                  <span className="text-dr-muted block mb-1">DESIGNATED SYMBOL:</span>
                  <div className="bg-black border border-dr-border p-3 text-xl text-gray-300">
                    {selectedProfile.symbol}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
