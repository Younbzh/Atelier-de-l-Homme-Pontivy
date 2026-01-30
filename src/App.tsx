import React, { useState, useEffect } from 'react';
import { 
  Menu, X, MapPin, Mail, Phone, Heart, Users, Coffee, 
  Gamepad2, Palette, HandHeart, ChevronDown, Check, Calendar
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
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-teal-50">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white shadow-lg' 
          : 'bg-white/95 backdrop-blur-sm shadow-md'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-full flex items-center justify-center shadow-lg">
                <Coffee className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-gray-900">
                  {siteConfig.shortName}
                </h1>
                <p className="text-sm text-teal-600 font-bold">de la Fontaine</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              <button onClick={() => scrollToSection('accueil')} className="text-gray-700 hover:text-teal-600 transition-colors font-semibold">
                Accueil
              </button>
              <button onClick={() => scrollToSection('activites')} className="text-gray-700 hover:text-teal-600 transition-colors font-semibold">
                Activités
              </button>
              <button onClick={() => scrollToSection('pourquoi')} className="text-gray-700 hover:text-teal-600 transition-colors font-semibold">
                Le projet
              </button>
              <button onClick={() => scrollToSection('contact')} className="bg-gradient-to-r from-teal-500 to-cyan-600 text-white px-6 py-3 rounded-full hover:from-teal-600 hover:to-cyan-700 transition-all font-bold shadow-lg hover:shadow-xl hover:scale-105">
                Nous contacter
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-gray-900">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-teal-200">
              <div className="flex flex-col space-y-3">
                {['accueil', 'activites', 'pourquoi', 'contact'].map(section => (
                  <button 
                    key={section} 
                    onClick={() => scrollToSection(section)} 
                    className="text-left py-2 text-gray-700 hover:text-teal-600 capitalize font-semibold"
                  >
                    {section === 'pourquoi' ? 'Le projet' : section}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="accueil" className="pt-32 pb-20 relative overflow-hidden">
        {/* Pattern décoratif */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-40 h-40 bg-teal-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-60 h-60 bg-amber-400 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-rose-400 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center bg-gradient-to-r from-teal-100 to-cyan-100 text-teal-800 px-6 py-3 rounded-full text-sm font-bold mb-8 border-2 border-teal-300 shadow-md">
              <Heart className="w-5 h-5 mr-2" />
              Ouvert depuis {siteConfig.since}
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 leading-tight">
              {siteConfig.hero.title}
            </h1>
            
            <p className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
              {siteConfig.hero.subtitle}
            </p>

            <p className="text-lg text-gray-700 mb-10 max-w-3xl mx-auto leading-relaxed">
              {siteConfig.hero.description}
            </p>

            {/* Badges */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {siteConfig.hero.badges.map((badge, index) => (
                <div key={index} className="bg-white px-6 py-3 rounded-full shadow-md border-2 border-teal-200 hover:border-teal-400 transition-colors">
                  <span className="font-bold text-gray-800">{badge}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => scrollToSection('activites')}
                className="bg-gradient-to-r from-teal-500 to-cyan-600 text-white px-10 py-5 rounded-full hover:from-teal-600 hover:to-cyan-700 transition-all font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105"
              >
                Découvrir nos activités
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-white text-gray-900 px-10 py-5 rounded-full hover:bg-gray-50 transition-all font-bold text-lg shadow-lg border-2 border-gray-900"
              >
                Nous rejoindre
              </button>
            </div>
          </div>

          {/* Image placeholder */}
          <div className="mt-16 max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-teal-100 via-sky-100 to-amber-100 rounded-3xl p-12 text-center border-4 border-white shadow-2xl">
              <p className="text-6xl mb-4">☕🎲🎨</p>
              <p className="text-2xl font-black text-gray-800 mb-2">Un lieu de vie convivial</p>
              <p className="text-gray-600 font-semibold">Café, jeux, culture et solidarité au cœur du village</p>
            </div>
          </div>
        </div>
      </section>

      {/* À propos */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-4">
              {siteConfig.about.title}
            </h2>
            <p className="text-2xl font-bold text-teal-600 mb-6">{siteConfig.about.mission}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                {siteConfig.about.description}
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                {siteConfig.about.vision}
              </p>
            </div>

            <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-8 border-2 border-rose-200 shadow-lg">
              <h3 className="text-2xl font-black text-gray-900 mb-6 text-center">Nos valeurs</h3>
              <div className="space-y-4">
                {siteConfig.about.values.slice(0, 3).map((value, index) => (
                  <div key={index} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-rose-200">
                    <span className="text-3xl">{value.icon}</span>
                    <div>
                      <h4 className="font-black text-gray-900">{value.title}</h4>
                      <p className="text-sm text-gray-600">{value.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Toutes les valeurs */}
          <div className="grid md:grid-cols-3 gap-6">
            {siteConfig.about.values.slice(3).map((value, index) => (
              <div key={index} className="bg-gradient-to-br from-sky-50 to-cyan-50 rounded-xl p-6 text-center border-2 border-sky-200 shadow-md hover:shadow-lg transition-shadow">
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-black text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activités */}
      <section id="activites" className="py-20 bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-4">
              {siteConfig.activities.title}
            </h2>
            <p className="text-xl text-gray-600">
              {siteConfig.activities.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {siteConfig.activities.categories.map((category, index) => (
              <div key={index} className={`bg-gradient-to-br ${category.color} rounded-2xl p-8 text-white shadow-xl hover:shadow-2xl transition-all transform hover:scale-105`}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="text-6xl">{category.icon}</div>
                  <div>
                    <h3 className="text-3xl font-black">{category.title}</h3>
                    <p className="text-white/90 font-semibold">{category.description}</p>
                  </div>
                </div>
                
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
        </div>
      </section>

      {/* Pourquoi le Bistro */}
      <section id="pourquoi" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-4">
              {siteConfig.whyUs.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {siteConfig.whyUs.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.whyUs.reasons.map((reason, index) => (
              <div key={index} className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 border-2 border-teal-200 hover:border-teal-400 transition-colors shadow-md">
                <div className="text-5xl mb-4">{reason.icon}</div>
                <h3 className="text-xl font-black text-gray-900 mb-2">{reason.title}</h3>
                <p className="text-gray-700">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Saint-Thélo */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-black text-gray-900 mb-4">
              {siteConfig.village.title}
            </h2>
            <p className="text-xl font-bold text-purple-600 mb-4">
              {siteConfig.village.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border-2 border-purple-200 shadow-lg">
              <p className="text-gray-700 leading-relaxed mb-6">{siteConfig.village.description}</p>
              <p className="font-bold text-purple-600 mb-4">{siteConfig.village.population}</p>
              
              <h3 className="font-black text-gray-900 mb-3">Patrimoine</h3>
              <ul className="space-y-2">
                {siteConfig.village.heritage.map((item, index) => (
                  <li key={index} className="flex items-center gap-2 text-gray-700">
                    <Check className="w-5 h-5 text-purple-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 border-2 border-rose-200 shadow-lg">
              <h3 className="font-black text-gray-900 mb-6">Proximité</h3>
              <div className="space-y-4">
                {siteConfig.village.proximity.map((item, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 bg-rose-50 rounded-xl">
                    <MapPin className="w-6 h-6 text-rose-600" />
                    <span className="font-semibold text-gray-800">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S'impliquer */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-4">
              {siteConfig.getInvolved.title}
            </h2>
            <p className="text-xl text-gray-600">
              {siteConfig.getInvolved.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.getInvolved.ways.map((way, index) => (
              <div key={index} className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-6 text-center border-2 border-amber-200 hover:border-amber-400 transition-colors shadow-md">
                <div className="text-5xl mb-4">{way.icon}</div>
                <h3 className="text-xl font-black text-gray-900 mb-3">{way.title}</h3>
                <p className="text-gray-700">{way.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-10 py-5 rounded-full hover:from-amber-600 hover:to-orange-700 transition-all font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105"
            >
              {siteConfig.getInvolved.cta}
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gradient-to-br from-sky-50 to-teal-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-black text-gray-900 mb-12 text-center">
            {siteConfig.faq.title}
          </h2>

          <div className="space-y-4">
            {siteConfig.faq.questions.map((item, index) => (
              <div key={index} className="bg-white rounded-xl overflow-hidden border-2 border-teal-200 shadow-md">
                <button
                  onClick={() => setActiveAccordion(activeAccordion === index ? null : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-teal-50 transition-colors"
                >
                  <span className="font-black text-gray-900 text-lg pr-4">{item.question}</span>
                  <ChevronDown 
                    className={`w-6 h-6 text-teal-600 flex-shrink-0 transition-transform ${activeAccordion === index ? 'rotate-180' : ''}`}
                  />
                </button>
                {activeAccordion === index && (
                  <div className="px-6 py-5 bg-teal-50 border-t-2 border-teal-200">
                    <p className="text-gray-700 leading-relaxed">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-gradient-to-r from-teal-500 via-cyan-600 to-sky-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-black mb-6">
            Venez nous rendre visite !
          </h2>
          <p className="text-2xl mb-12 text-white/90">
            Le Bistro de la Fontaine vous accueille au cœur de Saint-Thélo
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border-2 border-white/20">
              <MapPin className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-2xl font-black mb-3">Adresse</h3>
              <p className="text-lg">
                {siteConfig.address.street}<br />
                {siteConfig.address.postalCode} {siteConfig.address.city}
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border-2 border-white/20">
              <Heart className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-2xl font-black mb-3">Ouvert à tous</h3>
              <p className="text-lg">
                Un lieu convivial pour<br />
                tous les Thélotais et visiteurs
              </p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border-2 border-white/20">
            <p className="text-lg mb-4">
              Pour toute question, suggestion ou pour rejoindre l'aventure,<br />
              n'hésitez pas à passer nous voir au Bistro !
            </p>
            <p className="text-white/80 font-semibold">
              {siteConfig.practical.note}
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-black mb-4">{siteConfig.name}</h3>
              <p className="text-gray-400">{siteConfig.tagline}</p>
              <p className="text-gray-500 text-sm mt-2">{siteConfig.legalName}</p>
            </div>

            <div>
              <h3 className="text-xl font-black mb-4">Adresse</h3>
              <p className="text-gray-400">
                {siteConfig.address.street}<br />
                {siteConfig.address.postalCode} {siteConfig.address.city}<br />
                {siteConfig.address.region}
              </p>
            </div>

            <div>
              <h3 className="text-xl font-black mb-4">Un projet citoyen</h3>
              <p className="text-gray-400">
                Le Bistro de la Fontaine est géré par des bénévoles passionnés au service du lien social à Saint-Thélo.
              </p>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>© {new Date().getFullYear()} {siteConfig.legalName} - Tous droits réservés</p>
            <p className="text-sm mt-2">Association loi 1901 • SIRET {siteConfig.siret}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}