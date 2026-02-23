/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Phone, 
  MapPin, 
  Star, 
  CheckCircle2, 
  Clock, 
  ChevronRight, 
  Users, 
  Dumbbell, 
  ShieldCheck, 
  Smile,
  Navigation,
  Calculator,
  ArrowRight,
  Info
} from "lucide-react";

function BMICalculator() {
  const [weight, setWeight] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState<string>("");

  const calculateBMI = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100;
    if (w > 0 && h > 0) {
      const val = w / (h * h);
      setBmi(parseFloat(val.toFixed(1)));
      if (val < 18.5) setCategory("Underweight");
      else if (val < 25) setCategory("Normal");
      else if (val < 30) setCategory("Overweight");
      else setCategory("Obese");
    }
  };

  return (
    <div className="bg-zinc-900 border border-white/10 rounded-3xl p-8 max-w-md mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center">
          <Calculator className="w-5 h-5 text-emerald-500" />
        </div>
        <h3 className="text-2xl font-bold italic uppercase tracking-tight">BMI Calculator</h3>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-zinc-400 mb-1">Weight (kg)</label>
          <input 
            type="number" 
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors"
            placeholder="e.g. 70"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-400 mb-1">Height (cm)</label>
          <input 
            type="number" 
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors"
            placeholder="e.g. 175"
          />
        </div>
        <button 
          onClick={calculateBMI}
          className="w-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold py-4 rounded-xl transition-all active:scale-95"
        >
          Calculate Now
        </button>

        <AnimatePresence>
          {bmi && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 bg-zinc-950 border border-emerald-500/30 rounded-2xl text-center"
            >
              <div className="text-sm text-zinc-400 uppercase font-bold tracking-widest mb-1">Your BMI</div>
              <div className="text-4xl font-black text-emerald-500 mb-1">{bmi}</div>
              <div className="text-lg font-bold text-white uppercase italic">{category}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="mt-6 flex items-start gap-2 text-xs text-zinc-500">
        <Info className="w-4 h-4 shrink-0" />
        <p>BMI is a useful measure of overweight and obesity. It is calculated from your height and weight.</p>
      </div>
    </div>
  );
}

