import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Phone, MapPin, Clock, Calendar, ChefHat, 
  UtensilsCrossed, Sun, Heart, Users, Check, ChevronDown, Star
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
    <div className="min-h-screen bg-stone-50">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white shadow-lg border-b-2 border-amber-600' 
          : 'bg-white/95 backdrop-blur-sm shadow-md'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-14 h-14 bg-gradient-to-br from-amber-600 to-orange-700 rounded-lg flex items-center justify-center shadow-lg transform rotate-45">
                <ChefHat className="w-7 h-7 text-white -rotate-45" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-gray-900">
                  {siteConfig.shortName}
                </h1>
                <p className="text-sm text-amber-600 font-semibold">Restaurant • Uzel</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              <button onClick={() => scrollToSection('accueil')} className="text-gray-700 hover:text-amber-600 transition-colors font-semibold">
                Accueil
              </button>
              <button onClick={() => scrollToSection('cuisine')} className="text-gray-700 hover:text-amber-600 transition-colors font-semibold">
                Notre cuisine
              </button>
              <button onClick={() => scrollToSection('ambiance')} className="text-gray-700 hover:text-amber-600 transition-colors font-semibold">
                L'ambiance
              </button>
              <a 
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                className="bg-gradient-to-r from-amber-600 to-orange-700 text-white px-6 py-3 rounded-lg hover:from-amber-700 hover:to-orange-800 transition-all font-bold shadow-lg hover:shadow-xl hover:scale-105 flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Réserver
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-gray-900">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-amber-200">
              <div className="flex flex-col space-y-3">
                {['accueil', 'cuisine', 'ambiance'].map(section => (
                  <button 
                    key={section} 
                    onClick={() => scrollToSection(section)} 
                    className="text-left py-2 text-gray-700 hover:text-amber-600 capitalize font-semibold"
                  >
                    {section === 'cuisine' ? 'Notre cuisine' : section === 'ambiance' ? "L'ambiance" : section}
                  </button>
                ))}
                <a 
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                  className="text-left py-2 bg-amber-600 text-white px-4 rounded-lg font-bold"
                >
                  Réserver
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="accueil" className="pt-32 pb-20 bg-gradient-to-br from-amber-50 via-orange-50 to-stone-50 relative overflow-hidden">
        {/* Motif art déco */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 50px, #D97706 50px, #D97706 100px)`
          }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            {/* Badge ouverture */}
            <div className="inline-flex items-center bg-emerald-100 text-emerald-800 px-6 py-3 rounded-full text-sm font-bold mb-8 border-2 border-emerald-600 shadow-md">
              <Star className="w-5 h-5 mr-2" />
              Ouvert depuis le {siteConfig.openingDate}
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black text-gray-900 mb-6 leading-none" style={{
              textShadow: '3px 3px 0px rgba(217, 119, 6, 0.2)'
            }}>
              {siteConfig.hero.title}
            </h1>
            
            <p className="text-2xl md:text-3xl font-bold text-amber-600 mb-6">
              {siteConfig.hero.subtitle}
            </p>

            <p className="text-lg text-gray-700 mb-10 max-w-3xl mx-auto leading-relaxed">
              {siteConfig.hero.description}
            </p>

            {/* Badges */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {siteConfig.hero.badges.map((badge, index) => (
                <div key={index} className="bg-white px-6 py-3 rounded-lg shadow-md border-2 border-amber-200 hover:border-amber-600 transition-colors">
                  <span className="font-bold text-gray-800">{badge}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <a 
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                className="bg-gradient-to-r from-amber-600 to-orange-700 text-white px-10 py-5 rounded-lg hover:from-amber-700 hover:to-orange-800 transition-all font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 flex items-center gap-3"
              >
                <Phone className="w-6 h-6" />
                {siteConfig.contact.phone}
              </a>
              <button 
                onClick={() => scrollToSection('horaires')}
                className="bg-white text-gray-900 px-10 py-5 rounded-lg hover:bg-gray-50 transition-all font-bold text-lg shadow-lg border-2 border-gray-900 flex items-center gap-3"
              >
                <Clock className="w-6 h-6" />
                Nos horaires
              </button>
            </div>

            {/* Info rapide */}
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center gap-2 text-gray-700">
                <MapPin className="w-5 h-5 text-amber-600" />
                <span className="font-semibold">15 Place du Martray, Uzel</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <UtensilsCrossed className="w-5 h-5 text-amber-600" />
                <span className="font-semibold">Cuisine traditionnelle</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <Sun className="w-5 h-5 text-amber-600" />
                <span className="font-semibold">Terrasse ombragée</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Notre histoire */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-4">
              {siteConfig.story.title}
            </h2>
            <p className="text-xl text-amber-600 font-bold">
              {siteConfig.story.intro}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              {siteConfig.story.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-lg text-gray-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-xl border-2 border-amber-200">
                <p className="text-gray-800 font-semibold italic">{siteConfig.story.vision}</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Valérie */}
              <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl p-8 border-2 border-amber-300 shadow-lg">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center">
                    <ChefHat className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-gray-900">{siteConfig.owners.valerie.name}</h3>
                    <p className="text-amber-700 font-bold">{siteConfig.owners.valerie.role}</p>
                  </div>
                </div>
                <p className="text-gray-800 mb-2 font-semibold">{siteConfig.owners.valerie.experience}</p>
                <p className="text-gray-700">{siteConfig.owners.valerie.origin}</p>
              </div>

              {/* Pascal */}
              <div className="bg-gradient-to-br from-slate-100 to-gray-100 rounded-2xl p-8 border-2 border-slate-300 shadow-lg">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-slate-600 rounded-full flex items-center justify-center">
                    <Heart className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-gray-900">{siteConfig.owners.pascal.name}</h3>
                    <p className="text-slate-700 font-bold">{siteConfig.owners.pascal.role}</p>
                  </div>
                </div>
                <p className="text-gray-700">{siteConfig.owners.pascal.origin}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Notre cuisine */}
      <section id="cuisine" className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-4">
              {siteConfig.cuisine.title}
            </h2>
            <p className="text-xl text-amber-600 font-bold mb-6">
              {siteConfig.cuisine.subtitle}
            </p>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              {siteConfig.cuisine.philosophy}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.cuisine.features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 border-2 border-amber-200 hover:border-amber-600 transition-colors shadow-md text-center">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-black text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-700">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Horaires */}
      <section id="horaires" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-black text-gray-900 mb-12 text-center">
            Nos horaires
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Midi */}
            <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl p-8 border-2 border-amber-300 shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <Clock className="w-12 h-12 text-amber-700" />
                <div>
                  <h3 className="text-2xl font-black text-gray-900">{siteConfig.hours.midi.title}</h3>
                  <p className="text-amber-700 font-bold">{siteConfig.hours.midi.days}</p>
                </div>
              </div>
              <p className="text-3xl font-black text-gray-900 mb-3">{siteConfig.hours.midi.hours}</p>
              <p className="text-gray-800 font-semibold">{siteConfig.hours.midi.description}</p>
            </div>

            {/* Soir */}
            <div className="bg-gradient-to-br from-slate-100 to-gray-100 rounded-2xl p-8 border-2 border-slate-300 shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <Clock className="w-12 h-12 text-slate-700" />
                <div>
                  <h3 className="text-2xl font-black text-gray-900">{siteConfig.hours.soir.title}</h3>
                  <p className="text-slate-700 font-bold">{siteConfig.hours.soir.days}</p>
                </div>
              </div>
              <p className="text-3xl font-black text-gray-900 mb-3">{siteConfig.hours.soir.hours}</p>
              <p className="text-gray-800 font-semibold">{siteConfig.hours.soir.description}</p>
            </div>
          </div>

          <div className="bg-emerald-50 rounded-xl p-6 border-2 border-emerald-200 text-center">
            <p className="text-gray-800 font-bold mb-2">{siteConfig.hours.closed}</p>
            <p className="text-emerald-700 font-semibold">{siteConfig.hours.note}</p>
          </div>
        </div>
      </section>

      {/* L'ambiance */}
      <section id="ambiance" className="py-20 bg-gradient-to-br from-stone-50 to-amber-50">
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

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.atmosphere.features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 border-2 border-stone-200 hover:border-amber-600 transition-colors shadow-md text-center">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-black text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-700">{feature.description}</p>
              </div>
            ))}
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
              <div key={index} className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-200 hover:border-amber-600 transition-colors shadow-md">
                <div className="text-5xl mb-4">{reason.icon}</div>
                <h3 className="text-xl font-black text-gray-900 mb-2">{reason.title}</h3>
                <p className="text-gray-700">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Uzel */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-black text-gray-900 mb-4">
              {siteConfig.village.title}
            </h2>
            <p className="text-xl font-bold text-emerald-600">
              {siteConfig.village.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-white rounded-2xl p-8 border-2 border-emerald-200 shadow-lg">
              <p className="text-gray-700 leading-relaxed mb-6">{siteConfig.village.description}</p>
              <p className="font-bold text-emerald-600 mb-4">{siteConfig.village.population}</p>
              
              <h3 className="font-black text-gray-900 mb-3">Patrimoine</h3>
              <ul className="space-y-2">
                {siteConfig.village.heritage.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700">
                    <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-8 border-2 border-teal-200 shadow-lg">
                <h3 className="font-black text-gray-900 mb-6">Proximité</h3>
                <div className="space-y-3">
                  {siteConfig.village.proximity.map((item, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-teal-50 rounded-xl">
                      <MapPin className="w-5 h-5 text-teal-600" />
                      <span className="font-semibold text-gray-800">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl p-6 border-2 border-amber-300">
                <h3 className="font-black text-gray-900 mb-3">{siteConfig.village.funFact.title}</h3>
                <p className="text-gray-800">{siteConfig.village.funFact.text}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Infos pratiques */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-black text-gray-900 mb-12 text-center">
            {siteConfig.practical.title}
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.practical.items.map((item, index) => (
              <div key={index} className="bg-gradient-to-br from-stone-50 to-amber-50 rounded-xl p-6 border-2 border-stone-200 shadow-md">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{item.icon}</div>
                  <div>
                    <h3 className="text-lg font-black text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-700">{item.info}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-black text-gray-900 mb-12 text-center">
            {siteConfig.faq.title}
          </h2>

          <div className="space-y-4">
            {siteConfig.faq.questions.map((item, index) => (
              <div key={index} className="bg-white rounded-xl overflow-hidden border-2 border-amber-200 shadow-md">
                <button
                  onClick={() => setActiveAccordion(activeAccordion === index ? null : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-amber-50 transition-colors"
                >
                  <span className="font-black text-gray-900 text-lg pr-4">{item.question}</span>
                  <ChevronDown 
                    className={`w-6 h-6 text-amber-600 flex-shrink-0 transition-transform ${activeAccordion === index ? 'rotate-180' : ''}`}
                  />
                </button>
                {activeAccordion === index && (
                  <div className="px-6 py-5 bg-amber-50 border-t-2 border-amber-200">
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
            Réservez votre table
          </h2>
          <p className="text-2xl mb-12 text-white/90">
            Valérie et Pascal vous accueillent Chez Fulgence
          </p>

          <a 
            href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
            className="inline-flex items-center gap-3 bg-white text-amber-600 px-12 py-6 rounded-xl hover:bg-amber-50 transition-all font-black text-2xl shadow-2xl hover:shadow-3xl hover:scale-105"
          >
            <Phone className="w-8 h-8" />
            {siteConfig.contact.phone}
          </a>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border-2 border-white/20">
              <MapPin className="w-10 h-10 mx-auto mb-3" />
              <h3 className="text-lg font-black mb-2">Adresse</h3>
              <p className="text-white/90">
                {siteConfig.address.street}<br />
                {siteConfig.address.postalCode} {siteConfig.address.city}
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border-2 border-white/20">
              <Clock className="w-10 h-10 mx-auto mb-3" />
              <h3 className="text-lg font-black mb-2">Horaires</h3>
              <p className="text-white/90">
                Midi : Lun-Ven<br />
                Soir : Jeu-Dim
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border-2 border-white/20">
              <Calendar className="w-10 h-10 mx-auto mb-3" />
              <h3 className="text-lg font-black mb-2">Réservation</h3>
              <p className="text-white/90">
                Fortement<br />
                conseillée
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-black mb-4">{siteConfig.name}</h3>
              <p className="text-gray-400 mb-2">{siteConfig.tagline}</p>
              <p className="text-gray-500 text-sm">Ouvert depuis le {siteConfig.openingDate}</p>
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
              <h3 className="text-xl font-black mb-4">Les gérants</h3>
              <p className="text-gray-400">
                {siteConfig.owners.valerie.name}<br />
                {siteConfig.owners.pascal.name}
              </p>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>© {new Date().getFullYear()} {siteConfig.name} - Tous droits réservés</p>
            <p className="text-sm mt-2">{siteConfig.legacy.note}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}