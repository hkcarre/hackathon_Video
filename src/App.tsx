import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Zap, 
  Target, 
  TrendingUp, 
  MessageSquare, 
  Cpu, 
  ShieldCheck, 
  ArrowRight,
  BarChart3,
  Layers,
  Activity
} from 'lucide-react';
import { Orb } from './components/Orb';
import { CausalChart } from './components/CausalChart';
import { cn } from './lib/utils';

interface Slide {
  id: number;
  title: string;
  headline: string;
  content?: string[];
  visual?: 'orb' | 'chart' | 'problem' | 'vision' | 'features' | 'ui' | 'demo' | 'impact' | 'closing';
  layout?: 'center' | 'split' | 'full';
  speakerNotes?: string;
}

const slides: Slide[] = [
  {
    id: 1,
    title: "LiftLine",
    headline: "Agentic Incrementality Intelligence.",
    visual: 'orb',
    layout: 'center',
    speakerNotes: "Welcome. Today, we aren't just talking about a new tool; we're talking about the future of how we value advertising. This is LiftLine."
  },
  {
    id: 2,
    title: "The Question",
    headline: "What is your true impact?",
    content: ["Not just clicks.", "Not just views.", "Incremental growth."],
    layout: 'center',
    speakerNotes: "Every marketer asks the same question: If I stopped spending tomorrow, what would actually happen? Most tools give you an estimate. We give you the truth."
  },
  {
    id: 3,
    title: "The Problem",
    headline: "Incrementality measurement today is broken.",
    content: [
      "Lagging reports (weeks, not seconds).",
      "Correlation mistaken for causation.",
      "Declining markets hide ad-driven success."
    ],
    visual: 'problem',
    layout: 'split',
    speakerNotes: "Current measurement is reactive. It’s a rearview mirror in a world that moves at the speed of light. We’re losing the signal in the noise."
  },
  {
    id: 4,
    title: "The Vision",
    headline: "From static reporting to Agentic Intelligence.",
    content: ["Always-on.", "Proactive.", "Human-centric."],
    visual: 'vision',
    layout: 'center',
    speakerNotes: "LiftLine is an always-on agent. It doesn't wait for you to ask; it proactively identifies lift, simulates scenarios, and nudges you toward growth."
  },
  {
    id: 5,
    title: "The Engine",
    headline: "The fusion of math and agency.",
    content: [
      "Causal Impact: Google’s model for true lift.",
      "MMM Integration: Baseline trend separation.",
      "NLP Layer: Unstructured data enrichment.",
      "IAB ARTF: Built on the future of agentic standards."
    ],
    visual: 'ui',
    layout: 'full',
    speakerNotes: "We combine the rigor of Causal Impact with the flexibility of MMM, all wrapped in the IAB’s new Agentic Real-Time Framework. It’s the most sophisticated measurement stack ever built."
  },
  {
    id: 6,
    title: "Precision",
    headline: "See the lift as it happens.",
    visual: 'chart',
    layout: 'full',
    speakerNotes: "This is the heart of LiftLine. In real-time, we separate what would have happened anyway from what your ads actually drove. Even in a declining market, you see your true value."
  },
  {
    id: 7,
    title: "The Agent",
    headline: "Intelligence that nudges.",
    content: ["Detected a 12% lift opportunity in Video.", "Should we reallocate budget?"],
    visual: 'features',
    layout: 'split',
    speakerNotes: "LiftLine acts as a proactive partner. It monitors your data 24/7 and delivers 'nudges'—smart, actionable recommendations that keep you ahead of the curve."
  },
  {
    id: 8,
    title: "Foresight",
    headline: "Parallel 'What-if' realities.",
    content: ["Simulate budget shifts before they happen.", "Risk-free experimentation."],
    layout: 'center',
    speakerNotes: "What if you doubled your spend on social? What if you cut search by half? LiftLine simulates these realities in seconds, allowing you to test without risk."
  },
  {
    id: 9,
    title: "Interaction",
    headline: "Ask your data anything.",
    content: ["Natural language insights powered by NLP.", "Why did my ROAS drop yesterday?"],
    visual: 'ui',
    layout: 'split',
    speakerNotes: "No more digging through dashboards. Just ask. LiftLine uses NLP to synthesize unstructured data—like reviews and sentiment—into clear, human answers."
  },
  {
    id: 10,
    title: "The Experience",
    headline: "Designed for clarity.",
    visual: 'ui',
    layout: 'full',
    speakerNotes: "We’ve designed LiftLine to feel premium. It’s not just a dashboard; it’s an experience that inspires confidence and clarity."
  },
  {
    id: 11,
    title: "The Standard",
    headline: "Built for the IAB Agentic Era.",
    content: ["Fully aligned with IAB Tech Lab ARTF.", "Interoperable and future-proof."],
    visual: 'vision',
    layout: 'center',
    speakerNotes: "We aren't just building a product; we're building on a standard. LiftLine is fully aligned with the IAB’s Agentic Real-Time Framework, ensuring interoperability and future-proofing."
  },
  {
    id: 12,
    title: "Impact",
    headline: "Win-win for the ecosystem.",
    content: [
      "Advertisers: Maximize true ROI.",
      "Publishers: Prove incremental value."
    ],
    layout: 'split',
    speakerNotes: "Advertisers get the truth about their spend. Publishers get the proof of their value. LiftLine creates a transparent, high-performance marketplace for everyone."
  },
  {
    id: 13,
    title: "Outcomes",
    headline: "+20% Efficiency Gains.",
    content: ["Faster decisions.", "Better allocation.", "True growth."],
    layout: 'center',
    speakerNotes: "The results are clear. Early simulations show a 20% increase in media efficiency by focusing strictly on incremental lift. This is the new gold standard."
  },
  {
    id: 14,
    title: "Next Steps",
    headline: "Let’s define the future of lift.",
    visual: 'orb',
    layout: 'center',
    speakerNotes: "Incrementality isn't a report you read once a month. It's a pulse you monitor every second. Join us. Let's build the future of advertising intelligence together."
  }
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      setDirection(1);
      setCurrentSlide(prev => prev + 1);
    }
  }, [currentSlide]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide(prev => prev - 1);
    }
  }, [currentSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const slide = slides[currentSlide];

  return (
    <div className="h-screen w-screen overflow-hidden bg-navy-deep flex flex-col relative">
      {/* Navigation Header */}
      <header className="absolute top-0 left-0 w-full p-8 flex justify-between items-center z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-criteo-blue flex items-center justify-center">
            <Activity className="w-5 h-5 text-navy-deep" />
          </div>
          <span className="font-sans font-semibold tracking-tight text-white/90">LiftLine</span>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-xs font-mono text-white/40 uppercase tracking-widest">
            {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>
          <div className="h-4 w-[1px] bg-white/10" />
          <div className="flex items-center gap-4">
            <button 
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className="p-2 rounded-full hover:bg-white/5 disabled:opacity-20 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={nextSlide}
              disabled={currentSlide === slides.length - 1}
              className="p-2 rounded-full hover:bg-white/5 disabled:opacity-20 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide Content */}
      <main className="flex-1 relative flex items-center justify-center px-12 md:px-24">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            initial={{ opacity: 0, x: direction * 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -100 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-7xl"
          >
            {slide.layout === 'center' && (
              <div className="flex flex-col items-center text-center space-y-8">
                {slide.visual === 'orb' && <Orb size="xl" className="mb-12" />}
                <motion.span 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-criteo-blue font-mono text-sm uppercase tracking-[0.3em]"
                >
                  {slide.title}
                </motion.span>
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-6xl md:text-8xl font-sans font-semibold tracking-tight leading-[1.1]"
                >
                  {slide.headline}
                </motion.h1>
                {slide.content && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="flex gap-8 mt-12"
                  >
                    {slide.content.map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-criteo-blue" />
                        <span className="text-white/60 text-lg">{item}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </div>
            )}

            {slide.layout === 'split' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                <div className="space-y-12">
                  <div className="space-y-4">
                    <span className="text-criteo-blue font-mono text-sm uppercase tracking-[0.3em]">
                      {slide.title}
                    </span>
                    <h2 className="text-5xl md:text-7xl font-sans font-semibold tracking-tight leading-tight">
                      {slide.headline}
                    </h2>
                  </div>
                  {slide.content && (
                    <ul className="space-y-6">
                      {slide.content.map((item, i) => (
                        <motion.li 
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.4 + i * 0.1 }}
                          className="flex items-start gap-4 text-xl text-white/70"
                        >
                          <div className="mt-2.5 w-2 h-2 rounded-full bg-criteo-blue shrink-0" />
                          {item}
                        </motion.li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="relative">
                  {slide.visual === 'problem' && (
                    <div className="glass rounded-3xl p-12 aspect-square flex items-center justify-center overflow-hidden">
                      <div className="absolute inset-0 opacity-20">
                        <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-500/20 via-transparent to-transparent" />
                      </div>
                      <div className="grid grid-cols-3 gap-4 w-full">
                        {[...Array(9)].map((_, i) => (
                          <div key={i} className="h-24 bg-white/5 rounded-xl border border-white/10 animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
                        ))}
                      </div>
                    </div>
                  )}
                  {slide.visual === 'features' && (
                    <div className="space-y-6">
                      <div className="glass rounded-2xl p-6 flex items-center gap-6 border-l-4 border-l-criteo-blue">
                        <div className="w-12 h-12 rounded-full bg-criteo-blue/20 flex items-center justify-center">
                          <Zap className="w-6 h-6 text-criteo-blue" />
                        </div>
                        <div>
                          <p className="text-sm font-mono text-white/40 uppercase tracking-wider mb-1">Agent Nudge</p>
                          <p className="text-lg">Detected 12% lift opportunity in Video.</p>
                        </div>
                      </div>
                      <div className="glass rounded-2xl p-6 flex items-center gap-6 opacity-40">
                        <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                          <Target className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm font-mono text-white/40 uppercase tracking-wider mb-1">Status</p>
                          <p className="text-lg">Analyzing parallel realities...</p>
                        </div>
                      </div>
                    </div>
                  )}
                  {slide.visual === 'ui' && (
                    <div className="glass rounded-3xl p-8 aspect-video flex flex-col gap-4">
                      <div className="flex items-center justify-between border-b border-white/10 pb-4">
                        <div className="flex gap-2">
                          <div className="w-3 h-3 rounded-full bg-red-500/50" />
                          <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                          <div className="w-3 h-3 rounded-full bg-green-500/50" />
                        </div>
                        <div className="text-[10px] font-mono text-white/20 uppercase tracking-widest">LiftLine OS v1.0</div>
                      </div>
                      <div className="flex-1 flex gap-4">
                        <div className="w-1/3 bg-white/5 rounded-xl border border-white/10 p-4 space-y-3">
                          <div className="h-2 w-12 bg-criteo-blue/40 rounded" />
                          <div className="h-2 w-full bg-white/10 rounded" />
                          <div className="h-2 w-full bg-white/10 rounded" />
                          <div className="h-2 w-2/3 bg-white/10 rounded" />
                        </div>
                        <div className="flex-1 bg-white/5 rounded-xl border border-white/10 p-4 flex flex-col gap-4">
                          <div className="h-4 w-24 bg-white/10 rounded" />
                          <div className="flex-1 border-b border-white/5" />
                          <div className="h-8 w-full bg-criteo-blue/20 rounded-lg flex items-center px-3">
                            <div className="h-1 w-full bg-criteo-blue/40 rounded" />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {slide.layout === 'full' && (
              <div className="space-y-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                  <div className="space-y-4">
                    <span className="text-criteo-blue font-mono text-sm uppercase tracking-[0.3em]">
                      {slide.title}
                    </span>
                    <h2 className="text-5xl md:text-7xl font-sans font-semibold tracking-tight leading-tight">
                      {slide.headline}
                    </h2>
                  </div>
                  {slide.content && (
                    <div className="flex flex-wrap gap-4">
                      {slide.content.map((item, i) => (
                        <div key={i} className="glass px-6 py-3 rounded-full text-sm font-medium text-white/60">
                          {item}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                {slide.visual === 'chart' && <CausalChart />}
                {slide.visual === 'ui' && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="glass rounded-3xl p-8 space-y-6">
                      <BarChart3 className="w-10 h-10 text-criteo-blue" />
                      <h3 className="text-2xl font-semibold">Causal Impact</h3>
                      <p className="text-white/50 leading-relaxed">Advanced Bayesian structural time-series models to isolate true ad-driven lift from baseline trends.</p>
                    </div>
                    <div className="glass rounded-3xl p-8 space-y-6">
                      <Layers className="w-10 h-10 text-performance-green" />
                      <h3 className="text-2xl font-semibold">MMM Hybrid</h3>
                      <p className="text-white/50 leading-relaxed">Fusing long-term baseline trends with real-time granular experiments for a holistic view of growth.</p>
                    </div>
                    <div className="glass rounded-3xl p-8 space-y-6">
                      <MessageSquare className="w-10 h-10 text-white" />
                      <h3 className="text-2xl font-semibold">Agentic NLP</h3>
                      <p className="text-white/50 leading-relaxed">Synthesizing unstructured data like reviews and social sentiment to provide deep context to performance shifts.</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Speaker Notes / Subtitle Area */}
      <footer className="p-12 flex justify-center">
        <div className="max-w-2xl text-center">
          <p className="text-white/30 italic text-sm leading-relaxed">
            {slide.speakerNotes}
          </p>
        </div>
      </footer>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 h-1 bg-criteo-blue transition-all duration-500 ease-out" style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }} />
    </div>
  );
}
