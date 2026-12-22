import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  PhoneCall,
  Send,
} from 'lucide-react';
import { CustomerEnquiry, PharmacyInfo } from '../types/pharmacy';

interface ContactPageProps {
  pharmacy: PharmacyInfo;
  onSubmitEnquiry: (enquiry: Omit<CustomerEnquiry, 'id' | 'createdAt' | 'status'>) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ pharmacy, onSubmitEnquiry }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('24×7 ICU / Retail Medicine Availability');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    onSubmitEnquiry({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    });
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F4F7FB] min-h-[82vh] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="rounded-3xl bg-[#0F172A] text-white p-6 sm:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-300">
              24×7 Noida Critical Care &amp; Retail Desk
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold">
              Contact {pharmacy.shortName}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base">
              Call or WhatsApp our 24×7 registered pharmacists for immediate ICU vial checks,
              cold-chain preparation, or store directions.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={pharmacy.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#0F172A] text-xs font-bold"
            >
              <PhoneCall className="w-4 h-4 text-blue-600" />
              {pharmacy.phone}
            </a>
            <a
              href={`https://wa.me/${pharmacy.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp 24×7
            </a>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-display font-bold text-base">Licensed Address</div>
                  <p className="text-sm text-slate-600 mt-1">
                    {pharmacy.addressLine1}
                    <br />
                    {pharmacy.addressLine2}
                    <br />
                    {pharmacy.city}, {pharmacy.state} – {pharmacy.pincode}
                  </p>
                  <p className="text-xs text-blue-600 font-semibold mt-1">{pharmacy.landmark}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-slate-100">
                <Navigation className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-display font-bold text-sm">Directions</div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {pharmacy.directions}
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100 text-xs">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold">Opening Hours</div>
                    <div className="text-slate-600 mt-0.5">{pharmacy.weekdayHours}</div>
                    <div className="text-slate-600">{pharmacy.sundayHours}</div>
                    <div className="text-emerald-700 font-medium mt-0.5">
                      {pharmacy.emergencyHoursNote}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold">Phone &amp; Email</div>
                    <div className="text-slate-600 mt-0.5">{pharmacy.phone}</div>
                    <div className="text-slate-600">{pharmacy.email}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-xs">
              <div className="px-5 py-3.5 bg-[#F4F7FB] border-b border-slate-200 flex items-center justify-between">
                <span className="text-xs font-bold">Google Maps Location</span>
                <a
                  href={pharmacy.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                >
                  Open Directions <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <iframe
                title={`${pharmacy.name} Google Maps`}
                src={pharmacy.googleMapsEmbedUrl}
                className="w-full h-72 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs">
              <h2 className="font-display text-2xl font-bold">24×7 General Enquiry</h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Verify stock availability, ICU injectable PTR/PTC rates, or cold-chain readiness.
              </p>

              {submitted && (
                <div className="mt-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-2.5 text-xs text-emerald-900 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  Enquiry logged! Our duty pharmacist will reply shortly.
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Gaurav Kapoor"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F4F7FB] border border-slate-200 text-sm focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F4F7FB] border border-slate-200 text-sm focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Email (Optional)</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.in"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F4F7FB] border border-slate-200 text-sm focus:bg-white focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Enquiry Topic</label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F4F7FB] border border-slate-200 text-sm focus:bg-white focus:border-blue-600 focus:outline-none"
                    >
                      <option>24×7 ICU / Retail Medicine Availability</option>
                      <option>Cold-Chain Biologic / Insulin Pickup</option>
                      <option>PTR / PTC Transparency Query</option>
                      <option>Regulatory / Licence Verification</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5">Message *</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Mention medicine name, strength, or ICU requirement..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F4F7FB] border border-slate-200 text-sm focus:bg-white focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Submit Enquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
