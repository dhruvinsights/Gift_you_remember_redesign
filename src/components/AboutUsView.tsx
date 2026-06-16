import React, { useState } from 'react';
import { Mail, Phone, Clock, MapPin, Sparkles, Send, ShieldCheck, RefreshCw, Truck } from 'lucide-react';
import { supportContact } from '../data';

export default function AboutUsView() {
  const [activeTab, setActiveTab] = useState<'STORY' | 'SHIPPING' | 'REFUND' | 'TERMS' | 'FAQS'>('STORY');
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactForm.name && contactForm.email && contactForm.message) {
      setSubmitted(true);
      setTimeout(() => {
        setContactForm({ name: '', email: '', subject: '', message: '' });
        setSubmitted(false);
      }, 4000);
    }
  };

  const tabs: { id: 'STORY' | 'SHIPPING' | 'REFUND' | 'TERMS' | 'FAQS'; label: string }[] = [
    { id: 'STORY', label: 'Our Story' },
    { id: 'FAQS', label: 'FAQS & Help' },
    { id: 'SHIPPING', label: 'Shipping Policy' },
    { id: 'REFUND', label: 'Refund Policy' },
    { id: 'TERMS', label: 'Terms of Service' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:px-8" id="about-us-page">
      
      {/* Visual Header */}
      <div className="relative rounded-2xl bg-brand-soft-pink/30 p-8 md:p-12 mb-12 overflow-hidden border border-brand-pink/20" id="about-header">
        <div className="absolute right-0 bottom-0 w-80 h-80 bg-white/40 rounded-full filter blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-brand-pink/20 text-brand-dark px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-brand-gold animate-spin-slow" />
            <span>Artisans based in Brooklyn, NY</span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-extrabold text-brand-dark tracking-tight">
            Gifts <span className="text-brand-gold">You Remember</span>
          </h1>
          <p className="text-xs md:text-sm text-gray-550 leading-relaxed font-semibold">
            We believe that a gift shouldn't just be an item—it should be a tangible reflection of a pivotal memory. That's why we pair meticulously quality-checked white gold jewelry with individualized, high-sentiment message cards from sons, daughters, fathers, and partners. 
          </p>
        </div>
      </div>

      {/* Grid Layout containing Tabs on left, Contact on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12" id="about-main-layout">
        
        {/* Left Side Content & Tabs */}
        <div className="lg:col-span-7 space-y-8" id="about-tabs-container">
          
          {/* Tabs Navigation */}
          <div className="flex flex-wrap gap-2 border-b border-gray-150 pb-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-xs font-bold tracking-wider uppercase py-2.5 px-4 rounded-lg transition duration-200 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-brand-pink text-white shadow-sm'
                    : 'text-gray-500 hover:text-brand-gold hover:bg-gray-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Active Tab Panel Body */}
          <div className="space-y-6 text-[#2D2D2D] leading-relaxed animate-in fade-in duration-300" id="active-tab-panel">
            
            {activeTab === 'STORY' && (
              <div className="space-y-6" id="story-content">
                <div className="space-y-3">
                  <h2 className="font-display text-xl font-bold">Unlocking A Lifetime Memory</h2>
                  <p className="text-xs text-gray-550 font-semibold font-sans">
                    Founded with a passion for beautiful jewelry and emotional connection, <strong className="text-brand-dark">Gifts You Remember</strong> creates premium keepsake assemblies. Standard jewelry stores offer nice pieces, but they lack the words. Cards in paper envelopes offer nice words, but they are easily lost. We unite the two—placing high-quality necklaces directly inside customized jewelry drawers adjacent to heart-melting statements.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 py-4" id="story-metrics">
                  <div className="p-4 bg-brand-cream rounded-xl border border-gray-100 text-center">
                    <span className="block text-xl font-bold text-brand-gold font-display">15,000+</span>
                    <span className="text-[9px] uppercase tracking-wider font-bold text-gray-400">Happy Moms & Wives</span>
                  </div>
                  <div className="p-4 bg-brand-soft-pink/30 rounded-xl border border-brand-pink/20 text-center">
                    <span className="block text-xl font-bold text-brand-pink font-display">100%</span>
                    <span className="text-[9px] uppercase tracking-wider font-bold text-gray-400">Hand-checked Checks</span>
                  </div>
                  <div className="p-4 bg-brand-cream rounded-xl border border-gray-100 text-center">
                    <span className="block text-xl font-bold text-brand-dark font-display font-sans">Fast</span>
                    <span className="text-[9px] uppercase tracking-wider font-bold text-gray-400">Brooklyn Fulfillment</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display text-base font-bold text-brand-dark">The Hand-Assembled Difference</h3>
                  <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                    Our team based in <strong>1161 Bedford Ave, Brooklyn, New York</strong> inspects each white gold and yellow gold piece. Our specialized print studio runs custom laser engraving on card sheets using crisp cardstock. We handcraft and test each solid wood LED-lit case drawer to make certain that the spotlight turns on exactly when opened.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'FAQS' && (
              <div className="space-y-5" id="faqs-content">
                {[
                  {
                    q: "Can I customize the greeting card text message?",
                    a: "Each keepsake item comes paired with an individual card text designed specifically for that relationship (Mom from Son, Wife from Husband, Daughter from Dad). We maintain pre-rendered text blocks which are optimized for perfect visual spacing. Standalone custom cards can be requested by emailing giftsyouremember@usa.com."
                  },
                  {
                    q: "What is the difference between Standard Box & Luxury Box?",
                    a: "Our Standard Box is a white cardboard customized gift box styled with beautiful floral graphics. The Luxury Box is handcrafted from solid mahogany timber, featuring a luxurious velvet interior lining and a built-in LED spotlight that automatically illuminates the metal upon opening."
                  },
                  {
                    q: "Will the jewelry rust or cause skin allergies?",
                    a: "Absolutely not. We use hypoallergenic metals of the highest quality—comprising surgical-grade stainless, 14K White Gold plating, or 18K Yellow Gold cladding. They contain zero nickel or lead, meaning they won't trigger reactions or greenskin even under prolonged wear."
                  },
                  {
                    q: "Do you ship internationally?",
                    a: "Yes! While we offer free standard shipping for all USA & Canada orders, we also ship directly to the UK, EU, Australia, and New Zealand. Tracked USPS shipping numbers are emailed instantly once processed."
                  }
                ].map((faq, idx) => (
                  <div key={idx} className="p-4 bg-white border border-gray-101 rounded-xl space-y-1.5 shadow-2xs">
                    <h4 className="text-xs font-bold text-brand-dark flex items-center gap-1.5 uppercase tracking-wide font-display">
                      <span className="text-brand-gold">Q:</span>
                      <span>{faq.q}</span>
                    </h4>
                    <p className="text-xs text-gray-550 leading-relaxed font-semibold pl-4">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'SHIPPING' && (
              <div className="space-y-6" id="shipping-content">
                <div className="flex gap-4 p-4 bg-brand-cream border border-gray-100 rounded-xl">
                  <Truck className="w-8 h-8 text-brand-gold flex-shrink-0" />
                  <div className="space-y-1.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-brand-dark font-display">USA & Canada Delivery Schedule</h3>
                    <p className="text-xs text-gray-550 font-semibold leading-relaxed">
                      All orders are hand-checked and custom packed. Due to this processing, please allow <strong>2 - 5 business days</strong> for orders to ship. Shipping is completely free to all USA & CAN addresses.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs uppercase tracking-widest font-bold text-brand-gold font-display">Delivery Times Once Shipped</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="shipping-routes">
                    {[
                      { route: "United States (USA)", standard: "2 - 5 Business Days", expedited: "1 - 3 Business Days" },
                      { route: "Canada (CAN)", standard: "5 - 10 Business Days", expedited: "5 - 10 Business Days" },
                      { route: "UK & European Union (EU)", standard: "3 - 7 Business Days", expedited: "Available upon quote" },
                      { route: "Australia & New Zealand", standard: "8 - 20 Business Days", expedited: "Available upon quote" }
                    ].map((ship, idx) => (
                      <div key={idx} className="p-3 bg-brand-soft-pink/20 border border-[#F5E6E8] rounded-lg text-xs space-y-1">
                        <span className="font-bold text-brand-dark block text-[11px] uppercase tracking-wider font-display">{ship.route}</span>
                        <p className="text-gray-500">Standard: <strong className="text-[#203040] font-bold">{ship.standard}</strong></p>
                        <p className="text-gray-400">Expedited: <span className="font-medium">{ship.expedited}</span></p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'REFUND' && (
              <div className="space-y-5" id="refund-content">
                <div className="flex gap-4 p-4 bg-brand-soft-pink/35 border border-brand-pink/30 rounded-xl">
                  <RefreshCw className="w-7 h-7 text-brand-pink flex-shrink-0 animate-spin-slow" />
                  <div className="space-y-1">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-brand-pink">30-Day Money-Back Guarantee</h3>
                    <p className="text-xs text-brand-dark leading-relaxed font-semibold">
                      Unused, unopened items retain eligibility for returns within 30 days of standard receipt. Please note that a <strong>30% restocking fee</strong> is calculated on returned keepsakes to cover manual hand-checking and discarded personalized card stock. 
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs uppercase tracking-widest font-bold text-brand-gold font-display">Return Policies Checklist</h4>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-550 font-semibold" id="refund-rules">
                    <li>We offer a 15-day simple exchange and return policy for damaged items during shipments.</li>
                    <li>For all returns, keepsakes must be dispatched in their original packaging, standard or solid luxury boxes.</li>
                    <li>Refund approvals are evaluated within 5 days of item receipt at our Brooklyn center.</li>
                    <li>Please coordinate all returns through our support mail <strong className="text-brand-dark font-bold">giftsyouremember@usa.com</strong> before shipping.</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'TERMS' && (
              <div className="space-y-4 text-xs text-gray-500 leading-relaxed font-semibold" id="terms-content">
                <h3 className="font-serif text-sm font-bold text-[#2c3e50] uppercase tracking-wide">Usage & Legal Terms</h3>
                <p>
                  Welcome to Gifts You Remember. By using this website (giftsyouremember@usa.com) and ordering keepsakes, you agree to comply with our Terms of Service.
                </p>
                <p>
                  All graphic designs, greeting cards, typography layout schemes, and product descriptions depicted on this catalog are intellectual properties of Gifts You Remember. Any unapproved imitation or layout reproduction is subject to trademark litigations.
                </p>
                <p>
                  Pricing fluctuations, sales indices, and metal upgrades remain subject to modifications without notices. We reserve standard rights to cancel any order representing invalid currency descriptions or fraudulent payment behaviors.
                </p>
              </div>
            )}

          </div>

        </div>

        {/* Right Side Support Contact Form */}
        <div className="lg:col-span-5 bg-brand-cream border border-gray-150/50 p-6 md:p-8 rounded-2xl space-y-6 shadow-3xs" id="about-contact-pane">
          <div className="space-y-1.5">
            <span className="text-[10px] uppercase font-bold text-brand-gold tracking-widest">Customer Support center</span>
            <h2 className="font-display text-xl font-bold text-brand-dark">Have a Question? Contact Us</h2>
            <p className="text-xs text-gray-400 font-semibold leading-relaxed">
              Fill out the form below. Our support agents respond within 12 - 24 hours Monday through Friday tracking lists.
            </p>
          </div>

          <form onSubmit={handleFormSubmit} className="space-y-4" id="support-form">
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Your Full Name</label>
              <input
                type="text"
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                className="w-full text-xs py-2.5 px-3 bg-white border border-gray-200 focus:outline-[#c5a880] text-gray-700 font-semibold rounded-lg shadow-3xs"
                placeholder="John Doe"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Your Email</label>
              <input
                type="email"
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                className="w-full text-xs py-2.5 px-3 bg-white border border-gray-200 focus:outline-[#c5a880] text-gray-700 font-semibold rounded-lg shadow-3xs"
                placeholder="john@example.com"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Subject</label>
              <input
                type="text"
                value={contactForm.subject}
                onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                className="w-full text-xs py-2.5 px-3 bg-white border border-gray-200 focus:outline-[#c5a880] text-gray-700 font-semibold rounded-lg shadow-3xs"
                placeholder="Order tracking query, custom text card..."
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Message Description</label>
              <textarea
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                rows={4}
                className="w-full text-xs py-2.5 px-3 bg-white border border-gray-200 focus:outline-[#c5a880] text-gray-700 font-semibold rounded-lg shadow-3xs resize-none"
                placeholder="Describe your inquiry with details..."
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-brand-pink hover:bg-brand-pink-hover text-white font-semibold text-xs tracking-widest uppercase py-3.5 px-5 rounded-lg transition duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              id="send-support-btn"
            >
              <span>Send Message</span>
              <Send className="w-3.5 h-3.5" />
            </button>

            {submitted && (
              <div className="bg-green-50 text-green-750 border border-green-200 p-3 rounded-lg text-xs leading-normal animate-pulse text-center font-bold">
                ✓ Message received successfully! Our support agents will write back soon at {contactForm.email}.
              </div>
            )}
          </form>

          {/* Quick Metrics details */}
          <div className="border-t border-gray-200/60 pt-6 space-y-3.5 text-xs text-gray-500 font-medium" id="quick-office-info">
            <p className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-brand-pink flex-shrink-0" />
              <span>Support Contact: <strong>{supportContact.phone}</strong></span>
            </p>
            <p className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-brand-pink flex-shrink-0" />
              <span>Support Email: <strong>{supportContact.email}</strong></span>
            </p>
            <p className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-brand-pink flex-shrink-0" />
              <span>Office Hours: <strong>{supportContact.hours}</strong></span>
            </p>
            <p className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-brand-pink mt-0.5 flex-shrink-0" />
              <span> Brooklyn Center: <br /><strong>{supportContact.address}</strong></span>
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
