import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Shield, 
  Calculator, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingUp, 
  RotateCcw, 
  Award, 
  Info, 
  HelpCircle,
  AlertCircle,
  Activity
} from 'lucide-react'
import confetti from 'canvas-confetti'
import './App.css'

function App() {
  // Input fields state
  const [totalClasses, setTotalClasses] = useState('')
  const [classesAttended, setClassesAttended] = useState('')
  const [remainingClasses, setRemainingClasses] = useState('')
  
  // Results & UI state
  const [results, setResults] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const [serverStatus, setServerStatus] = useState('checking') // 'checking' | 'online' | 'offline'

  // SVG Progress Ring calculations
  const radius = 80
  const circumference = 2 * Math.PI * radius

  // Verify backend connection on load
  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then(res => {
        if (res.ok) setServerStatus('online')
        else setServerStatus('offline')
      })
      .catch(() => setServerStatus('offline'))
  }, [])

  // Helper to trigger confetti explosion
  const triggerConfettiExplosion = () => {
    const duration = 3 * 1000
    const animationEnd = Date.now() + duration
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 }

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min
    }

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now()

      if (timeLeft <= 0) {
        return clearInterval(interval)
      }

      const particleCount = 50 * (timeLeft / duration)
      // since particles fall down, start a bit higher than random
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } })
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } })
    }, 250)
  }

  // Client side validation
  const validateInputs = () => {
    const total = Number(totalClasses)
    const attended = Number(classesAttended)
    const remaining = Number(remainingClasses)

    if (!totalClasses || isNaN(total) || total <= 0) {
      return "Total classes held must be greater than 0."
    }
    if (classesAttended === '' || isNaN(attended) || attended < 0) {
      return "Classes attended cannot be negative."
    }
    if (remainingClasses === '' || isNaN(remaining) || remaining < 0) {
      return "Remaining classes cannot be negative."
    }
    if (attended > total) {
      return "Classes attended cannot exceed total classes held."
    }
    return null
  }

  // Calculate Handler
  const handleCalculate = async (e) => {
    e.preventDefault()
    setError(null)

    const validationError = validateInputs()
    if (validationError) {
      setError(validationError)
      return
    }

    setLoading(true)
    try {
      const response = await fetch('http://localhost:5000/api/calculate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          totalClasses: Number(totalClasses),
          classesAttended: Number(classesAttended),
          remainingClasses: Number(remainingClasses)
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to calculate attendance.")
      }

      setResults(data)
      
      // Trigger confetti if high attendance (>= 90%)
      if (data.triggerConfetti) {
        triggerConfettiExplosion()
      }
    } catch (err) {
      setError(err.message || "Could not connect to the backend server. Please verify it is running.")
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setTotalClasses('')
    setClassesAttended('')
    setRemainingClasses('')
    setResults(null)
    setError(null)
  }

  return (
    <div className="min-h-screen bg-[#050609] relative flex flex-col items-center justify-between p-4 md:p-8 overflow-hidden">
      {/* Glow Beams */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-neon-blue/10 blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-neon-purple/10 blur-[120px] pointer-events-none animate-pulse-glow" style={{ animationDelay: '-4s' }} />

      {/* Main Container */}
      <div className="w-full max-w-5xl z-10 flex flex-col gap-6">
        
        {/* Header / Brand */}
        <header className="flex flex-col md:flex-row items-center justify-between gap-4 py-4 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-neon-purple/20 to-neon-blue/20 border border-neon-blue/30 glow-blue animate-float">
              <Shield className="w-6 h-6 text-neon-blue" />
            </div>
            <div>
              <h1 className="text-2xl font-bold font-display tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                Smart Attendance Guardian
              </h1>
              <p className="text-xs text-slate-400 tracking-wider uppercase font-sans">
                Predictive AI-Powered Tracker
              </p>
            </div>
          </div>

          {/* Connection Status Badge */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glassmorphism text-xs">
            <span className={`w-2 h-2 rounded-full ${
              serverStatus === 'online' ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 
              serverStatus === 'offline' ? 'bg-rose-500 shadow-[0_0_8px_#f43f5e]' : 
              'bg-amber-500 animate-pulse'
            }`} />
            <span className="text-slate-300 font-medium">
              API Server: {serverStatus.toUpperCase()}
            </span>
          </div>
        </header>

        {/* Dashboard Grid */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Form Side */}
          <section className="lg:col-span-5 flex flex-col gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glassmorphism p-6 rounded-2xl relative overflow-hidden"
            >
              {/* Card Header */}
              <div className="flex items-center gap-2.5 mb-6">
                <Calculator className="w-5 h-5 text-neon-purple" />
                <h2 className="text-lg font-semibold font-display text-white">Calculator Controls</h2>
              </div>

              {/* Form */}
              <form onSubmit={handleCalculate} className="space-y-5">
                {/* Input 1 */}
                <div className="space-y-1.5">
                  <label htmlFor="totalClasses" className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                    Total Classes Held
                  </label>
                  <input
                    id="totalClasses"
                    type="number"
                    min="1"
                    placeholder="e.g. 100"
                    value={totalClasses}
                    onChange={(e) => setTotalClasses(e.target.value)}
                    className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all"
                  />
                </div>

                {/* Input 2 */}
                <div className="space-y-1.5">
                  <label htmlFor="classesAttended" className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                    Classes Attended
                  </label>
                  <input
                    id="classesAttended"
                    type="number"
                    min="0"
                    placeholder="e.g. 80"
                    value={classesAttended}
                    onChange={(e) => setClassesAttended(e.target.value)}
                    className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all"
                  />
                </div>

                {/* Input 3 */}
                <div className="space-y-1.5">
                  <label htmlFor="remainingClasses" className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                    Remaining Classes
                  </label>
                  <input
                    id="remainingClasses"
                    type="number"
                    min="0"
                    placeholder="e.g. 20"
                    value={remainingClasses}
                    onChange={(e) => setRemainingClasses(e.target.value)}
                    className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all"
                  />
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-gradient-to-r from-neon-purple to-neon-blue hover:from-neon-purple/90 hover:to-neon-blue/90 text-white font-semibold font-display rounded-xl py-3 px-4 shadow-[0_0_20px_rgba(157,78,221,0.25)] hover:shadow-[0_0_25px_rgba(0,242,254,0.4)] transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-98 disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Calculating...
                      </>
                    ) : (
                      <>
                        <Calculator className="w-5 h-5" />
                        Calculate Status
                      </>
                    )}
                  </button>
                  
                  <button
                    type="button"
                    onClick={handleReset}
                    className="bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl p-3 transition-all cursor-pointer active:scale-98"
                    title="Reset Fields"
                  >
                    <RotateCcw className="w-5 h-5" />
                  </button>
                </div>
              </form>

              {/* Error messages */}
              <AnimatePresence>
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 p-3 bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm rounded-xl flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-rose-400" />
                    <span>{error}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </section>

          {/* Results Side */}
          <section className="lg:col-span-7 flex flex-col gap-6">
            <AnimatePresence mode="wait">
              {!results ? (
                // Waiting/Placeholder State
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="glassmorphism p-12 rounded-2xl flex flex-col items-center justify-center text-center min-h-[480px]"
                >
                  <div className="w-16 h-16 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center mb-4 text-slate-500 relative">
                    <div className="absolute inset-0 rounded-full border border-neon-blue/10 animate-ping" />
                    <Activity className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold font-display text-white mb-2">Awaiting Input Parameters</h3>
                  <p className="text-slate-400 text-sm max-w-sm">
                    Enter the total classes held, classes attended, and remaining classes to calculate current metrics and predict eligibility.
                  </p>
                </motion.div>
              ) : (
                // Results State
                <motion.div
                  key="results"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  
                  {/* Circular Gauge Card */}
                  <div className="glassmorphism p-6 rounded-2xl flex flex-col items-center justify-center text-center relative overflow-hidden">
                    <div className="absolute top-2 right-2 p-1.5 rounded-lg bg-white/5 border border-white/5" title="Interactive Metric">
                      <Award className="w-4 h-4 text-neon-blue" />
                    </div>

                    <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-6">Current Attendance</h3>

                    {/* SVG Circular Ring */}
                    <div className="relative w-44 h-44 flex items-center justify-center mb-6">
                      <svg className="w-full h-full transform -rotate-90">
                        {/* Background Ring */}
                        <circle
                          cx="88"
                          cy="88"
                          r={radius}
                          stroke="rgba(255,255,255,0.03)"
                          strokeWidth="12"
                          fill="transparent"
                        />
                        {/* Foreground Ring */}
                        <motion.circle
                          cx="88"
                          cy="88"
                          r={radius}
                          stroke="url(#neonGradient)"
                          strokeWidth="12"
                          fill="transparent"
                          strokeDasharray={circumference}
                          initial={{ strokeDashoffset: circumference }}
                          animate={{ strokeDashoffset: circumference - (Math.min(100, results.currentAttendance) / 100) * circumference }}
                          transition={{ duration: 1.2, ease: "easeOut" }}
                          strokeLinecap="round"
                        />
                        {/* Definitions for Gradient */}
                        <defs>
                          <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#9d4edd" />
                            <stop offset="100%" stopColor="#00f2fe" />
                          </linearGradient>
                        </defs>
                      </svg>
                      
                      {/* Inner Text */}
                      <div className="absolute flex flex-col items-center">
                        <motion.span 
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 0.4 }}
                          className="text-3xl font-bold font-display tracking-tight text-white"
                        >
                          {results.currentAttendance}%
                        </motion.span>
                        <span className="text-2xs text-slate-400 font-sans tracking-wide mt-1 uppercase">
                          {results.classesAttended} / {results.totalClasses} classes
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Status & Eligibility Card */}
                  <div className="flex flex-col gap-6">
                    {/* Status Warning/Success Card */}
                    <motion.div 
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.1 }}
                      className={`p-6 rounded-2xl border ${
                        results.statusType === 'warning' 
                          ? 'bg-rose-950/20 border-rose-500/20 glow-red text-rose-300' 
                          : 'bg-emerald-950/20 border-emerald-500/20 glow-green text-emerald-300'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 mb-3">
                        {results.statusType === 'warning' ? (
                          <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
                        ) : (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                        )}
                        <h4 className="font-bold font-display uppercase tracking-wider text-xs">
                          {results.statusType === 'warning' ? 'Alert Level: Shortage' : 'Compliance Level: Safe'}
                        </h4>
                      </div>
                      <p className="text-sm font-medium leading-relaxed">
                        {results.statusMessage}
                      </p>
                    </motion.div>

                    {/* Predictive Stats Card */}
                    <motion.div 
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="glassmorphism p-6 rounded-2xl flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <TrendingUp className="w-4 h-4 text-neon-blue" />
                          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                            Future Prediction
                          </h4>
                        </div>
                        
                        <div className="flex items-baseline gap-2 mb-2">
                          <span className="text-2xl font-bold font-display text-white">
                            {results.predictedAttendance}%
                          </span>
                          <span className="text-xs text-slate-400">Max Possible</span>
                        </div>
                        
                        <p className="text-xs text-slate-300 leading-relaxed mb-4">
                          If you attend all <span className="text-neon-blue font-semibold">{results.remainingClasses} remaining</span> classes, your attendance can reach a maximum of {results.predictedAttendance}%.
                        </p>
                      </div>

                      {/* Small Indicator Bar */}
                      <div className="w-full bg-slate-950/80 rounded-full h-1.5 border border-white/5 overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min(100, results.predictedAttendance)}%` }}
                          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                          className={`h-full rounded-full bg-gradient-to-r ${
                            results.predictedAttendance >= 75 ? 'from-neon-purple to-neon-blue' : 'from-rose-500 to-rose-400'
                          }`}
                        />
                      </div>
                    </motion.div>
                  </div>

                  {/* Message Blocks (Eligibility & Action Required) spanning full width */}
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="md:col-span-2 glassmorphism p-5 rounded-2xl flex flex-col gap-4"
                  >
                    {/* Eligibility message */}
                    <div className="flex gap-3 items-start border-b border-white/5 pb-4 text-sm text-slate-300">
                      <div className="p-1.5 rounded-lg bg-white/5 mt-0.5 shrink-0">
                        <Info className="w-4 h-4 text-neon-blue" />
                      </div>
                      <div>
                        <h5 className="font-bold text-xs text-slate-400 uppercase tracking-wide mb-1">
                          Eligibility Forecast
                        </h5>
                        <p className="leading-relaxed font-medium">
                          {results.eligibilityMessage}
                        </p>
                      </div>
                    </div>

                    {/* Action required classes details */}
                    <div className="flex gap-3 items-start text-sm text-slate-300">
                      <div className="p-1.5 rounded-lg bg-white/5 mt-0.5 shrink-0">
                        <TrendingUp className={`w-4 h-4 ${results.currentAttendance < 75 ? 'text-rose-400' : 'text-emerald-400'}`} />
                      </div>
                      <div>
                        <h5 className="font-bold text-xs text-slate-400 uppercase tracking-wide mb-1">
                          Action Checklist
                        </h5>
                        {results.currentAttendance < 75 ? (
                          <p className="leading-relaxed">
                            You need to attend <span className="text-neon-purple font-bold text-base bg-neon-purple/10 px-2 py-0.5 rounded border border-neon-purple/20">{results.additionalClassesRequired} more</span> consecutive classes to cross the 75% attendance threshold.
                          </p>
                        ) : (
                          <p className="leading-relaxed">
                            Excellent work! You are currently meeting the 75% attendance criteria. Maintain your schedule to stay eligible for final examinations.
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>

                </motion.div>
              )}
            </AnimatePresence>
          </section>

        </main>

        {/* Footer */}
        <footer className="text-center py-6 mt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Smart Attendance Guardian. Premium Dashboard Interface.
          </p>
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span className="hover:text-neon-blue transition-colors cursor-pointer">Security Protocol Active</span>
            <span className="text-slate-600">|</span>
            <span className="hover:text-neon-purple transition-colors cursor-pointer">Real-time calculations active</span>
          </div>
        </footer>

      </div>
    </div>
  )
}

export default App
