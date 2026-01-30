import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Phone, MapPin, Clock, Calendar, Scissors, 
  Shield, Award, Users, Check, ChevronDown, Star, ExternalLink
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
    <div className="min-h-screen bg-stone-100">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-slate-900 shadow-lg' 
          : 'bg-slate-900/95 backdrop-blur-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-orange-700 rounded-sm flex items-center justify-center shadow-lg border-2 border-amber-500">
                <Scissors className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-black text-white">
                  {siteConfig.shortName}
                </h1>
                <p className="text-xs text-amber-500 font-bold">Par Laurent Edy</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              <button onClick={() => scrollToSection('accueil')} className="text-gray-300 hover:text-amber-500 transition-colors font-semibold">
                Accueil
              </button>
              <button onClick={() => scrollToSection('services')} className="text-gray-300 hover:text-amber-500 transition-colors font-semibold">
                Services
              </button>
              <button onClick={() => scrollToSection('histoire')} className="text-gray-300 hover:text-amber-500 transition-colors font-semibold">
                Mon parcours
              </button>
              <a 
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                className="bg-gradient-to-r from-amber-600 to-orange-700 text-white px-6 py-3 rounded-sm hover:from-amber-700 hover:to-orange-800 transition-all font-bold shadow-lg hover:shadow-xl hover:scale-105 flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Réserver
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-slate-700">
              <div className="flex flex-col space-y-3">
                {['accueil', 'services', 'histoire'].map(section => (
                  <button 
                    key={section} 
                    onClick={() => scrollToSection(section)} 
                    className="text-left py-2 text-gray-300 hover:text-amber-500 capitalize font-semibold"
                  >
                    {section === 'histoire' ? 'Mon parcours' : section}
                  </button>
                ))}
                <a 
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                  className="text-left py-2 bg-amber-600 text-white px-4 rounded-sm font-bold"
                >
                  Réserver
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="accueil" className="pt-32 pb-20 bg-gradient-to-br from-slate-800 via-slate-700 to-gray-800 text-white relative overflow-hidden">
        {/* Texture bois subtle */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(251, 146, 60, 0.3) 2px, rgba(251, 146, 60, 0.3) 4px)`
        }}></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            {/* Badge expérience */}
            <div className="inline-flex items-center bg-amber-600/20 text-amber-400 px-6 py-3 rounded-sm text-sm font-bold mb-8 border-2 border-amber-600">
              <Award className="w-5 h-5 mr-2" />
              {siteConfig.experienceYears} ans d'expérience
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              {siteConfig.hero.title}
            </h1>
            
            <p className="text-2xl md:text-3xl font-bold text-amber-500 mb-6">
              {siteConfig.hero.subtitle}
            </p>

            <p className="text-lg text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
              {siteConfig.hero.description}
            </p>

            {/* Badges */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {siteConfig.hero.badges.map((badge, index) => (
                <div key={index} className="bg-slate-900/50 backdrop-blur-sm px-6 py-3 rounded-sm border-2 border-slate-600 hover:border-amber-600 transition-colors">
                  <span className="font-bold text-white">{badge}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a 
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                className="bg-gradient-to-r from-amber-600 to-orange-700 text-white px-10 py-5 rounded-sm hover:from-amber-700 hover:to-orange-800 transition-all font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 flex items-center gap-3"
              >
                <Phone className="w-6 h-6" />
                {siteConfig.contact.phone}
              </a>
              <a 
                href={siteConfig.contact.planity}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-900 text-white px-10 py-5 rounded-sm hover:bg-slate-800 transition-all font-bold text-lg shadow-lg border-2 border-slate-600 hover:border-amber-600 flex items-center gap-3"
              >
                <Calendar className="w-6 h-6" />
                Réserver sur Planity
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-4">
              {siteConfig.services.title}
            </h2>
            <p className="text-xl font-bold text-amber-600 mb-6">
              {siteConfig.services.subtitle}
            </p>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto italic">
              "{siteConfig.services.description}"
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {siteConfig.services.categories.map((category, index) => (
              <div key={index} className={`bg-gradient-to-br ${category.color} rounded-sm p-8 text-white shadow-xl hover:shadow-2xl transition-all transform hover:scale-105`}>
                <div className="text-6xl mb-6 text-center">{category.icon}</div>
                <h3 className="text-2xl font-black mb-6 text-center">{category.title}</h3>
                
                <ul className="space-y-3">
                  {category.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Check className="w-5 h-5 flex-shrink-0" />
                      <span className="font-semibold">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="bg-amber-50 rounded-sm p-6 border-2 border-amber-200 text-center">
            <p className="text-gray-800 italic">{siteConfig.services.note}</p>
          </div>
        </div>
      </section>

      {/* Histoire */}
      <section id="histoire" className="py-20 bg-gradient-to-br from-slate-100 to-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-4">
              {siteConfig.story.title}
            </h2>
            <p className="text-xl text-amber-600 font-bold">
              {siteConfig.story.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="space-y-6">
              {siteConfig.story.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-lg text-gray-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}
              <div className="bg-slate-900 text-white p-6 rounded-sm border-2 border-amber-600">
                <p className="italic font-semibold">"{siteConfig.owner.philosophy}"</p>
                <p className="text-amber-500 font-bold mt-3">— Laurent Edy</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Laurent Edy */}
              <div className="bg-gradient-to-br from-slate-800 to-gray-800 text-white rounded-sm p-8 border-2 border-amber-600 shadow-xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-amber-600 rounded-sm flex items-center justify-center">
                    <Scissors className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black">{siteConfig.owner.name}</h3>
                    <p className="text-amber-500 font-bold">{siteConfig.owner.role}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <p className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <span>{siteConfig.owner.experience}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <span>{siteConfig.owner.history}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <span>{siteConfig.owner.diplomas}</span>
                  </p>
                </div>
              </div>

              {/* Le Sans rendez-vous */}
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-sm p-6 border-2 border-amber-300">
                <h3 className="text-xl font-black text-gray-900 mb-3">{siteConfig.story.legacy.title}</h3>
                <p className="text-gray-700 mb-2">{siteConfig.story.legacy.text}</p>
                <p className="text-amber-700 font-bold text-sm">{siteConfig.story.legacy.years}</p>
              </div>
            </div>
          </div>

          {/* Transition */}
          <div className="bg-white rounded-sm p-8 border-2 border-slate-200 shadow-lg">
            <h3 className="text-3xl font-black text-gray-900 mb-6 text-center">{siteConfig.transition.title}</h3>
            <p className="text-lg text-gray-600 mb-8 text-center">{siteConfig.transition.subtitle}</p>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* Avant */}
              <div className="bg-slate-100 rounded-sm p-6 border-2 border-slate-300">
                <h4 className="text-2xl font-black text-gray-900 mb-4">{siteConfig.transition.before.title}</h4>
                <p className="text-gray-700 mb-3">{siteConfig.transition.before.description}</p>
                <p className="text-sm text-gray-600 mb-2"><MapPin className="w-4 h-4 inline mr-1" />{siteConfig.transition.before.address}</p>
                <p className="text-emerald-700 font-bold text-sm">{siteConfig.transition.before.status}</p>
              </div>

              {/* Après */}
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-sm p-6 border-2 border-amber-600">
                <h4 className="text-2xl font-black text-gray-900 mb-4">{siteConfig.transition.after.title}</h4>
                <p className="text-gray-700 mb-3">{siteConfig.transition.after.description}</p>
                <p className="text-sm text-gray-600 mb-2"><MapPin className="w-4 h-4 inline mr-1" />{siteConfig.transition.after.address}</p>
                <p className="text-amber-700 font-bold text-sm">{siteConfig.transition.after.status}</p>
              </div>
            </div>

            <div className="mt-8 bg-slate-900 text-white p-6 rounded-sm text-center">
              <p className="text-lg italic">"{siteConfig.transition.quote}"</p>
            </div>
          </div>
        </div>
      </section>

      {/* L'ambiance */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-4">
              {siteConfig.atmosphere.title}
            </h2>
            <p className="text-xl text-amber-600 font-bold mb-6">
              {siteConfig.atmosphere.subtitle}
            </p>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              {siteConfig.atmosphere.description}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.atmosphere.features.map((feature, index) => (
              <div key={index} className="bg-gradient-to-br from-slate-50 to-stone-50 rounded-sm p-6 border-2 border-slate-200 hover:border-amber-600 transition-colors shadow-md text-center">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-black text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-700">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Horaires */}
      <section className="py-20 bg-gradient-to-br from-slate-100 to-stone-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-black text-gray-900 mb-12 text-center">
            Horaires
          </h2>

          <div className="bg-white rounded-sm p-8 border-2 border-slate-200 shadow-lg mb-6">
            <div className="grid gap-4">
              {siteConfig.hours.schedule.map((item, index) => (
                <div key={index} className={`flex justify-between items-center p-4 rounded-sm ${item.closed ? 'bg-slate-100' : 'bg-amber-50 border-2 border-amber-200'}`}>
                  <span className="font-bold text-gray-900">{item.day}</span>
                  <span className={`font-semibold ${item.closed ? 'text-gray-500' : 'text-amber-700'}`}>{item.hours}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-600 text-white rounded-sm p-6 text-center">
            <Clock className="w-12 h-12 mx-auto mb-4" />
            <p className="text-xl font-black mb-2">{siteConfig.hours.note}</p>
            <p className="text-amber-100">Appelez ou réservez en ligne sur Planity</p>
          </div>
        </div>
      </section>

      {/* Pourquoi nous */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-black text-gray-900 mb-12 text-center">
            {siteConfig.whyUs.title}
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.whyUs.reasons.map((reason, index) => (
              <div key={index} className="bg-gradient-to-br from-slate-50 to-stone-50 rounded-sm p-6 border-2 border-slate-200 hover:border-amber-600 transition-colors shadow-md">
                <div className="text-5xl mb-4">{reason.icon}</div>
                <h3 className="text-xl font-black text-gray-900 mb-2">{reason.title}</h3>
                <p className="text-gray-700">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pontivy */}
      <section className="py-20 bg-gradient-to-br from-slate-800 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-black mb-4">
              {siteConfig.city.title}
            </h2>
            <p className="text-xl font-bold text-amber-500">
              {siteConfig.city.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-sm p-8 border-2 border-white/20">
              <p className="text-gray-100 leading-relaxed mb-6">{siteConfig.city.description}</p>
              <p className="font-bold text-amber-500 mb-4">{siteConfig.city.population}</p>
              
              <h3 className="font-black mb-3">Patrimoine</h3>
              <ul className="space-y-2">
                {siteConfig.city.heritage.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-sm p-8 border-2 border-white/20">
              <h3 className="font-black mb-6">Proximité</h3>
              <div className="space-y-3">
                {siteConfig.city.proximity.map((item, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-white/5 rounded-sm">
                    <MapPin className="w-5 h-5 text-amber-500" />
                    <span className="font-semibold">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-stone-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-black text-gray-900 mb-12 text-center">
            {siteConfig.faq.title}
          </h2>

          <div className="space-y-4">
            {siteConfig.faq.questions.map((item, index) => (
              <div key={index} className="bg-white rounded-sm overflow-hidden border-2 border-slate-200 shadow-md">
                <button
                  onClick={() => setActiveAccordion(activeAccordion === index ? null : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-slate-50 transition-colors"
                >
                  <span className="font-black text-gray-900 text-lg pr-4">{item.question}</span>
                  <ChevronDown 
                    className={`w-6 h-6 text-amber-600 flex-shrink-0 transition-transform ${activeAccordion === index ? 'rotate-180' : ''}`}
                  />
                </button>
                {activeAccordion === index && (
                  <div className="px-6 py-5 bg-slate-50 border-t-2 border-slate-200">
                    <p className="text-gray-700 leading-relaxed">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-black mb-6">
            Prenez rendez-vous
          </h2>
          <p className="text-2xl mb-12">
            Laurent vous accueille du mardi au vendredi
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a 
              href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center justify-center gap-3 bg-white text-amber-600 px-12 py-6 rounded-sm hover:bg-amber-50 transition-all font-black text-2xl shadow-2xl hover:shadow-3xl hover:scale-105"
            >
              <Phone className="w-8 h-8" />
              {siteConfig.contact.phone}
            </a>
            <a 
              href={siteConfig.contact.planity}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-slate-900 text-white px-12 py-6 rounded-sm hover:bg-slate-800 transition-all font-black text-2xl shadow-2xl hover:shadow-3xl hover:scale-105"
            >
              <Calendar className="w-8 h-8" />
              Planity
              <ExternalLink className="w-6 h-6" />
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-sm p-6 border-2 border-white/20">
              <MapPin className="w-10 h-10 mx-auto mb-3" />
              <h3 className="text-lg font-black mb-2">Adresse</h3>
              <p className="text-white/90">
                {siteConfig.address.street}<br />
                {siteConfig.address.postalCode} {siteConfig.address.city}
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-sm p-6 border-2 border-white/20">
              <Clock className="w-10 h-10 mx-auto mb-3" />
              <h3 className="text-lg font-black mb-2">Horaires</h3>
              <p className="text-white/90">
                Mar-Ven<br />
                9h-12h • 14h-19h
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-sm p-6 border-2 border-white/20">
              <Shield className="w-10 h-10 mx-auto mb-3" />
              <h3 className="text-lg font-black mb-2">Sur RDV</h3>
              <p className="text-white/90">
                Service<br />
                personnalisé
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-black mb-4">{siteConfig.name}</h3>
              <p className="text-gray-400 mb-2">{siteConfig.tagline}</p>
              <p className="text-gray-500 text-sm">{siteConfig.slogan}</p>
            </div>

            <div>
              <h3 className="text-xl font-black mb-4">Contact</h3>
              <p className="text-gray-400">
                {siteConfig.address.street}<br />
                {siteConfig.address.postalCode} {siteConfig.address.city}<br />
                Tél : {siteConfig.contact.phone}
              </p>
            </div>

            <div>
              <h3 className="text-xl font-black mb-4">Laurent Edy</h3>
              <p className="text-gray-400">
                {siteConfig.experienceYears} ans d'expérience<br />
                Coiffeur barbier homme<br />
                Sur rendez-vous
              </p>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center text-gray-400">
            <p>© {new Date().getFullYear()} {siteConfig.name} - Tous droits réservés</p>
            <p className="text-sm mt-2">Une nouvelle aventure après {siteConfig.owner.history}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}