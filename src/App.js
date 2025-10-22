import React, { useState, useEffect } from 'react';
import { Video, Sparkles, TrendingUp, Clock, Zap, Users, ArrowRight, Play, CheckCircle, Star, MessageSquare, BarChart3, Wand2, Download, Upload } from 'lucide-react';

export default function LandingPage() {
  const [activeStep, setActiveStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { number: '27K+', label: 'Active Creators' },
    { number: '2M+', label: 'Videos Generated' },
    { number: '500M+', label: 'Total Views' },
    { number: '4.9/5', label: 'User Rating' }
  ];

  const steps = [
    {
      number: '01',
      title: 'Enter Your Idea',
      description: 'Type a topic or story idea in seconds',
      icon: MessageSquare,
      color: 'from-cyan-500 to-blue-500'
    },
    {
      number: '02',
      title: 'AI Does The Work',
      description: 'Watch as AI generates script, voiceover & visuals',
      icon: Wand2,
      color: 'from-purple-500 to-pink-500'
    },
    {
      number: '03',
      title: 'Publish & Profit',
      description: 'Auto-publish to TikTok & YouTube in one click',
      icon: TrendingUp,
      color: 'from-emerald-500 to-teal-500'
    }
  ];

  const features = [
    {
      icon: Sparkles,
      title: 'AI Script Generation',
      description: 'Transform any idea into viral-worthy scripts instantly',
      color: 'text-cyan-400'
    },
    {
      icon: Video,
      title: 'Multiple Visual Styles',
      description: 'Choose from realistic, anime, cinematic & more',
      color: 'text-purple-400'
    },
    {
      icon: Users,
      title: 'Natural AI Voices',
      description: 'Premium voiceovers that sound completely human',
      color: 'text-emerald-400'
    },
    {
      icon: Clock,
      title: 'Auto-Publishing',
      description: 'Schedule and post directly to your channels',
      color: 'text-pink-400'
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Create complete videos in under 60 seconds',
      color: 'text-yellow-400'
    },
    {
      icon: BarChart3,
      title: 'Series Creation',
      description: 'Build automated content series for consistency',
      color: 'text-blue-400'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Content Creator',
      image: '👩‍💼',
      content: 'I went from 0 to 100K followers in 3 months using ClipSpark. The AI is insanely good at creating viral content.',
      stats: '2.5M views'
    },
    {
      name: 'Marcus Johnson',
      role: 'Digital Marketer',
      image: '👨‍💻',
      content: 'This tool saves me 20+ hours per week. I can now manage 5 faceless channels simultaneously.',
      stats: '5 channels'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Entrepreneur',
      image: '👩‍🚀',
      content: 'Made my first $10K in passive income within 2 months. ClipSpark is a complete game-changer.',
      stats: '$10K/month'
    }
  ];

  const useCases = [
    { emoji: '🎬', title: 'YouTube Shorts', desc: 'Dominate the Shorts feed' },
    { emoji: '📱', title: 'TikTok Videos', desc: 'Create viral TikToks daily' },
    { emoji: '📸', title: 'Instagram Reels', desc: 'Grow your IG presence' },
    { emoji: '🎯', title: 'Marketing Content', desc: 'Ads that convert' },
    { emoji: '📚', title: 'Educational Videos', desc: 'Teach without filming' },
    { emoji: '💼', title: 'Brand Stories', desc: 'Showcase your brand' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold">ClipSpark</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-300 hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="text-gray-300 hover:text-white transition-colors">How It Works</a>
            <a href="#pricing" className="text-gray-300 hover:text-white transition-colors">Pricing</a>
          </div>
          <button className="px-6 py-2.5 bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-500 hover:to-emerald-500 rounded-lg font-semibold transition-all shadow-lg shadow-cyan-500/25">
            Start Free Trial
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Phone Mockups Showcase */}
          <div className="mb-16 overflow-hidden">
            <div className={`flex justify-center items-end gap-4 md:gap-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              {/* Phone 1 */}
              <div className="transform hover:scale-105 transition-all duration-300 hover:-translate-y-2">
                <div className="w-40 md:w-48 h-80 md:h-96 bg-gradient-to-br from-slate-800 to-slate-900 rounded-[2rem] md:rounded-[2.5rem] p-2 md:p-3 shadow-2xl border-4 border-slate-700 relative">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 md:w-24 h-5 md:h-6 bg-slate-900 rounded-b-2xl"></div>
                  <div className="w-full h-full bg-gradient-to-br from-purple-900/50 via-pink-900/50 to-purple-900/50 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden relative">
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-3 md:p-4 text-center">
                      <div className="text-[10px] md:text-xs text-purple-300 mb-2 font-semibold">Mystery Story</div>
                      <Play className="w-8 md:w-10 h-8 md:h-10 text-white mb-2 opacity-90" />
                      <div className="text-[9px] md:text-[10px] text-gray-300 leading-tight">"The Bermuda Triangle's secrets revealed..."</div>
                      <div className="absolute bottom-2 md:bottom-3 left-2 md:left-3 right-2 md:right-3">
                        <div className="bg-black/60 backdrop-blur-sm rounded-lg px-2 py-1 text-[8px] md:text-[9px] text-white">
                          The mystery continues...
                        </div>
                      </div>
                    </div>
                    <div className="absolute top-2 md:top-3 right-2 md:right-3 flex gap-0.5 flex-col items-end">
                      <div className="text-[10px] md:text-xs text-white font-bold">2.4M</div>
                      <div className="text-[7px] md:text-[8px] text-gray-300">views</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Phone 2 - Center (Larger) */}
              <div className="transform hover:scale-105 transition-all duration-300 hover:-translate-y-2">
                <div className="w-48 md:w-56 h-96 md:h-[28rem] bg-gradient-to-br from-slate-800 to-slate-900 rounded-[2rem] md:rounded-[2.5rem] p-2 md:p-3 shadow-2xl border-4 border-slate-700 relative">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 md:w-28 h-5 md:h-6 bg-slate-900 rounded-b-2xl"></div>
                  <div className="w-full h-full bg-gradient-to-br from-cyan-900/50 via-emerald-900/50 to-cyan-900/50 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden relative">
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-3 md:p-4 text-center">
                      <div className="text-[10px] md:text-xs text-cyan-300 mb-2 md:mb-3 font-semibold">Historical Facts</div>
                      <Play className="w-10 md:w-12 h-10 md:h-12 text-white mb-2 md:mb-3 opacity-90" />
                      <div className="text-[10px] md:text-[11px] text-gray-300 leading-tight mb-2">"Cleopatra's untold story"</div>
                      <div className="absolute bottom-3 md:bottom-4 left-3 md:left-4 right-3 md:right-4">
                        <div className="bg-black/60 backdrop-blur-sm rounded-lg px-2 md:px-3 py-1 md:py-1.5 text-[9px] md:text-[10px] text-white">
                          Egypt's greatest queen...
                        </div>
                      </div>
                    </div>
                    <div className="absolute top-3 md:top-4 right-3 md:right-4 flex gap-0.5 md:gap-1 flex-col items-end">
                      <div className="text-xs md:text-sm text-white font-bold">5.1M</div>
                      <div className="text-[8px] md:text-[9px] text-gray-300">views</div>
                    </div>
                    <div className="absolute bottom-16 md:bottom-20 left-3 md:left-4 flex items-center gap-1.5 md:gap-2">
                      <div className="w-5 md:w-6 h-5 md:h-6 rounded-full bg-gradient-to-br from-cyan-500 to-emerald-500"></div>
                      <div className="text-[8px] md:text-[9px] text-white font-semibold">@historyfacts</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Phone 3 */}
              <div className="transform hover:scale-105 transition-all duration-300 hover:-translate-y-2">
                <div className="w-40 md:w-48 h-80 md:h-96 bg-gradient-to-br from-slate-800 to-slate-900 rounded-[2rem] md:rounded-[2.5rem] p-2 md:p-3 shadow-2xl border-4 border-slate-700 relative">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 md:w-24 h-5 md:h-6 bg-slate-900 rounded-b-2xl"></div>
                  <div className="w-full h-full bg-gradient-to-br from-blue-900/50 via-indigo-900/50 to-blue-900/50 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden relative">
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-3 md:p-4 text-center">
                      <div className="text-[10px] md:text-xs text-blue-300 mb-2 font-semibold">Space Exploration</div>
                      <Play className="w-8 md:w-10 h-8 md:h-10 text-white mb-2 opacity-90" />
                      <div className="text-[9px] md:text-[10px] text-gray-300 leading-tight">"Apollo 11 Moon Landing"</div>
                      <div className="absolute bottom-2 md:bottom-3 left-2 md:left-3 right-2 md:right-3">
                        <div className="bg-black/60 backdrop-blur-sm rounded-lg px-2 py-1 text-[8px] md:text-[9px] text-white">
                          One small step...
                        </div>
                      </div>
                    </div>
                    <div className="absolute top-2 md:top-3 right-2 md:right-3 flex gap-0.5 flex-col items-end">
                      <div className="text-[10px] md:text-xs text-white font-bold">3.8M</div>
                      <div className="text-[7px] md:text-[8px] text-gray-300">views</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={`text-center transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 border border-cyan-500/30 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Trusted by 27,000+ Creators
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Create <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">Viral Videos</span>
              <br />in 60 Seconds
            </h1>
            
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              No camera. No editing. No experience needed. Just AI-powered video creation that gets millions of views.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <button className="group px-8 py-4 bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-500 hover:to-emerald-500 rounded-xl font-bold text-lg transition-all shadow-2xl shadow-cyan-500/50 flex items-center gap-2">
                Start Creating Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-semibold text-lg transition-all flex items-center gap-2">
                <Play className="w-5 h-5" />
                Watch Demo
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {stats.map((stat, idx) => (
                <div key={idx} className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
                  <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Visual */}
          <div className="mt-20 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 blur-3xl"></div>
            <div className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-3xl border border-white/10 p-8 shadow-2xl">
              <div className="grid md:grid-cols-3 gap-6">
                {/* Input Mock */}
                <div className="bg-slate-900/50 rounded-xl p-6 border border-cyan-500/30">
                  <div className="flex items-center gap-2 text-sm text-cyan-400 mb-4">
                    <MessageSquare className="w-4 h-4" />
                    Step 1: Enter Topic
                  </div>
                  <div className="bg-slate-800 rounded-lg p-4 mb-4">
                    <p className="text-gray-300 text-sm">The mystery of the Bermuda Triangle...</p>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full w-full bg-gradient-to-r from-cyan-500 to-emerald-500 animate-pulse"></div>
                  </div>
                </div>

                {/* Processing Mock */}
                <div className="bg-slate-900/50 rounded-xl p-6 border border-purple-500/30">
                  <div className="flex items-center gap-2 text-sm text-purple-400 mb-4">
                    <Wand2 className="w-4 h-4" />
                    Step 2: AI Magic
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      <span className="text-sm text-gray-300">Script generated</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      <span className="text-sm text-gray-300">Voiceover created</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-purple-400 border-t-transparent rounded-full animate-spin"></div>
                      <span className="text-sm text-gray-300">Rendering video...</span>
                    </div>
                  </div>
                </div>

                {/* Output Mock */}
                <div className="bg-slate-900/50 rounded-xl p-6 border border-emerald-500/30">
                  <div className="flex items-center gap-2 text-sm text-emerald-400 mb-4">
                    <Video className="w-4 h-4" />
                    Step 3: Ready to Post
                  </div>
                  <div className="aspect-[9/16] bg-gradient-to-br from-cyan-900/30 to-emerald-900/30 rounded-lg flex items-center justify-center mb-4 border border-emerald-500/30">
                    <Play className="w-12 h-12 text-emerald-400" />
                  </div>
                  <button className="w-full py-2 bg-gradient-to-r from-emerald-600 to-cyan-600 rounded-lg text-sm font-semibold">
                    <Download className="w-4 h-4 inline mr-2" />
                    Download
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-6 bg-gradient-to-b from-transparent to-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              So Simple, <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">Anyone Can Do It</span>
            </h2>
            <p className="text-xl text-gray-400">Three steps. 60 seconds. Viral content.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={idx}
                  className={`relative p-8 bg-white/5 backdrop-blur-sm rounded-2xl border transition-all duration-500 ${
                    activeStep === idx 
                      ? 'border-cyan-500 shadow-2xl shadow-cyan-500/20 scale-105' 
                      : 'border-white/10'
                  }`}
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <div className="text-6xl font-bold text-white/10 absolute top-4 right-4">{step.number}</div>
                  <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-400">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Perfect For <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">Every Platform</span>
            </h2>
            <p className="text-xl text-gray-400">One tool. Unlimited possibilities.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {useCases.map((useCase, idx) => (
              <div key={idx} className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-cyan-500/50 transition-all hover:scale-105 text-center">
                <div className="text-4xl mb-3">{useCase.emoji}</div>
                <div className="font-semibold mb-1">{useCase.title}</div>
                <div className="text-xs text-gray-400">{useCase.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-6 bg-gradient-to-b from-slate-900/50 to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Everything You Need to <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">Go Viral</span>
            </h2>
            <p className="text-xl text-gray-400">Powerful features that make video creation effortless</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div key={idx} className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-cyan-500/30 transition-all group">
                  <Icon className={`w-12 h-12 ${feature.color} mb-4 group-hover:scale-110 transition-transform`} />
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Loved by <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">27,000+ Creators</span>
            </h2>
            <p className="text-xl text-gray-400">See what creators are saying about ClipSpark</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-cyan-500/30 transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-4xl">{testimonial.image}</div>
                  <div>
                    <div className="font-bold">{testimonial.name}</div>
                    <div className="text-sm text-gray-400">{testimonial.role}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4">"{testimonial.content}"</p>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/20 rounded-full text-sm text-emerald-400 font-semibold">
                  <TrendingUp className="w-4 h-4" />
                  {testimonial.stats}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative p-12 bg-gradient-to-br from-cyan-600/20 to-emerald-600/20 backdrop-blur-sm rounded-3xl border border-cyan-500/30 text-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 blur-3xl"></div>
            <div className="relative">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Create <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">Viral Content?</span>
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Join 27,000+ creators making millions of views with AI
              </p>
              <button className="group px-10 py-5 bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-500 hover:to-emerald-500 rounded-xl font-bold text-xl transition-all shadow-2xl shadow-cyan-500/50 flex items-center gap-2 mx-auto">
                Start Your Free Trial
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-sm text-gray-400 mt-4">No credit card required • 7-day free trial</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold text-white">ClipSpark</span>
          </div>
          <p className="mb-4">© 2025 ClipSpark. All rights reserved.</p>
          <div className="flex items-center justify-center gap-6 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}