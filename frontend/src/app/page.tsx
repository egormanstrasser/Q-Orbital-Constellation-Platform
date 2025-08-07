'use client'

import React from 'react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-sm border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">🌌</span>
              </div>
              <h1 className="text-xl font-bold text-white">Constellation</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#features" className="text-white/80 hover:text-white transition-colors">
                Features
              </a>
              <a href="#domains" className="text-white/80 hover:text-white transition-colors">
                Research Domains
              </a>
              <a href="#about" className="text-white/80 hover:text-white transition-colors">
                About
              </a>
            </nav>
            <div className="flex space-x-4">
              <button className="bg-white/20 text-white px-4 py-2 rounded-md hover:bg-white/30 transition-colors">
                Sign In
              </button>
              <button className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="opacity-100">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Research Intelligence
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                for STEM Collaboration
              </span>
            </h1>
            <p className="text-xl text-white/80 mb-8 max-w-3xl mx-auto">
              Starting with space research, expanding across all STEM fields. 
              Streamline grant discovery, collaborative writing, project management, 
              and multi-institutional research collaboration.
            </p>
            <div className="flex justify-center space-x-4">
              <button className="bg-blue-500 hover:bg-blue-600 text-white text-lg px-8 py-3 rounded-lg transition-colors">
                Start Your Research Journey
              </button>
              <button className="bg-white/20 hover:bg-white/30 text-white text-lg px-8 py-3 rounded-lg transition-colors">
                View Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Complete Research Lifecycle Management
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              From grant discovery to project completion, Constellation provides the tools 
              researchers need to collaborate effectively across institutions and domains.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '🚀',
                title: 'Grant Discovery',
                description: 'AI-powered matching with government databases across all STEM fields',
                color: 'text-blue-400'
              },
              {
                icon: '📝',
                title: 'Collaborative Writing',
                description: 'Real-time document collaboration with domain-specific templates',
                color: 'text-green-400'
              },
              {
                icon: '📊',
                title: 'Project Management',
                description: 'Timeline tracking, milestone management, and deliverable oversight',
                color: 'text-purple-400'
              },
              {
                icon: '✅',
                title: 'Compliance Tracking',
                description: 'Automated monitoring of regulatory requirements by research domain',
                color: 'text-yellow-400'
              },
              {
                icon: '👥',
                title: 'Multi-Institution Collaboration',
                description: 'Seamless project sharing with role-based permissions',
                color: 'text-orange-400'
              },
              {
                icon: '🤖',
                title: 'AI Enhancement',
                description: 'Intelligent document analysis and research recommendations',
                color: 'text-cyan-400'
              }
            ].map((feature, index) => (
              <div
                key={feature.title}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-all hover:scale-105"
              >
                <div className={`text-4xl mb-4 ${feature.color}`}>{feature.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-white/70">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Domains Section */}
      <section id="domains" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Multi-Domain Research Platform
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Starting with space research excellence, designed to expand across all STEM fields. 
              Domain-specific templates, compliance tracking, and expert knowledge built in.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Space Research', icon: '🚀', description: 'Satellite missions, orbital mechanics, space exploration' },
              { name: 'Aerospace', icon: '✈️', description: 'Aircraft design, propulsion systems, aerodynamics' },
              { name: 'Materials Science', icon: '🧪', description: 'Advanced materials, nanotechnology, composites' },
              { name: 'Pharmaceuticals', icon: '💊', description: 'Drug discovery, clinical trials, biomedical research' },
              { name: 'Engineering', icon: '⚙️', description: 'Mechanical, electrical, civil engineering projects' },
              { name: 'Physics', icon: '🔬', description: 'Quantum mechanics, particle physics, astrophysics' }
            ].map((domain, index) => (
              <div
                key={domain.name}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center hover:bg-white/20 transition-all hover:scale-105"
              >
                <div className="text-4xl mb-4">{domain.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {domain.name}
                </h3>
                <p className="text-white/70 text-sm">
                  {domain.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="opacity-100">
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Transform Your Research Collaboration?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join leading researchers who are already using Constellation to streamline 
              their grant processes and enhance multi-institutional collaboration.
            </p>
            <div className="flex justify-center space-x-4">
              <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-lg text-lg font-medium transition-colors">
                Get Started Free
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-lg text-lg font-medium transition-colors">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/20 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">🌌</span>
              </div>
              <span className="text-lg font-bold text-white">Constellation</span>
            </div>
            <p className="text-white/60">
              © 2024 Q-Orbital. Empowering research collaboration across the universe.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
