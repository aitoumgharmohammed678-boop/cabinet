/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Heart, 
  Stethoscope, 
  Activity, 
  ShieldCheck, 
  Star, 
  MapPin, 
  Phone, 
  MessageCircle, 
  Clock, 
  Menu,
  X,
  Facebook,
  Instagram,
  Linkedin
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect } from 'react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '#home' },
    { name: 'À Propos', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Témoignages', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className={`font-display font-bold text-xl tracking-tight ${isScrolled ? 'text-brand-dark' : 'text-white'}`}>
            Cabinet Yamoul
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-sm font-medium transition-colors hover:text-brand-red ${isScrolled ? 'text-brand-dark' : 'text-white'}`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={isScrolled ? 'text-brand-dark' : 'text-white'} />
          ) : (
            <Menu className={isScrolled ? 'text-brand-dark' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl p-6 md:hidden flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-brand-dark font-medium hover:text-brand-red transition-colors"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 red-gradient -z-10" />
      <div className="absolute inset-0 opacity-10 -z-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="inline-block py-1 px-4 rounded-full bg-white/20 text-white text-sm font-semibold mb-6 backdrop-blur-sm">
            Cardiologie de Pointe à Casablanca
          </span>
          <h1 className="font-display text-4xl md:text-7xl font-bold text-white leading-tight mb-6">
            Votre santé cardiaque entre de <span className="text-white/80">bonnes mains</span>
          </h1>
          <p className="text-white/90 text-lg md:text-xl mb-10 mx-auto leading-relaxed">
            Dr Najoua Yamoul – Cardiologue experte et à l'écoute, dédiée à la prévention et au traitement de vos pathologies cardiaques.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:0522690025" className="btn-primary text-center flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" />
              Appeler maintenant
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="order-2 md:order-1"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 text-brand-dark">
            Dr Najoua Yamoul
            <span className="block text-brand-red text-lg mt-2 font-medium">Cardiologue Spécialiste</span>
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            Forte d'une expertise reconnue et d'une approche profondément humaine, le Dr Najoua Yamoul vous accueille dans son cabinet à Oulfa. Elle met son expérience au service de votre cœur, alliant technologies modernes et écoute attentive.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { icon: ShieldCheck, title: "Compétence", desc: "Expertise médicale de haut niveau" },
              { icon: Heart, title: "Approche Humaine", desc: "À l'écoute de chaque patient" },
              { icon: Activity, title: "Expérience", desc: "Des années de pratique clinique" },
              { icon: Stethoscope, title: "Modernité", desc: "Équipements de diagnostic récents" }
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-brand-red/10 flex items-center justify-center text-brand-red">
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-dark">{item.title}</h4>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="order-1 md:order-2 relative"
        >
          <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71f153678f?auto=format&fit=crop&q=80&w=800" 
              alt="Doctor at work" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-brand-red p-8 rounded-3xl text-white shadow-2xl hidden lg:block">
            <p className="text-4xl font-bold mb-1">15+</p>
            <p className="text-sm font-medium opacity-80 uppercase tracking-widest">Années d'Expérience</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Consultation cardiologique",
      desc: "Examen complet pour évaluer votre santé cardiovasculaire et répondre à vos symptômes.",
      icon: Stethoscope
    },
    {
      title: "ECG (Électrocardiogramme)",
      desc: "Enregistrement de l'activité électrique du cœur pour détecter d'éventuelles anomalies.",
      icon: Activity
    },
    {
      title: "Suivi cardiaque",
      desc: "Accompagnement personnalisé pour les patients souffrant de pathologies chroniques.",
      icon: Heart
    },
    {
      title: "Prévention et diagnostic",
      desc: "Dépistage précoce des facteurs de risque pour prévenir les accidents cardiaques.",
      icon: ShieldCheck
    }
  ];

  return (
    <section id="services" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Nos Services Spécialisés</h2>
          <p className="text-gray-500">Une gamme complète de soins cardiologiques pour assurer la longévité de votre cœur.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand-red/5 flex items-center justify-center text-brand-red mb-6 group-hover:bg-brand-red group-hover:text-white transition-colors duration-300">
                <service.icon className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-xl mb-3 text-brand-dark">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Reviews = () => {
  const reviews = [
    { text: "Médecin très compétente et à l'écoute", author: "Meryem B." },
    { text: "Excellente docteur, très professionnelle", author: "Ahmed K." },
    { text: "Je recommande vivement", author: "Salma T." }
  ];

  return (
    <section id="reviews" className="section-padding bg-brand-dark text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Ce que disent nos patients</h2>
          <div className="flex justify-center gap-1">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 text-brand-red fill-current" />)}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-brand-red fill-current" />)}
              </div>
              <p className="text-lg italic mb-6 opacity-90">"{review.text}"</p>
              <p className="font-bold text-brand-red">— {review.author}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-8">Nous Contacter</h2>
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-brand-red/10 flex items-center justify-center text-brand-red flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Adresse</h4>
                  <p className="text-gray-500">Oulfa, Casablanca, Maroc</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-brand-red/10 flex items-center justify-center text-brand-red flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Téléphone</h4>
                  <p className="text-gray-500">0522690025</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <a href="tel:0522690025" className="btn-primary flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Appeler maintenant
              </a>
              <a href="https://wa.me/212522690025" target="_blank" rel="noopener noreferrer" className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-full transition-all flex items-center gap-2 shadow-lg hover:shadow-green-500/30">
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="rounded-[2.5rem] overflow-hidden shadow-2xl h-[400px] border-4 border-white">
            <iframe 
              src="https://www.google.com/maps?q=33.5426234,-7.6777679&z=17&output=embed"
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="font-display font-bold text-2xl tracking-tight">
                Cabinet Yamoul
              </span>
            </div>
            <p className="text-white/60 max-w-sm leading-relaxed mb-8">
              Votre partenaire de confiance pour une santé cardiaque optimale à Casablanca. Expertise, modernité et humanité au service de votre cœur.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Liens Rapides</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#home" className="hover:text-brand-red transition-colors">Accueil</a></li>
              <li><a href="#about" className="hover:text-brand-red transition-colors">À Propos</a></li>
              <li><a href="#services" className="hover:text-brand-red transition-colors">Services</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-white/60">
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-brand-red" />
                Oulfa, Casablanca
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-red" />
                0522690025
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-brand-red" />
                Lun - Ven: 09:00 - 18:00
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-white/40 text-sm">
          <p>© {new Date().getFullYear()} Cabinet de Cardiologie Oulfa – Dr Najoua Yamoul. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
