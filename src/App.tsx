import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Phone, MapPin, Clock, Calendar, Scissors, Instagram,
  Star, Check, ChevronDown, Sparkles, ExternalLink, Users, Award
} from 'lucide-react';
import { siteConfig } from './config/siteConfig';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-zinc-950/95 backdrop-blur-md shadow-2xl border-b border-orange-600/30' 
          : 'bg-gradient-to-b from-zinc-950 to-zinc-950/50'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-gradient-to-br from-orange-600 via-orange-500 to-amber-600 rounded flex items-center justify-center shadow-xl border-2 border-orange-400 transform hover:rotate-6 transition-transform">
                <Scissors className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-tight text-white">
                  L'Atelier de l'Homme
                </h1>
                <p className="text-xs font-bold text-orange-500 tracking-wide uppercase">
                  Concept Store Masculin
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('accueil')} className="text-zinc-300 hover:text-orange-500 transition-colors font-bold text-sm uppercase tracking-wider">
                Accueil
              </button>
              <button onClick={() => scrollToSection('concept')} className="text-zinc-300 hover:text-orange-500 transition-colors font-bold text-sm uppercase tracking-wider">
                Le Concept
              </button>
              <button onClick={() => scrollToSection('services')} className="text-zinc-300 hover:text-orange-500 transition-colors font-bold text-sm uppercase tracking-wider">
                Services
              </button>
              <a 
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                className="bg-gradient-to-r from-orange-600 to-orange-700 text-white px-7 py-3 rounded font-black uppercase text-sm tracking-wide hover:from-orange-700 hover:to-orange-800 transition-all shadow-lg hover:shadow-2xl hover:scale-105 flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Réserver
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white">
              {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-zinc-800">
              <div className="flex flex-col space-y-3">
                {['accueil', 'concept', 'services'].map(section => (
                  <button 
                    key={section} 
                    onClick={() => scrollToSection(section)} 
                    className="text-left py-3 text-zinc-300 hover:text-orange-500 capitalize font-bold uppercase tracking-wide text-sm"
                  >
                    {section}
                  </button>
                ))}
                <a 
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                  className="text-left py-3 bg-orange-600 text-white px-4 rounded font-black uppercase tracking-wide text-sm"
                >
                  Réserver
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="accueil" className="pt-32 pb-24 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 relative overflow-hidden">
        {/* Effet de fond diagonal orange */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-orange-600 via-orange-700 to-transparent"></div>
        </div>

        {/* Grille de points décorative */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `radial-gradient(circle, rgba(251, 146, 60, 0.4) 1px, transparent 1px)`,
          backgroundSize: '30px 30px'
        }}></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            {/* Badge 5/5 */}
            <div className="inline-flex items-center bg-orange-600/20 text-orange-400 px-8 py-4 rounded border-2 border-orange-600 mb-10 backdrop-blur-sm">
              <Star className="w-6 h-6 mr-2 fill-current" />
              <span className="font-black text-lg tracking-wide">5/5 sur 95 avis</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-none tracking-tight">
              <span className="bg-gradient-to-r from-white via-orange-200 to-orange-400 bg-clip-text text-transparent">
                L'Atelier
              </span>
              <br />
              <span className="text-orange-600">
                de l'Homme
              </span>
            </h1>
            
            <p className="text-3xl md:text-4xl font-black text-zinc-400 mb-8 tracking-tight">
              {siteConfig.hero.subtitle}
            </p>

            <p className="text-xl text-zinc-300 mb-12 max-w-4xl mx-auto leading-relaxed font-medium">
              {siteConfig.hero.description}
            </p>

            {/* Badges */}
            <div className="flex flex-wrap justify-center gap-4 mb-14">
              {siteConfig.hero.badges.map((badge, index) => (
                <div key={index} className="bg-zinc-900/80 backdrop-blur-sm px-8 py-4 rounded border-2 border-zinc-700 hover:border-orange-600 transition-all transform hover:scale-105">
                  <span className="font-black text-white uppercase tracking-wider text-sm">{badge}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
              <a 
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                className="bg-gradient-to-r from-orange-600 via-orange-500 to-orange-700 text-white px-12 py-6 rounded hover:from-orange-700 hover:to-orange-800 transition-all font-black text-xl uppercase tracking-wide shadow-2xl hover:shadow-orange-600/50 hover:scale-105 flex items-center gap-3"
              >
                <Phone className="w-7 h-7" />
                {siteConfig.contact.phone}
              </a>
              <a 
                href={siteConfig.contact.planity}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-zinc-900 text-white px-12 py-6 rounded hover:bg-zinc-800 transition-all font-black text-xl uppercase tracking-wide shadow-xl border-2 border-zinc-700 hover:border-orange-600 flex items-center gap-3"
              >
                <Calendar className="w-7 h-7" />
                Planity
                <ExternalLink className="w-6 h-6" />
              </a>
            </div>

            {/* Localisation */}
            <div className="mt-12 flex items-center justify-center gap-3 text-zinc-400">
              <MapPin className="w-5 h-5 text-orange-500" />
              <span className="font-bold">{siteConfig.address.parking}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Le Concept */}
      <section id="concept" className="py-24 bg-zinc-900 relative overflow-hidden">
        {/* Effet diagonal */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-600 to-transparent"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center bg-orange-600/20 px-6 py-2 rounded-full border border-orange-600 mb-6">
              <Sparkles className="w-5 h-5 mr-2 text-orange-500" />
              <span className="font-black text-orange-500 uppercase tracking-wider text-sm">Unique à Pontivy</span>
            </div>
            <h2 className="text-6xl font-black text-white mb-6 tracking-tight">
              {siteConfig.concept.title}
            </h2>
            <p className="text-2xl font-bold text-orange-500 mb-8">
              {siteConfig.concept.subtitle}
            </p>
            <p className="text-xl text-zinc-400 max-w-4xl mx-auto leading-relaxed font-medium">
              {siteConfig.concept.description}
            </p>
          </div>

          {/* Les 4 espaces */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {siteConfig.concept.spaces.map((space, index) => (
              <div key={index} className={`bg-gradient-to-br ${space.color} rounded-lg p-8 text-white shadow-2xl hover:shadow-3xl transition-all transform hover:scale-105 hover:-rotate-1 border-2 border-white/10`}>
                <div className="text-6xl mb-6 text-center">{space.icon}</div>
                <h3 className="text-2xl font-black mb-3 text-center tracking-tight">{space.title}</h3>
                <p className="text-center font-semibold text-white/90">{space.description}</p>
              </div>
            ))}
          </div>

          {/* Citation Anaïs */}
          <div className="bg-gradient-to-r from-zinc-950 to-zinc-900 rounded-lg p-10 border-l-4 border-orange-600 shadow-2xl">
            <p className="text-2xl italic text-zinc-300 mb-6 leading-relaxed font-medium">
              "{siteConfig.concept.mission}"
            </p>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-orange-600 rounded-full flex items-center justify-center">
                <span className="text-2xl font-black text-white">AC</span>
              </div>
              <div>
                <p className="font-black text-orange-500 text-lg">{siteConfig.founder.name}</p>
                <p className="text-zinc-500 font-bold text-sm uppercase tracking-wide">{siteConfig.founder.role}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-6xl font-black text-white mb-16 text-center tracking-tight">
            Nos Services
          </h2>

          {/* Barber Shop */}
          <div className="mb-20">
            <div className="bg-gradient-to-br from-slate-900 to-gray-900 rounded-lg p-10 border-2 border-slate-700 shadow-2xl">
              <div className="flex items-center gap-4 mb-8">
                <div className="text-5xl">✂️</div>
                <div>
                  <h3 className="text-4xl font-black text-white tracking-tight">{siteConfig.services.barber.title}</h3>
                  <p className="text-xl text-slate-400 font-bold">{siteConfig.services.barber.subtitle}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                {siteConfig.services.barber.prestations.map((presta, index) => (
                  <div key={index} className="bg-zinc-900/50 rounded p-5 border border-slate-700 hover:border-orange-600 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-black text-white text-lg">{presta.name}</h4>
                      <span className="text-orange-500 font-black text-xl">{presta.price}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-400 font-semibold">
                      <Clock className="w-4 h-4" />
                      <span>{presta.duration}</span>
                    </div>
                    {presta.note && (
                      <p className="text-sm text-emerald-500 mt-2 font-semibold">{presta.note}</p>
                    )}
                  </div>
                ))}
              </div>

              {/* Programme fidélité */}
              <div className="bg-orange-600/20 rounded-lg p-6 border-2 border-orange-600">
                <h4 className="text-2xl font-black text-orange-500 mb-3 flex items-center gap-2">
                  <Award className="w-6 h-6" />
                  {siteConfig.services.barber.fidelity.title}
                </h4>
                <p className="text-white font-semibold mb-3">{siteConfig.services.barber.fidelity.description}</p>
                <div className="flex flex-wrap gap-3">
                  {siteConfig.services.barber.fidelity.offers.map((offer, index) => (
                    <div key={index} className="bg-zinc-900 px-4 py-2 rounded border border-orange-600 font-bold text-white text-sm">
                      {offer}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Tatouage */}
          <div className="mb-20">
            <div className="bg-gradient-to-br from-orange-900/30 to-red-900/30 rounded-lg p-10 border-2 border-orange-600 shadow-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="text-5xl">🎨</div>
                <div>
                  <h3 className="text-4xl font-black text-white tracking-tight">{siteConfig.services.tattoo.title}</h3>
                  <p className="text-xl text-orange-400 font-bold">{siteConfig.services.tattoo.subtitle}</p>
                </div>
              </div>
              <p className="text-lg text-zinc-300 mb-4 font-medium">{siteConfig.services.tattoo.description}</p>
              <div className="bg-zinc-950/50 rounded p-5 border border-orange-600">
                <p className="font-black text-white mb-2">Artiste : <span className="text-orange-500">{siteConfig.services.tattoo.artist}</span></p>
                <p className="text-zinc-300 font-semibold flex items-center gap-2">
                  <Phone className="w-5 h-5 text-orange-500" />
                  {siteConfig.services.tattoo.booking}
                </p>
              </div>
            </div>
          </div>

          {/* Soins */}
          <div className="mb-20">
            <div className="bg-gradient-to-br from-emerald-900/30 to-teal-900/30 rounded-lg p-10 border-2 border-emerald-600 shadow-2xl">
              <div className="flex items-center gap-4 mb-8">
                <div className="text-5xl">✨</div>
                <div>
                  <h3 className="text-4xl font-black text-white tracking-tight">{siteConfig.services.soins.title}</h3>
                  <p className="text-xl text-emerald-400 font-bold">{siteConfig.services.soins.subtitle}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-5">
                {siteConfig.services.soins.prestations.map((presta, index) => (
                  <div key={index} className="bg-zinc-950/50 rounded p-6 border border-emerald-600">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-black text-white text-lg">{presta.name}</h4>
                      <span className="text-emerald-500 font-black text-xl">{presta.price}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-zinc-400 font-semibold mb-3">
                      <Clock className="w-4 h-4" />
                      <span>{presta.duration}</span>
                    </div>
                    <p className="text-sm text-emerald-400 font-semibold">{presta.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Boutique */}
          <div>
            <div className="bg-gradient-to-br from-amber-900/30 to-orange-900/30 rounded-lg p-10 border-2 border-amber-600 shadow-2xl">
              <div className="flex items-center gap-4 mb-8">
                <div className="text-5xl">👔</div>
                <div>
                  <h3 className="text-4xl font-black text-white tracking-tight">{siteConfig.services.boutique.title}</h3>
                  <p className="text-xl text-amber-400 font-bold">{siteConfig.services.boutique.subtitle}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {siteConfig.services.boutique.products.map((product, index) => (
                  <div key={index} className="bg-zinc-950/50 rounded p-6 border border-amber-600">
                    <h4 className="text-xl font-black text-amber-500 mb-4">{product.category}</h4>
                    <ul className="space-y-2">
                      {product.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-zinc-300 font-semibold">
                          <Check className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="bg-amber-600/20 rounded-lg p-6 border-2 border-amber-600">
                <h4 className="text-2xl font-black text-amber-500 mb-2">{siteConfig.services.boutique.brand.name}</h4>
                <p className="text-white font-semibold">{siteConfig.services.boutique.brand.description}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* L'Ambiance */}
      <section className="py-24 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-black text-white mb-6 tracking-tight">
              {siteConfig.atmosphere.title}
            </h2>
            <p className="text-2xl font-bold text-orange-500 mb-6">
              {siteConfig.atmosphere.subtitle}
            </p>
            <p className="text-xl text-zinc-400 max-w-4xl mx-auto leading-relaxed font-medium">
              {siteConfig.atmosphere.description}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {siteConfig.atmosphere.features.map((feature, index) => (
              <div key={index} className="bg-zinc-950 rounded-lg p-8 border-2 border-zinc-800 hover:border-orange-600 transition-colors shadow-xl text-center">
                <div className="text-5xl mb-5">{feature.icon}</div>
                <h3 className="text-2xl font-black text-white mb-3 tracking-tight">{feature.title}</h3>
                <p className="text-zinc-400 font-semibold">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* L'équipe */}
          <div className="bg-gradient-to-r from-orange-900/30 to-amber-900/30 rounded-lg p-10 border-2 border-orange-600 text-center">
            <h3 className="text-3xl font-black text-white mb-6">{siteConfig.atmosphere.team.title}</h3>
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              {siteConfig.atmosphere.team.members.map((member, index) => (
                <div key={index} className="bg-zinc-950 px-6 py-3 rounded-full border-2 border-orange-600">
                  <span className="font-black text-orange-500 text-lg">{member}</span>
                </div>
              ))}
            </div>
            <p className="text-xl text-zinc-300 font-semibold">{siteConfig.atmosphere.team.description}</p>
          </div>
        </div>
      </section>

      {/* Horaires */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-6xl font-black text-white mb-16 text-center tracking-tight">
            Horaires
          </h2>

          <div className="bg-zinc-900 rounded-lg p-10 border-2 border-zinc-800 shadow-2xl mb-8">
            <div className="grid gap-4">
              {siteConfig.hours.schedule.map((item, index) => (
                <div key={index} className={`flex justify-between items-center p-5 rounded ${item.closed ? 'bg-zinc-950 border border-zinc-800' : 'bg-orange-600/20 border-2 border-orange-600'}`}>
                  <span className="font-black text-white text-lg">{item.day}</span>
                  <span className={`font-black text-xl ${item.closed ? 'text-zinc-600' : 'text-orange-500'}`}>{item.hours}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-600 to-orange-700 text-white rounded-lg p-8 text-center shadow-2xl">
            <Calendar className="w-16 h-16 mx-auto mb-4" />
            <p className="text-3xl font-black mb-3">{siteConfig.hours.note}</p>
            <p className="text-xl font-semibold text-orange-100">Réservation recommandée</p>
          </div>
        </div>
      </section>

      {/* Pourquoi nous */}
      <section className="py-24 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-6xl font-black text-white mb-16 text-center tracking-tight">
            {siteConfig.whyUs.title}
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.whyUs.reasons.map((reason, index) => (
              <div key={index} className="bg-zinc-950 rounded-lg p-8 border-2 border-zinc-800 hover:border-orange-600 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105">
                <div className="text-5xl mb-5">{reason.icon}</div>
                <h3 className="text-2xl font-black text-white mb-3 tracking-tight">{reason.title}</h3>
                <p className="text-zinc-400 font-semibold">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-6xl font-black text-white mb-16 text-center tracking-tight">
            {siteConfig.faq.title}
          </h2>

          <div className="space-y-4">
            {siteConfig.faq.questions.map((item, index) => (
              <div key={index} className="bg-zinc-900 rounded-lg overflow-hidden border-2 border-zinc-800 shadow-xl">
                <button
                  onClick={() => setActiveAccordion(activeAccordion === index ? null : index)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-zinc-850 transition-colors"
                >
                  <span className="font-black text-white text-xl pr-4 tracking-tight">{item.question}</span>
                  <ChevronDown 
                    className={`w-7 h-7 text-orange-600 flex-shrink-0 transition-transform ${activeAccordion === index ? 'rotate-180' : ''}`}
                  />
                </button>
                {activeAccordion === index && (
                  <div className="px-8 py-6 bg-zinc-950 border-t-2 border-zinc-800">
                    <p className="text-zinc-300 leading-relaxed font-medium text-lg">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 bg-gradient-to-r from-orange-600 via-orange-500 to-orange-700 text-white relative overflow-hidden">
        {/* Effet de texture */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0, 0, 0, 0.1) 10px, rgba(0, 0, 0, 0.1) 20px)`
        }}></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-6xl font-black mb-8 tracking-tight">
            Prenez rendez-vous
          </h2>
          <p className="text-3xl mb-14 font-bold">
            L'équipe vous attend du mardi au samedi
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-14">
            <a 
              href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center justify-center gap-3 bg-white text-orange-600 px-14 py-7 rounded hover:bg-orange-50 transition-all font-black text-3xl uppercase tracking-wide shadow-2xl hover:shadow-3xl hover:scale-105"
            >
              <Phone className="w-9 h-9" />
              {siteConfig.contact.phone}
            </a>
            <a 
              href={siteConfig.contact.planity}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-zinc-950 text-white px-14 py-7 rounded hover:bg-zinc-900 transition-all font-black text-3xl uppercase tracking-wide shadow-2xl hover:shadow-3xl hover:scale-105"
            >
              <Calendar className="w-9 h-9" />
              Planity
              <ExternalLink className="w-7 h-7" />
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 border-2 border-white/20">
              <MapPin className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-black mb-3 uppercase tracking-wide">Adresse</h3>
              <p className="text-white/95 font-semibold">
                {siteConfig.address.street}<br />
                {siteConfig.address.postalCode} {siteConfig.address.city}
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 border-2 border-white/20">
              <Clock className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-black mb-3 uppercase tracking-wide">Horaires</h3>
              <p className="text-white/95 font-semibold">
                Mar-Ven : 9h30-19h<br />
                Sam : 9h-18h
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 border-2 border-white/20">
              <Instagram className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-black mb-3 uppercase tracking-wide">Instagram</h3>
              <a href={siteConfig.social.instagram.url} target="_blank" rel="noopener noreferrer" className="text-white/95 font-black hover:text-white transition-colors">
                {siteConfig.social.instagram.handle}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 text-white py-16 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-black mb-5 tracking-tight">{siteConfig.name}</h3>
              <p className="text-zinc-400 mb-3 font-semibold">{siteConfig.tagline}</p>
              <p className="text-zinc-600 text-sm font-bold uppercase tracking-wide">{siteConfig.slogan}</p>
            </div>

            <div>
              <h3 className="text-2xl font-black mb-5 tracking-tight">Contact</h3>
              <p className="text-zinc-400 font-semibold">
                {siteConfig.address.street}<br />
                {siteConfig.address.postalCode} {siteConfig.address.city}<br />
                Tél : {siteConfig.contact.phone}
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-black mb-5 tracking-tight">Fondatrice</h3>
              <p className="text-zinc-400 font-semibold">
                {siteConfig.founder.name}<br />
                {siteConfig.founder.role}<br />
                Depuis {siteConfig.since}
              </p>
            </div>
          </div>

          <div className="border-t border-zinc-900 pt-10 text-center text-zinc-500">
            <p className="font-semibold">© {new Date().getFullYear()} {siteConfig.name} - Tous droits réservés</p>
            <p className="text-sm mt-3 font-bold">Le 1er concept store 100% masculin de Pontivy</p>
          </div>
        </div>
      </footer>
    </div>
  );
}