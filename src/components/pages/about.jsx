import React from 'react';
import { Globe, Users, Zap, BookOpen, Award, Share2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SEO from '../SEO';
import { aboutCRAB, whatWeOffer } from '../../content/about';

const About = () => {
  const navigate = useNavigate();
  return (
    <>
      <SEO 
        title="About CRAB Lab"
        description="CRAB Lab - Computational Research Alliance Bangladesh Lab. Our mission, vision, research areas, and commitment to advancing AI research in Bangladesh and South Asia."
        url="https://crablabs.online/about"
      />
      <div className="font-[Manrope] font-medium text-gray-100 bg-gradient-to-b from-[#02081a] to-[#0a1025] min-h-screen">
        
        {/* Hero Section */}
        <section className="py-16 md:py-24 border-b border-gray-800">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-semibold text-white mb-4">
                About {aboutCRAB.fullName}
              </h1>
              <p className="text-xl text-cyan-400 font-semibold mb-6">{aboutCRAB.tagline}</p>
              <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
                {aboutCRAB.overview}
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 md:py-20 border-b border-gray-800">
          <div className="max-w-5xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-gray-800/30 border border-gray-700 rounded-2xl p-8 hover:border-cyan-500/30 transition">
                <Globe className="h-8 w-8 text-cyan-400 mb-4" />
                <h2 className="text-2xl font-semibold text-white mb-3">Our Mission</h2>
                <p className="text-gray-300 leading-relaxed">{aboutCRAB.mission}</p>
              </div>
              <div className="bg-gray-800/30 border border-gray-700 rounded-2xl p-8 hover:border-cyan-500/30 transition">
                <Zap className="h-8 w-8 text-cyan-400 mb-4" />
                <h2 className="text-2xl font-semibold text-white mb-3">Our Vision</h2>
                <p className="text-gray-300 leading-relaxed">{aboutCRAB.vision}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-16 md:py-20 border-b border-gray-800">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-3xl font-semibold text-white mb-12 text-center">Core Values</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {aboutCRAB.coreValues.map((value, idx) => (
                <div key={idx} className="bg-gray-800/20 border border-gray-700 rounded-lg p-6 hover:border-cyan-500/30 transition">
                  <Award className="h-6 w-6 text-cyan-400 mb-3" />
                  <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
                  <p className="text-gray-300 text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Research Areas */}
        <section className="py-16 md:py-20 border-b border-gray-800">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-3xl font-semibold text-white mb-12 text-center">Research Areas</h2>
            <div className="space-y-4">
              {aboutCRAB.researchAreas.map((item, idx) => (
                <div key={idx} className="bg-gray-800/20 border border-gray-700 rounded-lg p-6 hover:border-cyan-500/30 transition">
                  <h3 className="text-lg font-semibold text-cyan-400 mb-2">{item.area}</h3>
                  <p className="text-gray-300">{item.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What We Offer */}
        <section className="py-16 md:py-20 border-b border-gray-800">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-3xl font-semibold text-white mb-12 text-center">What We Offer</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {whatWeOffer.map((offer, idx) => (
                <div key={idx} className="bg-gray-800/20 border border-gray-700 rounded-lg p-6 hover:border-cyan-500/30 transition">
                  <h3 className="text-lg font-semibold text-white mb-3">{offer.title}</h3>
                  <p className="text-gray-300 mb-4 text-sm">{offer.description}</p>
                  <ul className="space-y-2">
                    {offer.features.map((feature, fidx) => (
                      <li key={fidx} className="flex items-start gap-2 text-sm text-gray-400">
                        <span className="text-cyan-400 mt-0.5">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16 md:py-20 border-b border-gray-800">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-3xl font-semibold text-white mb-12 text-center">Our Journey</h2>
            <div className="space-y-6">
              {aboutCRAB.timeline.map((item, idx) => (
                <div key={idx} className="border-l-2 border-cyan-500 pl-6 py-2">
                  <div className="text-2xl font-bold text-cyan-400">{item.year}</div>
                  <h3 className="text-lg font-semibold text-white mt-2">{item.milestone}</h3>
                  <ul className="mt-3 space-y-1">
                    {item.achievements.map((ach, aidx) => (
                      <li key={aidx} className="text-gray-300 flex items-start gap-2">
                        <span className="text-cyan-400 mt-0.5">✓</span>
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 md:py-20 bg-gray-800/50 border-t border-gray-800">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-semibold text-white mb-6">Ready to Collaborate?</h2>
            <p className="text-lg text-gray-300 mb-8">
              Whether you're interested in partnerships, research collaboration, or learning more about our work, we'd love to hear from you.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button onClick={() => navigate('/contact')} className="px-6 py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition">
                Get in Touch
              </button>
              <a href="/projects" className="px-6 py-3 border border-gray-600 rounded-lg hover:bg-gray-800/30 transition text-gray-300">
                Explore Our Work
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
