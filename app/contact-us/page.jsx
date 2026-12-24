'use client';

import React, { useState, useEffect } from 'react';
import { Phone, Mail, Send, CheckCircle, PhoneCall } from 'lucide-react';

function useWhatsAppNumber() {
  const [waNumber, setWaNumber] = useState('447586589659');
  useEffect(() => {
    fetch('https://ip-api.com/json/?fields=countryCode')
      .then(r => r.json())
      .then(data => {
        if (data.countryCode === 'PK') {
          setWaNumber('923010053333');
        } else {
          setWaNumber('447586589659');
        }
      })
      .catch(() => {});
  }, []);
  return waNumber;
}

function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    const subject = encodeURIComponent(formData.subject || 'New Enquiry - Global Group of Education');
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:london@globalgroupofeducation.com?subject=${subject}&body=${body}`;
    setTimeout(() => {
      setSent(true);
      setLoading(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setSent(false), 5000);
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {sent && (
        <div className="flex items-center gap-3 bg-green-50 border border-green-200 text-green-700 rounded-lg px-4 py-3 text-sm font-semibold">
          <CheckCircle size={18} /> Message sent successfully! We will get back to you shortly.
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
          <input type="text" required placeholder="Your full name"
            value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-gray-100 border border-gray-200 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#162544]" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
          <input type="email" required placeholder="your@email.com"
            value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })}
            className="w-full bg-gray-100 border border-gray-200 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#162544]" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Phone Number</label>
          <input type="tel" required placeholder="Enter phone number"
            value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })}
            className="w-full bg-gray-100 border border-gray-200 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#162544]" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Subject</label>
          <input type="text" required placeholder="How can we help?"
            value={formData.subject} onChange={e => setFormData({ ...formData, subject: e.target.value })}
            className="w-full bg-gray-100 border border-gray-200 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#162544]" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">Message</label>
        <textarea rows={5} required placeholder="Write your message here..."
          value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })}
          className="w-full bg-gray-100 border border-gray-200 rounded-md px-4 py-3 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#162544] resize-none" />
      </div>
      <div>
        <button type="submit" disabled={loading}
          className="inline-flex items-center gap-2 bg-[#162544] hover:bg-[#fbaf1b] hover:text-[#162544] hover:border-[#fbaf1b] text-white font-medium text-sm px-6 py-3 rounded-md border border-[#162544] transition-all duration-300 disabled:opacity-60">
          {loading ? 'Sending...' : <><span>Send Message</span><Send size={14} /></>}
        </button>
      </div>
    </form>
  );
}

export default function ContactUsPage() {
  const waNumber = useWhatsAppNumber();
  return (
    <div>
      {/* Banner */}
      <div className="relative text-white overflow-hidden" style={{ minHeight: '480px' }}>
        <div className="absolute inset-0 z-0">
          <img src="/assets/images/contact-us-page-image.jpg" alt="Contact Us"
            className="w-full h-full object-cover object-top" />
          <div className="absolute inset-0" style={{ background: 'rgba(8,15,36,0.40)' }}></div>
        </div>
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-10 flex flex-col items-center justify-end pb-16" style={{ minHeight: '480px' }}>
          <h1 className="text-white" style={{ fontSize: '44px', lineHeight: '54px', fontWeight: '700' }}>Contact Us</h1>
        </div>
      </div>

      <section className="bg-gray-50 py-10">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 flex flex-col gap-8">

          {/* Contact Form */}
          <div className="bg-white rounded-xl border border-[#fbaf1b]/30 shadow-sm px-8 py-8">
            <span className="inline-flex items-center text-[#b87c00] text-[11px] font-semibold tracking-widest uppercase px-3 py-1 rounded-md mb-3" style={{ backgroundColor: 'rgba(251,175,27,0.08)' }}>
              Send Us a Message
            </span>
            <h2 className="text-2xl font-bold text-[#0b1a37] mb-6">Contact With Us</h2>
            <ContactForm />

            {/* Request A Call bar */}
            <div className="mt-6 flex items-center justify-center">
              <div className="flex flex-col sm:flex-row items-center justify-between border border-[#102771] py-3 px-4 w-full" style={{ backgroundColor: '#f7f7f7' }}>
                <p className="text-gray-600 text-sm font-medium text-center sm:text-left mb-3 sm:mb-0">We provide full guidance to our students globally</p>
                <div className="flex items-center flex-shrink-0">
                  <span className="hidden sm:inline text-[#0b1a37] font-bold text-sm whitespace-nowrap mx-8">Request A Call</span>
                  <a href="tel:+447586589659"
                    className="flex items-center px-6 py-2 gap-3 transition-all duration-300 overflow-visible"
                    style={{ backgroundColor: '#162544' }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = '#fbaf1b'}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = '#162544'}>
                    <div className="flex items-center justify-center rounded-full bg-white flex-shrink-0 -ml-11"
                      style={{ width: '54px', height: '54px', boxShadow: '0 0 20px 0 rgba(0,0,0,0.1)' }}>
                      <Phone size={20} color="#162544" fill="#162544" />
                    </div>
                    <span className="text-white font-bold whitespace-nowrap"
                      style={{ fontSize: '16px', lineHeight: '1' }}>
                      +44 7586 589659
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Office Maps */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* UK Office — LEFT */}
            <div className="bg-white rounded-xl border border-[#fbaf1b]/30 shadow-sm overflow-hidden">
              <div className="px-6 py-5 border-b border-gray-100">
                <span className="inline-flex items-center text-[#b87c00] text-[11px] font-semibold tracking-widest uppercase px-3 py-1 rounded-md mb-3" style={{ backgroundColor: 'rgba(251,175,27,0.08)' }}>
                  United Kingdom
                </span>
                <h3 className="text-lg font-bold text-[#0b1a37] mb-2">UK Office</h3>
                <p className="text-sm text-gray-600 mb-3">126 E Ferry Rd, Canary Wharf Estate, London E14 9FP, United Kingdom.</p>
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                  <Mail size={13} className="text-[#fbaf1b]" />
                  <a href="mailto:london@globalgroupofeducation.com" className="hover:text-[#fbaf1b] transition-colors">london@globalgroupofeducation.com</a>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone size={13} className="text-[#fbaf1b]" />
                  <a href="tel:+447586589659" className="hover:text-[#fbaf1b] transition-colors">+44 7586 589659</a>
                  <span className="text-gray-400">|</span>
                  <a href="tel:+447929348692" className="hover:text-[#fbaf1b] transition-colors">+44 7929 348692</a>
                </div>
              </div>
              <div className="h-72">
                <iframe
                  src="https://maps.google.com/maps?q=126+E+Ferry+Rd,+Canary+Wharf+Estate,+London+E14+9FP,+United+Kingdom&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade" title="UK Office" />
              </div>
            </div>

            {/* Pakistan Office — RIGHT */}
            <div className="bg-white rounded-xl border border-[#fbaf1b]/30 shadow-sm overflow-hidden">
              <div className="px-6 py-5 border-b border-gray-100">
                <span className="inline-flex items-center text-[#b87c00] text-[11px] font-semibold tracking-widest uppercase px-3 py-1 rounded-md mb-3" style={{ backgroundColor: 'rgba(251,175,27,0.08)' }}>
                  Pakistan
                </span>
                <h3 className="text-lg font-bold text-[#0b1a37] mb-2">Pakistan Office</h3>
                <p className="text-sm text-gray-600 mb-3">Building No 278, High Street, Sahiwal, Punjab, Pakistan.</p>
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                  <Mail size={13} className="text-[#fbaf1b]" />
                  <a href="mailto:pakistan@globalgroupofeducation.com" className="hover:text-[#fbaf1b] transition-colors">pakistan@globalgroupofeducation.com</a>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone size={13} className="text-[#fbaf1b]" />
                  <a href="tel:+923010053333" className="hover:text-[#fbaf1b] transition-colors">+92 301 0053333</a>
                  <span className="text-gray-400">|</span>
                  <a href="tel:+92404515433" className="hover:text-[#fbaf1b] transition-colors">+92 404 515433</a>
                </div>
              </div>
              <div className="h-72">
                <iframe
                  src="https://maps.google.com/maps?q=Sahiwal,Punjab,Pakistan&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade" title="Pakistan Office" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <div className="whatsapp-float-wrap">
        <a
          href={`https://api.whatsapp.com/send/?phone=${waNumber}&text=Hello%2C%20I%20would%20like%20a%20free%20consultation&type=phone_number&app_absent=0`}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-float"
        >
          <span className="wa-ripple wa-ripple-1"></span>
          <span className="wa-ripple wa-ripple-2"></span>
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 48 48" fill="white">
            <path d="M24 4C13 4 4 13 4 24c0 3.6 1 7 2.7 10L4 44l10.3-2.7C17.1 43 20.5 44 24 44c11 0 20-9 20-20S35 4 24 4zm0 36c-3.1 0-6.1-.8-8.7-2.4l-.6-.4-6.1 1.6 1.6-5.9-.4-.6C8.8 30.1 8 27.1 8 24 8 15.2 15.2 8 24 8s16 7.2 16 16-7.2 16-16 16zm8.7-11.8c-.5-.2-2.8-1.4-3.2-1.5-.4-.2-.7-.2-1 .2-.3.4-1.2 1.5-1.4 1.8-.3.3-.5.3-1 .1-.5-.2-2-.7-3.8-2.3-1.4-1.2-2.3-2.8-2.6-3.2-.3-.5 0-.7.2-1 .2-.2.5-.5.7-.8.2-.3.3-.5.4-.8.2-.3 0-.6-.1-.8-.1-.2-1-2.5-1.4-3.4-.4-.9-.7-.8-1-.8h-.8c-.3 0-.8.1-1.2.6-.4.5-1.6 1.6-1.6 3.8s1.7 4.4 1.9 4.7c.2.3 3.3 5.1 8 7.1 1.1.5 2 .8 2.7 1 1.1.3 2.2.3 3 .2.9-.1 2.8-1.1 3.2-2.2.4-1.1.4-2 .3-2.2-.2-.2-.5-.3-1-.5z"/>
          </svg>
        </a>
        <span className="whatsapp-tooltip">Free Consultation</span>
      </div>

    </div>
  );
}