export default function App() {
  const phoneNumber = "08422996655";
  const address = "1st Floor, Deep Society, JP Rd, Above DMart, Near Apna Bazar Road, D.N. Nagar, Andheri West, Mumbai, Maharashtra 400053";
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-emerald-500 selection:text-white">
      {/* Navigation / Header */}
      <header className="fixed top-0 w-full z-50 bg-zinc-950/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-500 rounded flex items-center justify-center">
              <Dumbbell className="w-5 h-5 text-zinc-950" />
            </div>
            <span className="font-bold text-xl tracking-tighter uppercase italic">Fitness Art</span>
          </div>
          <a 
            href={`tel:${phoneNumber}`}
            className="hidden sm:flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 px-4 py-2 rounded-full font-semibold transition-colors text-sm"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-4 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full bg-emerald-500/10 blur-[120px] -z-10 rounded-full" />
          
          <div className="max-w-7xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-white/10 text-emerald-400 text-xs font-medium mb-6">
                <Star className="w-3 h-3 fill-current" />
                <span>4.7 Rating | 237+ Happy Members</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase italic leading-[0.9] mb-6">
                Transform Your <span className="text-emerald-500">Body</span>.<br />
                Elevate Your <span className="text-emerald-500">Fitness</span>.
              </h1>
              
              <p className="max-w-2xl mx-auto text-zinc-400 text-lg md:text-xl mb-10">
                Train with the Best in Andheri West. Premium gym experience with expert guidance and top-quality equipment.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                <a 
                  href={`tel:${phoneNumber}`}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 px-8 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105 active:scale-95 shadow-lg shadow-emerald-500/20"
                >
                  <Phone className="w-5 h-5" />
                  Call Now to Join Today
                </a>
                <a 
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-white/10 px-8 py-4 rounded-xl font-bold text-lg transition-all"
                >
                  <Navigation className="w-5 h-5" />
                  Get Directions
                </a>
              </div>
            </motion.div>
          </div>

          {/* Motivational Gallery */}
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 px-4">
            {[
              { src: "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?q=80&w=800&auto=format&fit=crop", label: "Push Your Limits" },
              { src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=800&auto=format&fit=crop", label: "Find Your Strength" },
              { src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop", label: "Never Give Up" },
            ].map((img, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative group rounded-2xl overflow-hidden aspect-[4/3]"
              >
                <img 
                  src={img.src} 
                  alt={img.label} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent flex items-end p-6">
                  <span className="text-xl font-black uppercase italic tracking-tighter">{img.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* BMI Calculator Section */}
        <section className="py-24 px-4 bg-zinc-950 relative overflow-hidden">
          <div className="absolute top-1/2 right-0 w-64 h-64 bg-emerald-500/5 blur-[100px] rounded-full" />
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic mb-6 leading-none">
                Check Your <br /><span className="text-emerald-500">Fitness Level</span>
              </h2>
              <p className="text-zinc-400 text-lg mb-8 max-w-lg">
                Use our professional BMI calculator to understand your body composition. Our trainers use these metrics to design a personalized workout plan just for you.
              </p>
              <ul className="space-y-4">
                {[
                  "Personalized Training Plans",
                  "Nutrition Guidance",
                  "Progress Tracking",
                  "Expert Consultations"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-zinc-300 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <BMICalculator />
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24 bg-zinc-900/50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 uppercase italic">Why Choose <span className="text-emerald-500">Fitness Art</span>?</h2>
              <p className="text-zinc-400 max-w-2xl mx-auto">
                At FITNESS ART, we help you achieve real fitness results with expert guidance and top-quality equipment.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: Dumbbell, title: "Modern Equipment", desc: "Modern Strength & Cardio Equipment for all fitness levels." },
                { icon: Users, title: "Expert Trainers", desc: "Certified & Experienced Trainers to guide your journey." },
                { icon: ShieldCheck, title: "Clean & Hygienic", desc: "Well-maintained environment for a safe workout." },
                { icon: MapPin, title: "Prime Location", desc: "Conveniently located on JP Road, Andheri West." },
                { icon: Smile, title: "Friendly Vibe", desc: "Motivating atmosphere that keeps you coming back." },
                { icon: CheckCircle2, title: "Proven Results", desc: "Join 237+ members who have transformed their lives." },
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -5 }}
                  className="p-8 rounded-2xl bg-zinc-950 border border-white/5 hover:border-emerald-500/30 transition-all"
                >
                  <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-6">
                    <item.icon className="w-6 h-6 text-emerald-500" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 uppercase italic">Trusted by <span className="text-emerald-500">237+ Members</span></h2>
                <p className="text-zinc-400">
                  With a 4.7-star Google rating, FITNESS ART is one of the most recommended gyms in Andheri West.
                </p>
              </div>
              <div className="flex items-center gap-1 text-emerald-500">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-current" />)}
                <span className="ml-2 text-2xl font-bold text-white">4.7</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { quote: "Excellent trainers and well-maintained gym.", author: "Google Reviewer" },
                { quote: "Best gym near D.N. Nagar with great equipment.", author: "Local Member" },
                { quote: "Friendly staff and motivating environment.", author: "Fitness Enthusiast" },
              ].map((item, i) => (
                <div key={i} className="p-8 rounded-2xl bg-zinc-900 border border-white/5 relative">
                  <div className="text-emerald-500 text-4xl font-serif absolute top-4 left-6 opacity-20">"</div>
                  <p className="text-lg italic text-zinc-200 mb-6 relative z-10">
                    {item.quote}
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center">
                      <Users className="w-5 h-5 text-zinc-500" />
                    </div>
                    <span className="font-semibold text-zinc-400">{item.author}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Location & Timings */}
        <section className="py-24 bg-emerald-500">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="text-zinc-950">
                <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic mb-8 leading-none">
                  Prime Location in <br />Andheri West
                </h2>
                
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-zinc-950 rounded-xl flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-emerald-500" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">Find Us At</h3>
                      <p className="text-zinc-900 font-medium text-lg leading-snug">
                        1st Floor, Deep Society, JP Road,<br />
                        Above DMart, Near Apna Bazar Road,<br />
                        D.N. Nagar, Andheri West, Mumbai
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-zinc-950 rounded-xl flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6 text-emerald-500" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">Gym Timings</h3>
                      <div className="flex items-center gap-2 text-zinc-900 font-bold text-lg">
                        <div className="w-2 h-2 rounded-full bg-zinc-950 animate-pulse" />
                        Open Daily · Closes at 11 PM
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="aspect-square rounded-3xl bg-zinc-950 overflow-hidden border-8 border-zinc-950 shadow-2xl">
                  <img 
                    src="https://picsum.photos/seed/mumbai/800/800" 
                    alt="Location Map" 
                    className="w-full h-full object-cover opacity-80"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <a 
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-emerald-500 text-zinc-950 px-6 py-3 rounded-full font-bold flex items-center gap-2 shadow-xl hover:scale-105 transition-transform"
                    >
                      <Navigation className="w-5 h-5" />
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA - Redesigned Phone Section */}
        <section className="py-32 px-4 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.05)_0%,transparent_70%)]" />
          <div className="max-w-4xl mx-auto relative z-10">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic mb-8">
              Stop Waiting. <br /><span className="text-emerald-500">Start Transforming.</span>
            </h2>
            
            <div className="inline-block p-1 rounded-[2.5rem] bg-gradient-to-br from-emerald-500 to-emerald-900 shadow-2xl shadow-emerald-500/20 mb-12">
              <a 
                href={`tel:${phoneNumber}`}
                className="flex flex-col items-center justify-center bg-zinc-950 hover:bg-zinc-900 px-12 py-10 rounded-[2.25rem] transition-all group"
              >
                <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform relative">
                  <div className="absolute inset-0 bg-emerald-500 rounded-2xl animate-ping opacity-20" />
                  <Phone className="w-8 h-8 text-zinc-950 relative z-10" />
                </div>
                <span className="text-zinc-400 text-sm font-bold uppercase tracking-[0.3em] mb-2">Direct Line</span>
                <span className="text-4xl md:text-6xl font-black text-white tracking-tighter group-hover:text-emerald-500 transition-colors">
                  {phoneNumber.slice(0, 5)} {phoneNumber.slice(5)}
                </span>
                <div className="mt-6 flex items-center gap-2 text-emerald-500 font-bold">
                  <span>Call Now to Join Today</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </div>
              </a>
            </div>

            <p className="text-zinc-500 font-medium text-lg">
              📍 Visit Today: 1st Floor, Deep Society, JP Rd, Andheri West
            </p>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-white/5 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-emerald-500 rounded flex items-center justify-center">
              <Dumbbell className="w-4 h-4 text-zinc-950" />
            </div>
            <span className="font-bold text-lg tracking-tighter uppercase italic">Fitness Art</span>
          </div>
          
          <p className="text-zinc-500 text-sm">
            © {new Date().getFullYear()} Fitness Art Gym. All rights reserved.
          </p>

          <div className="flex gap-6 text-zinc-400 text-sm font-medium">
            <a href={`tel:${phoneNumber}`} className="hover:text-emerald-500 transition-colors">Call Us</a>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-500 transition-colors">Directions</a>
          </div>
        </div>
      </footer>

      {/* Mobile Floating CTA */}
      <div className="fixed bottom-6 left-4 right-4 z-50 sm:hidden">
        <a 
          href={`tel:${phoneNumber}`}
          className="flex items-center justify-center gap-3 bg-emerald-500 text-zinc-950 py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-emerald-500/20 active:scale-95 transition-transform"
        >
          <Phone className="w-5 h-5" />
          Join Fitness Art Today
        </a>
      </div>
    </div>
  );
}
