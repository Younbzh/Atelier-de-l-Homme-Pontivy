import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Phone, MapPin, Clock, Facebook, Store, Truck, Package, 
  Award, MessageCircle, Check, ChevronDown, Star, Heart, Sprout, Wheat
} from 'lucide-react';
import { siteConfig } from './config/siteConfig';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);
  const [activeProductTab, setActiveProductTab] = useState<'porc' | 'boeuf' | 'volaille'>('porc');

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
    <div className="min-h-screen bg-amber-50">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm shadow-md'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center shadow-lg">
                <Heart className="w-8 h-8 text-white fill-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-amber-900">
                  {siteConfig.shortName}
                </h1>
                <p className="text-sm text-amber-700">Circuit court • Qualité fermière</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              <button onClick={() => scrollToSection('concept')} className="text-amber-900 hover:text-amber-600 transition-colors font-medium">
                Notre histoire
              </button>
              <button onClick={() => scrollToSection('produits')} className="text-amber-900 hover:text-amber-600 transition-colors font-medium">
                Produits
              </button>
              <button onClick={() => scrollToSection('temoignages')} className="text-amber-900 hover:text-amber-600 transition-colors font-medium">
                Avis
              </button>
              <button onClick={() => scrollToSection('contact')} className="bg-amber-600 text-white px-6 py-2.5 rounded-full hover:bg-amber-700 transition-all font-semibold shadow-md hover:shadow-lg">
                Contact
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-amber-900">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-amber-200">
              <div className="flex flex-col space-y-3">
                <button onClick={() => scrollToSection('concept')} className="text-left py-2 text-amber-900">
                  Notre histoire
                </button>
                <button onClick={() => scrollToSection('produits')} className="text-left py-2 text-amber-900">
                  Produits
                </button>
                <button onClick={() => scrollToSection('temoignages')} className="text-left py-2 text-amber-900">
                  Avis
                </button>
                <button onClick={() => scrollToSection('contact')} className="text-left py-2 bg-amber-600 text-white px-4 rounded-full">
                  Contact
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-amber-50 via-yellow-50 to-amber-100 relative overflow-hidden">
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, #F59E0B 35px, #F59E0B 70px)`
          }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-bold mb-6 border-2 border-green-300">
              <Sprout className="w-4 h-4 mr-2" />
              Élevage responsable • Sans OGM
            </div>
            
            <h2 className="text-5xl md:text-7xl font-black text-amber-900 leading-tight mb-6">
              {siteConfig.hero.title}
            </h2>
            <p className="text-xl md:text-2xl text-amber-800 max-w-3xl mx-auto mb-10 leading-relaxed">
              {siteConfig.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <a 
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                className="bg-amber-600 text-white px-10 py-5 rounded-full hover:bg-amber-700 transition-all font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 flex items-center gap-3"
              >
                <Phone className="w-6 h-6" />
                {siteConfig.contact.phone}
              </a>
              <button 
                onClick={() => scrollToSection('produits')}
                className="bg-white text-amber-600 px-10 py-5 rounded-full hover:bg-amber-50 transition-all font-bold text-lg shadow-lg border-2 border-amber-600"
              >
                Voir nos produits
              </button>
            </div>

            <div className="flex flex-wrap gap-6 justify-center">
              {siteConfig.hero.features.map((feature, index) => (
                <div key={index} className="flex items-center bg-white px-5 py-3 rounded-full shadow-md border border-amber-200">
                  <Check className="w-5 h-5 text-green-600 mr-2" />
                  <span className="font-semibold text-amber-900">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-6 shadow-lg text-center border-2 border-amber-200">
              <div className="text-4xl font-black text-amber-600 mb-2">4.6/5</div>
              <div className="text-amber-900 font-semibold">Note clients</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg text-center border-2 border-amber-200">
              <div className="text-4xl font-black text-amber-600 mb-2">0</div>
              <div className="text-amber-900 font-semibold">Intermédiaire</div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg text-center border-2 border-amber-200">
              <div className="text-4xl font-black text-amber-600 mb-2">100%</div>
              <div className="text-amber-900 font-semibold">Traçabilité</div>
            </div>
          </div>
        </div>
      </section>

      {/* Concept / Histoire */}
      <section id="concept" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-amber-900 mb-4">
              {siteConfig.concept.title}
            </h2>
            <p className="text-xl text-amber-700 max-w-3xl mx-auto">
              {siteConfig.concept.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="space-y-6">
              {siteConfig.concept.story.map((paragraph, index) => (
                <p key={index} className="text-lg text-gray-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="bg-gradient-to-br from-amber-100 to-yellow-100 rounded-2xl p-8 border-2 border-amber-300">
              <h3 className="text-2xl font-black text-amber-900 mb-6">L'équipe</h3>
              <div className="space-y-6">
                {siteConfig.concept.team.map((member, index) => (
                  <div key={index} className="border-l-4 border-amber-600 pl-4 py-2">
                    <h4 className="font-bold text-amber-900 text-lg">{member.name}</h4>
                    <p className="text-amber-700 font-semibold text-sm mb-1">{member.role}</p>
                    <p className="text-gray-700">{member.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Notre élevage */}
          <div className="bg-green-50 rounded-2xl p-8 md:p-12 border-2 border-green-200">
            <h3 className="text-3xl font-black text-green-900 mb-8 text-center">
              {siteConfig.elevage.title}
            </h3>
            
            <div className="grid md:grid-cols-3 gap-8 mb-10">
              {siteConfig.elevage.practices.map((practice, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-md border border-green-200">
                  <div className="flex items-center gap-3 mb-4">
                    <Wheat className="w-8 h-8 text-green-600" />
                    <div>
                      <h4 className="font-black text-green-900 text-lg">{practice.animal}</h4>
                      <p className="text-green-700 font-semibold text-sm">{practice.method}</p>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{practice.details}</p>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h4 className="font-black text-green-900 mb-4 text-center">Nos engagements</h4>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                {siteConfig.elevage.values.map((value, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Produits */}
      <section id="produits" className="py-20 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-amber-900 mb-4">
              {siteConfig.products.title}
            </h2>
            <p className="text-xl text-amber-700 max-w-3xl mx-auto">
              {siteConfig.products.subtitle}
            </p>
          </div>

          {/* Tabs */}
          <div className="flex justify-center gap-4 mb-8 flex-wrap">
            <button
              onClick={() => setActiveProductTab('porc')}
              className={`px-8 py-4 rounded-full font-bold text-lg transition-all ${
                activeProductTab === 'porc'
                  ? 'bg-amber-600 text-white shadow-lg'
                  : 'bg-white text-amber-900 hover:bg-amber-100 border-2 border-amber-300'
              }`}
            >
              🐷 Porc
            </button>
            <button
              onClick={() => setActiveProductTab('boeuf')}
              className={`px-8 py-4 rounded-full font-bold text-lg transition-all ${
                activeProductTab === 'boeuf'
                  ? 'bg-amber-600 text-white shadow-lg'
                  : 'bg-white text-amber-900 hover:bg-amber-100 border-2 border-amber-300'
              }`}
            >
              🐄 Bœuf
            </button>
            <button
              onClick={() => setActiveProductTab('volaille')}
              className={`px-8 py-4 rounded-full font-bold text-lg transition-all ${
                activeProductTab === 'volaille'
                  ? 'bg-amber-600 text-white shadow-lg'
                  : 'bg-white text-amber-900 hover:bg-amber-100 border-2 border-amber-300'
              }`}
            >
              🐔 Volaille
            </button>
          </div>

          {/* Product Lists */}
          <div className="bg-white rounded-2xl p-8 shadow-xl border-2 border-amber-200">
            {activeProductTab === 'porc' && (
              <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {siteConfig.products.porc.items.map((item, index) => (
                  <div key={index} className="flex justify-between items-center p-4 bg-amber-50 rounded-lg hover:bg-amber-100 transition-colors">
                    <span className="font-semibold text-amber-900">{item.name}</span>
                    <span className="font-bold text-amber-600">{item.price}</span>
                  </div>
                ))}
              </div>
            )}

            {activeProductTab === 'boeuf' && (
              <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {siteConfig.products.boeuf.items.map((item, index) => (
                  <div key={index} className="flex justify-between items-center p-4 bg-amber-50 rounded-lg hover:bg-amber-100 transition-colors">
                    <span className="font-semibold text-amber-900">{item.name}</span>
                    <span className="font-bold text-amber-600">{item.price}</span>
                  </div>
                ))}
              </div>
            )}

            {activeProductTab === 'volaille' && (
              <div className="text-center py-12">
                <p className="text-xl text-amber-900 font-semibold mb-4">
                  Poulets de chair élevés en plein air
                </p>
                <p className="text-amber-700 mb-6">Disponibles sur commande</p>
                <a 
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                  className="inline-flex items-center gap-2 bg-amber-600 text-white px-6 py-3 rounded-full hover:bg-amber-700 transition-all font-bold"
                >
                  <Phone className="w-5 h-5" />
                  Nous contacter
                </a>
              </div>
            )}

            <div className="mt-8 p-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg">
              <p className="text-amber-900 font-semibold text-center">{siteConfig.products.note}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Comment ça marche */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-amber-900 mb-4">
              {siteConfig.howItWorks.title}
            </h2>
            <p className="text-xl text-amber-700">
              {siteConfig.howItWorks.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {siteConfig.howItWorks.options.map((option, index) => (
              <div key={index} className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl p-8 border-2 border-amber-300 shadow-lg">
                <div className="flex items-center gap-4 mb-6">
                  {option.icon === 'Store' && <Store className="w-12 h-12 text-amber-600" />}
                  {option.icon === 'Truck' && <Truck className="w-12 h-12 text-amber-600" />}
                  <h3 className="text-2xl font-black text-amber-900">{option.title}</h3>
                </div>
                
                <div className="space-y-3 mb-6">
                  {option.steps.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-amber-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                        {idx + 1}
                      </div>
                      <p className="text-gray-700 pt-1">{step}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-lg p-4 border border-amber-200">
                  <p className="text-amber-900 font-semibold">{option.info}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Secteurs de livraison */}
          <div className="bg-green-50 rounded-2xl p-8 border-2 border-green-200">
            <h3 className="text-2xl font-black text-green-900 mb-6 text-center">
              {siteConfig.howItWorks.livraison.title}
            </h3>
            <p className="text-center text-green-800 mb-8 font-semibold">
              {siteConfig.howItWorks.livraison.description}
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {siteConfig.howItWorks.livraison.secteurs.map((secteur, index) => (
                <div key={index} className="bg-white rounded-lg p-3 text-center font-semibold text-green-900 border border-green-200">
                  {secteur}
                </div>
              ))}
            </div>

            <p className="text-center text-green-700 font-medium">{siteConfig.howItWorks.livraison.note}</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-black text-amber-900 mb-12 text-center">
            {siteConfig.services.title}
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.services.list.map((service, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow border-2 border-amber-200">
                <div className="w-14 h-14 bg-amber-600 rounded-full flex items-center justify-center mb-4">
                  {service.icon === 'Package' && <Package className="w-7 h-7 text-white" />}
                  {service.icon === 'Award' && <Award className="w-7 h-7 text-white" />}
                  {service.icon === 'MessageCircle' && <MessageCircle className="w-7 h-7 text-white" />}
                  {service.icon === 'Phone' && <Phone className="w-7 h-7 text-white" />}
                </div>
                <h3 className="text-xl font-black text-amber-900 mb-3">{service.title}</h3>
                <p className="text-gray-700 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Témoignages */}
      <section id="temoignages" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-amber-900 mb-4">
              {siteConfig.testimonials.title}
            </h2>
            <div className="flex items-center justify-center gap-2 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-8 h-8 ${i < Math.floor(siteConfig.testimonials.rating) ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} />
              ))}
            </div>
            <p className="text-xl text-amber-700">{siteConfig.testimonials.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.testimonials.reviews.map((review, index) => (
              <div key={index} className="bg-amber-50 rounded-xl p-6 border-2 border-amber-200 shadow-md">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{review.text}"</p>
                <div className="flex justify-between items-center">
                  <p className="font-bold text-amber-900">{review.author}</p>
                  <p className="text-sm text-amber-700">{review.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-amber-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-black text-amber-900 mb-12 text-center">
            {siteConfig.faq.title}
          </h2>

          <div className="space-y-4">
            {siteConfig.faq.questions.map((item, index) => (
              <div key={index} className="bg-white rounded-xl overflow-hidden border-2 border-amber-200 shadow-md">
                <button
                  onClick={() => setActiveAccordion(activeAccordion === index ? null : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-amber-50 transition-colors"
                >
                  <span className="font-bold text-amber-900 text-lg pr-4">{item.question}</span>
                  <ChevronDown 
                    className={`w-6 h-6 text-amber-600 flex-shrink-0 transition-transform ${activeAccordion === index ? 'rotate-180' : ''}`}
                  />
                </button>
                {activeAccordion === index && (
                  <div className="px-6 py-5 bg-amber-50 border-t border-amber-200">
                    <p className="text-gray-700 leading-relaxed">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-amber-600 to-amber-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              {siteConfig.finalCTA.title}
            </h2>
            <p className="text-xl text-amber-100 max-w-3xl mx-auto">
              {siteConfig.finalCTA.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Téléphone */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center border-2 border-white/20">
              <Phone className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Téléphone</h3>
              <a 
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                className="text-2xl font-black hover:text-amber-200 transition-colors"
              >
                {siteConfig.contact.phone}
              </a>
            </div>

            {/* Boucherie */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center border-2 border-white/20">
              <MapPin className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Boucherie</h3>
              <p className="text-amber-100">
                {siteConfig.contact.address.boucherie.street}<br />
                {siteConfig.contact.address.boucherie.postalCode} {siteConfig.contact.address.boucherie.city}
              </p>
            </div>

            {/* Horaires */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center border-2 border-white/20">
              <Clock className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Horaires</h3>
              {siteConfig.hours.details.map((item, index) => (
                <p key={index} className="text-sm text-amber-100 mb-1">
                  <span className="font-semibold">{item.day}</span><br />{item.hours}
                </p>
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <a 
              href={siteConfig.social.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white text-amber-600 px-8 py-4 rounded-full hover:bg-amber-50 transition-all font-bold text-lg shadow-xl"
            >
              <Facebook className="w-6 h-6" />
              Suivez-nous sur Facebook
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Contact</h3>
              <div className="space-y-2 text-amber-200">
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  {siteConfig.contact.phone}
                </p>
                <p className="flex items-center gap-2">
                  <Facebook className="w-4 h-4" />
                  {siteConfig.social.facebook}
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Boucherie</h3>
              <p className="text-amber-200">
                {siteConfig.contact.address.boucherie.street}<br />
                {siteConfig.contact.address.boucherie.postalCode} {siteConfig.contact.address.boucherie.city}
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Élevage</h3>
              <p className="text-amber-200">
                {siteConfig.contact.address.elevage.lieuDit}<br />
                {siteConfig.contact.address.elevage.postalCode} {siteConfig.contact.address.elevage.city}
              </p>
            </div>
          </div>

          <div className="border-t border-amber-700 pt-8 text-center text-amber-200">
            <p>© {new Date().getFullYear()} {siteConfig.businessName} - Jean-Christophe Tachon & Aude Carré</p>
          </div>
        </div>
      </footer>
    </div>
  );
}