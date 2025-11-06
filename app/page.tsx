"use client";

import React, { useState, useEffect } from 'react';
import { Lightbulb, Zap, BarChart3, Users, ArrowRight, Menu, X, CheckCircle, Sparkles, Brain, TrendingUp } from 'lucide-react';

export default function QonyLanding() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Automated Insight Engine",
      description: "AI-driven analysis to uncover trends, anomalies, and key metrics instantly"
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Smart Visualizer",
      description: "Auto-generated Mindmaps & Graphs from your raw data in seconds"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Structured Thinking",
      description: "Guide your thought process with comprehensive analytical frameworks"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Data-Driven Decisions",
      description: "Transform complex problems into actionable insights effortlessly"
    }
  ];

  const benefits = [
    "Save up to 500 hours/year on manual data preparation",
    "Eliminate prep bottlenecks with AI automation",
    "Turn unstructured data into clear visual insights",
    "Make faster, smarter decisions with guided analysis"
  ];

  const stats = [
    { value: "264T", label: "Economic Impact (IDR/yr)", sublabel: "Lost to inefficiency in Indonesia" },
    { value: "78%", label: "Still Use Spreadsheets", sublabel: "Only 20% adopt self-service BI" },
    { value: "65%", label: "Critical-Thinking Gap", sublabel: "Managers see skill shortage" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-teal-900 to-emerald-950">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-emerald-950/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-teal-400 rounded-lg flex items-center justify-center">
                <span className="text-emerald-950 font-bold text-lg">Q</span>
              </div>
              <span className="text-2xl font-bold text-white">Qony AI</span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-300 hover:text-emerald-400 transition">Features</a>
              <a href="#problem" className="text-gray-300 hover:text-emerald-400 transition">Problem</a>
              <a href="#solution" className="text-gray-300 hover:text-emerald-400 transition">Solution</a>
              <a href="#market" className="text-gray-300 hover:text-emerald-400 transition">Market</a>
            </div>
            
            <div className="hidden md:block">
              <button className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-6 py-2 rounded-full transition transform hover:scale-105 font-semibold">
                Get Started
              </button>
            </div>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-emerald-950/95 backdrop-blur-lg">
            <div className="px-4 pt-2 pb-4 space-y-2">
              <a href="#features" className="block text-gray-300 hover:text-emerald-400 py-2">Features</a>
              <a href="#problem" className="block text-gray-300 hover:text-emerald-400 py-2">Problem</a>
              <a href="#solution" className="block text-gray-300 hover:text-emerald-400 py-2">Solution</a>
              <a href="#market" className="block text-gray-300 hover:text-emerald-400 py-2">Market</a>
              <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-2 rounded-full mt-4 font-semibold">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block mb-4 px-4 py-2 bg-emerald-500/20 rounded-full border border-emerald-500/30">
            <span className="text-emerald-300 text-sm font-semibold">🚀 AI-Powered Analysis Platform</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Analyze Like the Way
            <br />
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">You Never Before!</span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto">
            Transform complex data and case problems into visual insights instantly. AI-driven analysis that uncovers patterns, relationships, and solutions automatically.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition transform hover:scale-105 flex items-center gap-2 shadow-lg shadow-emerald-500/30">
              Start Analyzing Now
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-full text-lg font-semibold backdrop-blur-sm transition border border-emerald-500/30">
              Watch Demo
            </button>
          </div>

          {/* Hero Visual */}
          <div className="mt-16 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-2xl blur-3xl"></div>
            <div className="relative bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-2xl p-8 backdrop-blur-sm border border-emerald-500/30">
              <div className="bg-emerald-950/50 rounded-xl p-8 min-h-96 flex items-center justify-center">
                <div className="text-center">
                  <Brain className="w-20 h-20 text-emerald-400 mx-auto mb-4 animate-pulse" />
                  <p className="text-gray-300 text-lg font-semibold">Smart Visualizer + Automated Insights</p>
                  <p className="text-gray-500 mt-2">Auto-generated Mindmaps & Graphs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              The Problem
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Manual data prep and unstructured thinking are costing billions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-2xl p-8 border border-emerald-500/30 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center">
                  <Zap className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">Overwhelmed Analysts</h3>
              </div>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 mt-1">•</span>
                  <span>Spend up to <span className="text-emerald-400 font-semibold">500 hours/year</span> on manual data prep & re-work</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 mt-1">•</span>
                  <span><span className="text-emerald-400 font-semibold">78%</span> still rely on spreadsheets, only 20% adopt self-service BI</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-teal-500/10 to-emerald-500/10 rounded-2xl p-8 border border-teal-500/30 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-teal-500/20 rounded-full flex items-center justify-center">
                  <Brain className="w-6 h-6 text-teal-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">Unstructured Thinkers</h3>
              </div>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-teal-400 mt-1">•</span>
                  <span><span className="text-teal-400 font-semibold">29%</span> of adults globally lack adaptive problem-solving skills</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-400 mt-1">•</span>
                  <span><span className="text-teal-400 font-semibold">65%</span> managers see critical-thinking gap</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-2xl p-8 border border-red-500/30 backdrop-blur-sm text-center">
            <h3 className="text-3xl font-bold text-white mb-2">Economic Impact</h3>
            <p className="text-5xl font-bold text-transparent bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text mb-2">Rp264T</p>
            <p className="text-xl text-gray-300">Lost per year in Indonesia due to repeated inefficiency cycles</p>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solution" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              What We Offer
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Qony AI solves this by automating prep and enabling structured thinking on a single AI-powered platform
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-emerald-500/20 hover:border-emerald-500/50 transition transform hover:-translate-y-2">
                <div className="bg-gradient-to-br from-emerald-500/20 to-teal-500/20 w-16 h-16 rounded-xl flex items-center justify-center mb-4 text-emerald-400">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Unlock Massive Latent Value
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Existing tools address fragments, but fail to eliminate prep bottlenecks or guide structured reasoning. We&apos;re different.
              </p>
              
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" />
                    <span className="text-gray-300 text-lg">{benefit}</span>
                  </div>
                ))}
              </div>

              <button className="mt-8 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition transform hover:scale-105 shadow-lg shadow-emerald-500/30">
                See Qony in Action
              </button>
            </div>

            <div className="bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-2xl p-8 backdrop-blur-sm border border-emerald-500/30">
              <div className="bg-emerald-950/50 rounded-xl p-8 min-h-96 flex flex-col items-center justify-center">
                <div className="text-center mb-6">
                  <Sparkles className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">The Others</h3>
                  <p className="text-gray-400">LLM + Data Visualization Tools</p>
                </div>
                <div className="w-full h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent my-4"></div>
                <div className="text-center">
                  <Brain className="w-20 h-20 text-teal-400 mx-auto mb-4" />
                  <h3 className="text-3xl font-bold text-transparent bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text mb-2">Qony AI</h3>
                  <p className="text-gray-300">All-in-One Intelligence Platform</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Market Section */}
      <section id="market" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Market Opportunity
            </h2>
            <p className="text-xl text-gray-300">
              Massive potential in Indonesia&apos;s growing digital economy
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-2xl p-8 border border-emerald-500/30 backdrop-blur-sm text-center">
              <p className="text-5xl font-bold text-transparent bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text mb-2">221 Juta</p>
              <p className="text-xl font-semibold text-white mb-2">TAM</p>
              <p className="text-gray-400">Total Addressable Market</p>
            </div>

            <div className="bg-gradient-to-br from-teal-500/10 to-emerald-500/10 rounded-2xl p-8 border border-teal-500/30 backdrop-blur-sm text-center">
              <p className="text-5xl font-bold text-transparent bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text mb-2">214 Juta</p>
              <p className="text-xl font-semibold text-white mb-2">SAM</p>
              <p className="text-gray-400">With Internet Access</p>
            </div>

            <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-2xl p-8 border border-emerald-500/30 backdrop-blur-sm text-center">
              <p className="text-5xl font-bold text-transparent bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text mb-2">642K</p>
              <p className="text-xl font-semibold text-white mb-2">SOM</p>
              <p className="text-gray-400">Target by Year 5</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-2xl p-12 border border-emerald-500/30 backdrop-blur-sm text-center">
            <h3 className="text-3xl font-bold text-white mb-4">5 Year Valuation</h3>
            <p className="text-6xl font-bold text-transparent bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text mb-4">IDR 84 Bio</p>
            <p className="text-xl text-gray-300">Mean Growth Factor: 2.04/year</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAtNGgydjJoLTJ2LTJ6bTAgNGgydjJoLTJ2LTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"></div>
            <div className="relative">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Ready to Analyze Smarter?
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Join early adopters transforming complex problems into visual solutions
              </p>
              <button className="bg-white hover:bg-gray-100 text-emerald-600 px-8 py-4 rounded-full text-lg font-semibold transition transform hover:scale-105 shadow-xl">
                Get Early Access
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Team Quote */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-4xl mx-auto text-center">
          <blockquote className="text-3xl md:text-4xl font-light text-white mb-6 italic">
            &quot;The people who are crazy enough to think they can change the world are the ones who do&quot;
          </blockquote>
          <p className="text-xl text-emerald-400 font-semibold">— Steve Jobs</p>
          <p className="text-gray-400 mb-8">Co-Founder Apple Inc.</p>
          
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-white mb-6">Let&apos;s Change The World With</h3>
            <div className="flex flex-wrap justify-center gap-6">
              <div className="bg-white/5 backdrop-blur-sm rounded-xl px-6 py-3 border border-emerald-500/20">
                <span className="text-emerald-400 font-semibold">@hamizghaniiii</span>
                <p className="text-gray-400 text-sm">Muhammad Hamiz Ghani Ayusha</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl px-6 py-3 border border-emerald-500/20">
                <span className="text-emerald-400 font-semibold">@fidelakilah</span>
                <p className="text-gray-400 text-sm">Fidel Akilah</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl px-6 py-3 border border-emerald-500/20">
                <span className="text-emerald-400 font-semibold">@ammarrmuh</span>
                <p className="text-gray-400 text-sm">Ammar Muhammad Rafif</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-teal-400 rounded-lg flex items-center justify-center">
              <span className="text-emerald-950 font-bold text-lg">Q</span>
            </div>
            <span className="text-xl font-bold text-white">Qony AI</span>
          </div>
          <p className="text-gray-400 mb-4">
            Analyze Like the Way You Never Before
          </p>
          <p className="text-gray-500 text-sm">
            © 2025 Qony AI. Developed by Universitas Indonesia students for UI Incubate 2025.
          </p>
        </div>
      </footer>
    </div>
  );
}