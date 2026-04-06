import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Signal, Wifi, Battery, Search, User, Compass, Home, Clock, Lock, Zap,
  ArrowDownLeft, ArrowRightLeft, Landmark, UserCircle, ShieldCheck,
  Fingerprint, CheckCircle, Calendar, Scan, SlidersHorizontal, Briefcase,
  Loader2, Check, Cpu, Leaf, Activity, ChevronRight, BarChart3, PieChart
} from 'lucide-react';

const StatusBar = ({ isDark }: { isDark: boolean }) => (
  <div className={`absolute top-0 left-0 w-full h-12 z-50 flex justify-between items-center px-8 transition-colors duration-500 ${isDark ? 'text-slate-900' : 'text-white'}`}>
    <span className="text-xs font-semibold tracking-wider">9:41</span>
    <div className="flex gap-1.5 text-sm">
      <Signal size={16} fill="currentColor" />
      <Wifi size={16} />
      <Battery size={16} fill="currentColor" />
    </div>
  </div>
);

const AssetItem = ({ symbol, name, price, change, isPositive }: any) => (
  <motion.div 
    whileTap={{ scale: 0.98 }}
    className="flex justify-between items-center solid-panel p-4 cursor-pointer"
  >
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center font-bold text-xs border border-neutral-700">{symbol[0]}</div>
      <div>
        <div className="font-bold text-sm text-white">{symbol}</div>
        <div className="text-app-muted text-xs font-medium">{name}</div>
      </div>
    </div>
    <div className="text-right">
      <div className="font-bold text-sm text-white">{price}</div>
      <div className={`text-xs font-bold flex items-center justify-end gap-1 ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
        {isPositive ? <Activity size={12} /> : <Activity size={12} className="rotate-180" />}
        {change}
      </div>
    </div>
  </motion.div>
);

const PortfolioCard = ({ icon, title, returnVal }: any) => (
  <motion.div 
    whileTap={{ scale: 0.98 }}
    className="solid-panel p-5 cursor-pointer"
  >
    <div className="w-10 h-10 rounded-xl bg-neutral-800 flex items-center justify-center mb-4 border border-neutral-700">
      {icon}
    </div>
    <h4 className="font-bold text-sm mb-1 text-white">{title}</h4>
    <div className="text-xs font-bold text-emerald-400">{returnVal}</div>
  </motion.div>
);

const InvestTab = () => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    className="space-y-6 pt-4 pb-24"
  >
    <h1 className="text-3xl font-bold tracking-tight text-white">
      Discover
    </h1>
    
    <div className="flex gap-3 overflow-x-auto pb-2 -mx-6 px-6 scrollbar-hide">
      <div className="px-6 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap bg-white text-black cursor-pointer active:scale-95 transition-transform">Stocks</div>
      <div className="px-6 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap bg-app-surface border border-app-border text-white cursor-pointer hover:bg-app-surface-hover transition-colors">Crypto</div>
      <div className="px-6 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap bg-app-surface border border-app-border text-white cursor-pointer hover:bg-app-surface-hover transition-colors">ETFs</div>
    </div>

    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xs font-bold text-app-muted uppercase tracking-widest">Trending</h2>
        <button className="text-xs text-app-accent hover:text-blue-400 flex items-center gap-1 transition-colors">View All <ChevronRight size={14} /></button>
      </div>
      <div className="space-y-3">
        <AssetItem symbol="AAPL" name="Apple Inc." price="$173.50" change="+1.2%" isPositive />
        <AssetItem symbol="TSLA" name="Tesla Inc." price="$202.10" change="-0.8%" isPositive={false} />
        <AssetItem symbol="BTC" name="Bitcoin" price="$64,230" change="+4.5%" isPositive />
      </div>
    </div>

    <div className="mt-8 pb-4">
      <h2 className="text-xs font-bold text-app-muted uppercase tracking-widest mb-4">Curated Portfolios</h2>
      <div className="grid grid-cols-2 gap-4">
        <PortfolioCard icon={<Cpu className="text-app-accent" size={20} />} title="AI & Tech" returnVal="+14.2% YTD" />
        <PortfolioCard icon={<Leaf className="text-emerald-400" size={20} />} title="Clean Energy" returnVal="+8.7% YTD" />
      </div>
    </div>
  </motion.div>
);

const PreAuthOverlay = ({ onVerify }: { onVerify: () => void }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="absolute inset-0 bg-black/80 backdrop-blur-sm z-20 flex flex-col justify-end pb-24 px-6"
  >
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-[#111111] border border-[#222222] rounded-[32px] p-8 text-center shadow-2xl"
    >
      <div className="w-16 h-16 bg-neutral-800 rounded-full flex items-center justify-center mx-auto mb-6 border border-neutral-700">
        <Lock size={28} className="text-white" />
      </div>
      <h2 className="text-2xl font-bold mb-3 tracking-tight text-white">Unlock Trading</h2>
      <p className="text-app-muted text-sm font-medium mb-8 leading-relaxed">Identity verification is required by regulations to activate your account and deposit funds securely.</p>
      
      <button onClick={onVerify} className="w-full bg-app-accent text-white font-bold rounded-2xl py-4 flex items-center justify-center gap-3 hover:bg-blue-600 active:scale-95 transition-all">
        <ShieldCheck size={20} fill="currentColor" stroke="rgba(37,99,235,1)" className="text-white" />
        <span>Verify with Signzy One-ID</span>
      </button>
      <button className="w-full text-center text-app-muted hover:text-white transition-colors duration-200 text-sm font-semibold mt-6">
        Continue with Manual KYC
      </button>
    </motion.div>
  </motion.div>
);

const HomeTab = () => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    className="space-y-6 pt-4 pb-24"
  >
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Verified</span>
      </div>
      <div className="flex gap-2">
        <div className="w-8 h-8 rounded-full bg-app-surface border border-app-border flex items-center justify-center"><BarChart3 size={14} className="text-app-muted" /></div>
        <div className="w-8 h-8 rounded-full bg-app-surface border border-app-border flex items-center justify-center"><PieChart size={14} className="text-app-muted" /></div>
      </div>
    </div>

    <div className="solid-panel p-6 rounded-[32px]">
      <p className="text-app-muted text-sm font-medium mb-2">Total Balance</p>
      <h1 className="text-5xl font-bold tracking-tighter mb-2 text-white">$12,450<span className="text-app-muted">.00</span></h1>
      <div className="flex items-center gap-2 mb-8">
        <span className="text-xs font-semibold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-md">+2.4% Today</span>
        <span className="text-xs font-medium text-app-muted">Buying Power: $4,200.00</span>
      </div>
      
      <div className="flex gap-3">
        <button className="flex-1 bg-white text-black font-bold rounded-2xl py-3.5 flex items-center justify-center gap-2 active:scale-95 transition-all text-sm">
          <ArrowDownLeft size={18} /> Deposit
        </button>
        <button className="flex-1 bg-app-surface border border-app-border text-white font-bold rounded-2xl py-3.5 flex items-center justify-center gap-2 hover:bg-app-surface-hover active:scale-95 transition-all text-sm">
          <ArrowRightLeft size={18} /> Transfer
        </button>
      </div>
    </div>

    <motion.div 
      whileTap={{ scale: 0.98 }}
      className="solid-panel p-4 flex items-center justify-between mt-8 cursor-pointer"
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-neutral-800 flex items-center justify-center text-white border border-neutral-700">
          <Landmark size={22} />
        </div>
        <div>
          <div className="text-white font-bold text-sm tracking-tight">Link Bank Account</div>
          <div className="text-app-muted text-xs font-medium mt-0.5">For instant deposits & withdrawals</div>
        </div>
      </div>
      <button className="bg-white text-black px-4 py-2 rounded-xl text-xs font-bold active:scale-95 transition-transform">Connect</button>
    </motion.div>

    <div className="mt-8">
      <h2 className="text-xs font-bold text-app-muted uppercase tracking-widest mb-4">Recent Activity</h2>
      <div className="space-y-3">
        <div className="flex justify-between items-center solid-panel p-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-white border border-neutral-700">
              <ShieldCheck size={18} className="text-emerald-400" />
            </div>
            <div>
              <div className="font-bold text-sm text-white">Identity Verified</div>
              <div className="text-app-muted text-xs font-medium">via Signzy One-ID</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs font-bold text-emerald-400">Just now</div>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

const RequirementItem = ({ icon, title, subtitle, badge, bg = "bg-white", border = true }: any) => (
  <div className={`p-4 ${border ? 'border-b border-slate-100' : ''} flex items-center justify-between ${bg}`}>
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-500">
        {icon}
      </div>
      <div>
        <div className="text-sm font-semibold text-slate-900">{title}</div>
        {subtitle && <div className="text-[11px] font-medium mt-1 text-slate-500">{subtitle}</div>}
        {badge && (
          <div className="mt-1.5 flex items-center gap-1.5 bg-sky-50 text-sky-700 px-2 py-1 rounded-md text-[10px] font-medium w-max border border-sky-100">
            {badge}
          </div>
        )}
      </div>
    </div>
    <CheckCircle size={20} className="text-sky-500" fill="currentColor" stroke="white" />
  </div>
);

const SignzyOverlay = ({ step, onCancel, onAuthorize, onComplete }: any) => {
  useEffect(() => {
    if (step === 1) {
      const timer = setTimeout(() => onAuthorize(2), 2500);
      return () => clearTimeout(timer);
    }
    if (step === 3) {
      const timer = setTimeout(() => onComplete(), 2500);
      return () => clearTimeout(timer);
    }
  }, [step, onAuthorize, onComplete]);

  return (
    <motion.div 
      initial={{ y: '100%' }}
      animate={{ y: step > 0 ? '0%' : '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="absolute inset-x-0 bottom-0 bg-signzy-bg font-sans text-signzy-text rounded-t-[32px] shadow-[0_-20px_50px_rgba(0,0,0,0.8)] flex flex-col z-40 overflow-hidden h-[95%]"
    >
      <div className="flex items-center justify-center px-6 py-5 flex-shrink-0 bg-white border-b border-slate-100 z-20 w-full">
        <div className="flex items-center justify-center gap-1.5 text-signzy-accent font-bold tracking-tight text-lg">
          <ShieldCheck size={22} fill="currentColor" stroke="white" /> Signzy
        </div>
      </div>

      <div className="flex-1 relative bg-signzy-surface">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="scanner"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute inset-0 flex flex-col items-center justify-center p-8"
            >
              <div className="relative w-32 h-32 mb-8">
                <div className="absolute inset-0 flex items-center justify-center text-signzy-accent opacity-10">
                  <Fingerprint size={120} strokeWidth={1} />
                </div>
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-3xl">
                  <motion.div 
                    animate={{ y: [-60, 60, -60] }}
                    transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                    className="w-full h-[3px] bg-signzy-accent shadow-[0_0_15px_rgba(37,99,235,1)] rounded-full"
                  />
                </div>
              </div>
              <h2 className="text-2xl font-bold tracking-tight mb-2 text-slate-900">Wallet Locked</h2>
              <p className="text-slate-500 text-sm text-center px-6 leading-relaxed">Authenticate with biometrics to review the Neon Brokerage data request.</p>
              
              <button className="mt-8 text-sm text-slate-500 hover:text-signzy-accent font-semibold transition-colors bg-white px-6 py-3 rounded-full border border-slate-200 shadow-sm active:scale-95">
                Use Passcode Instead
              </button>

              <div className="absolute bottom-12 bg-white px-6 py-3 rounded-full border border-slate-200 flex items-center gap-3 shadow-sm">
                <Loader2 size={16} className="animate-spin text-signzy-accent" />
                <span className="text-xs font-mono text-slate-700 font-semibold tracking-wide">Verifying Device Owner...</span>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="matrix"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ type: "spring", damping: 25 }}
              className="absolute inset-0 flex flex-col"
            >
              <div className="flex-1 overflow-y-auto px-6 pt-6 pb-6 scrollbar-hide">
                <div className="flex flex-col items-center justify-center mb-8">
                  <div className="flex items-center justify-center gap-4 mb-6 w-full">
                    <div className="w-14 h-14 bg-black border border-neutral-800 rounded-[16px] flex items-center justify-center shadow-md relative z-10">
                      <span className="text-white font-bold text-2xl tracking-tighter">N</span>
                    </div>
                    
                    <div className="relative w-20 h-1.5 flex items-center justify-center mx-1 overflow-hidden rounded-full">
                      <div className="absolute w-full h-[2px] bg-slate-200"></div>
                      <motion.div 
                        initial={{ x: "-100%" }}
                        animate={{ x: "100%" }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                        className="absolute w-full h-[2px] bg-signzy-accent"
                        style={{ width: '60%' }}
                      />
                    </div>
                    
                    <div className="w-14 h-14 bg-white border border-slate-200 rounded-[16px] flex items-center justify-center shadow-md text-signzy-accent relative z-10">
                      <ShieldCheck size={28} fill="currentColor" stroke="white" />
                    </div>
                  </div>
                  <h2 className="text-xl font-bold tracking-tight text-slate-900 mb-2">Verification Request</h2>
                  <p className="text-slate-500 text-sm text-center px-2 leading-relaxed">Neon Brokerage is requesting identity details. Signzy protects your raw data using zero-knowledge proofs.</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2 px-1">
                      <Lock size={14} fill="currentColor" /> Required by Brokerage
                    </h3>
                    <div className="bg-white rounded-[20px] border border-slate-200 shadow-sm overflow-hidden">
                      <RequirementItem 
                        icon={<User size={20} fill="currentColor" />}
                        title="Verified Identity"
                        subtitle="Ashish Kumar"
                      />
                      <RequirementItem 
                        icon={<Fingerprint size={20} />}
                        title="National ID (Aadhaar)"
                        badge={<><Lock size={12} fill="currentColor" /> Encrypted (Actual ID Hidden)</>}
                        bg="bg-slate-50/50"
                      />
                      <RequirementItem 
                        icon={<Calendar size={20} />}
                        title="Age Verification"
                        badge={<><CheckCircle size={12} fill="currentColor" stroke="white" /> Verified {'>'}18 (DOB Hidden)</>}
                        bg="bg-slate-50/50"
                      />
                      <RequirementItem 
                        icon={<Scan size={20} />}
                        title="Liveness Check"
                        subtitle="Biometric Match"
                        border={false}
                      />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2 px-1">
                      <SlidersHorizontal size={14} /> Optional Preferences
                    </h3>
                    <div className="bg-white rounded-[20px] border border-slate-200 shadow-sm overflow-hidden">
                      <div className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-4 pr-4">
                          <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 flex-shrink-0">
                            <Briefcase size={20} fill="currentColor" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-slate-900">Income Bracket</div>
                            <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">Share financial tier to unlock advanced margin trading options instantly.</p>
                          </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                          <input type="checkbox" className="sr-only peer" />
                          <div className="w-11 h-6 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-signzy-accent shadow-inner"></div>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Fixed Bottom Action Bar */}
              <div className="flex-shrink-0 bg-white px-6 pt-5 pb-12 sm:pb-8 border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.02)] z-20">
                <button onClick={() => onAuthorize(3)} className="w-full bg-slate-900 text-white font-bold rounded-xl py-3.5 flex items-center justify-center shadow-md hover:bg-black active:scale-95 transition-all text-sm">
                  Authorize & Share Data
                </button>
                
                <button onClick={onCancel} className="w-full mt-2 py-3 text-[13px] font-bold text-slate-400 hover:text-slate-800 transition-colors active:scale-95">
                  Deny Request
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute inset-0 flex flex-col items-center justify-center p-8"
            >
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
                className="w-24 h-24 bg-sky-100 text-sky-500 rounded-full flex items-center justify-center mb-6 shadow-inner border border-sky-200 relative"
              >
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1.5, opacity: 0 }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
                  className="absolute inset-0 bg-sky-400 rounded-full"
                />
                <Check size={48} strokeWidth={3} className="relative z-10" />
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-2xl font-bold tracking-tight mb-2 text-center text-slate-900"
              >
                Authorization Complete
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-slate-500 text-sm text-center px-4 leading-relaxed"
              >
                Encrypted identity proofs generated and shared securely.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-8 bg-white px-4 py-3 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3"
              >
                <Lock size={18} className="text-sky-500" fill="currentColor" />
                <span className="text-xs font-mono text-slate-700 font-bold tracking-wider">Hash: 0x8F2A...9C1B</span>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="absolute bottom-12 flex items-center gap-2 text-slate-400 text-sm font-medium bg-white px-5 py-2.5 rounded-full shadow-sm border border-slate-100"
              >
                <Loader2 size={16} className="animate-spin text-signzy-accent" /> Redirecting...
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const NavItem = ({ icon, label, isActive, onClick, disabled = false }: any) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center w-16 transition-all group ${isActive ? 'text-white' : 'text-app-muted hover:text-white'} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
  >
    <div className={`mb-1.5 p-1.5 rounded-xl transition-colors ${isActive ? 'bg-neutral-800 text-white' : ''}`}>
      {icon}
    </div>
    <span className="text-[10px] font-semibold tracking-wide">{label}</span>
  </button>
);

export default function App() {
  const [step, setStep] = useState(0);
  const [isVerified, setIsVerified] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'invest' | 'history'>('invest');

  const handleVerifyStart = () => setStep(1);
  const handleCancel = () => setStep(0);
  const handleAuthorize = (nextStep: number) => setStep(nextStep);
  const handleComplete = () => {
    setIsVerified(true);
    setStep(0);
    setActiveTab('home');
  };

  const isDark = step > 0;

  return (
    <div className="min-h-screen bg-black flex items-center justify-center sm:p-8 font-sans">
      <div className="w-full h-screen sm:h-[844px] sm:max-w-[390px] bg-app-bg sm:rounded-[48px] shadow-2xl overflow-hidden relative sm:border-[8px] sm:border-neutral-900 flex flex-col text-white">
        
        <StatusBar isDark={isDark} />

        <motion.div 
          animate={{ 
            scale: step > 0 ? 0.93 : 1,
            opacity: step > 0 ? 0.5 : 1,
            y: step > 0 ? -10 : 0
          }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="absolute inset-0 flex flex-col origin-top bg-app-bg"
        >
          {/* Header */}
          <div className="pt-14 px-6 pb-2 flex justify-between items-center flex-shrink-0 z-10">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-white text-black flex items-center justify-center rounded-xl font-bold text-sm tracking-tighter shadow-sm">N</div>
              <span className="font-bold text-xl tracking-tight text-white">neon</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-app-surface border border-app-border flex items-center justify-center hover:bg-app-surface-hover transition-colors cursor-pointer">
              {isVerified ? <User size={18} className="text-white" /> : <Search size={18} className="text-white" />}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-6 relative scrollbar-hide z-10">
            {activeTab === 'invest' && <InvestTab />}
            {activeTab === 'home' && <HomeTab />}
            
            {!isVerified && activeTab === 'invest' && (
              <PreAuthOverlay onVerify={handleVerifyStart} />
            )}
          </div>

          {/* Bottom Nav */}
          <div className="h-20 bg-app-bg border-t border-app-border flex justify-around items-start pt-3 px-2 z-30 pb-4 flex-shrink-0 relative">
            <NavItem 
              icon={<Home size={22} fill={activeTab === 'home' ? 'currentColor' : 'none'} />} 
              label="Home" 
              isActive={activeTab === 'home'} 
              onClick={() => isVerified && setActiveTab('home')}
              disabled={!isVerified}
            />
            <NavItem 
              icon={<Compass size={22} fill={activeTab === 'invest' ? 'currentColor' : 'none'} />} 
              label="Invest" 
              isActive={activeTab === 'invest'} 
              onClick={() => setActiveTab('invest')}
            />
            <NavItem 
              icon={<Clock size={22} fill={activeTab === 'history' ? 'currentColor' : 'none'} />} 
              label="History" 
              isActive={activeTab === 'history'} 
              onClick={() => isVerified && setActiveTab('history')}
              disabled={!isVerified}
            />
          </div>
        </motion.div>

        <SignzyOverlay 
          step={step} 
          onCancel={handleCancel} 
          onAuthorize={handleAuthorize} 
          onComplete={handleComplete} 
        />
      </div>
    </div>
  );
}
