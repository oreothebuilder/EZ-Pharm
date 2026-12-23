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
  const [subject, setSubject] = useState('Medicine Availability & PTR/PTC Check');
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
    <div className="bg-[#FAF8F4] min-h-[82vh] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="rounded-2xl bg-[#182426] text-[#FAF8F4] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Prayagraj Store &amp; Directions
            </div>
            <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold">
              Contact {pharmacy.shortName}
            </h1>
            <p className="text-stone-300 text-sm sm:text-base">
              Call, WhatsApp, or visit our Civil Lines counter for genuine medicines and
              registered pharmacist consultation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={pharmacy.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white text-[#182426] text-xs font-bold"
            >
              <PhoneCall className="w-4 h-4 text-[#0F766E]" />
              {pharmacy.phone}
            </a>
            <a
              href={`https://wa.me/${pharmacy.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0F766E] hover:bg-teal-600 text-white text-xs font-bold"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Store
            </a>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-2xl bg-white border border-stone-300 p-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
                <div>
                  <div className="font-serif-editorial font-bold text-base">
                    Licensed Pharmacy Address
                  </div>
                  <p className="text-sm text-stone-600 mt-1">
                    {pharmacy.addressLine1}
                    <br />
                    {pharmacy.addressLine2}
                    <br />
                    {pharmacy.city}, {pharmacy.state} – {pharmacy.pincode}
                  </p>
                  <p className="text-xs text-amber-800 font-semibold mt-1">{pharmacy.landmark}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-stone-200">
                <Navigation className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
                <div>
                  <div className="font-serif-editorial font-bold text-sm">Directions</div>
                  <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                    {pharmacy.directions}
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-3 border-t border-stone-200 text-xs">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold">Opening &amp; Closing Hours</div>
                    <div className="text-stone-600 mt-0.5">{pharmacy.weekdayHours}</div>
                    <div className="text-stone-600">{pharmacy.sundayHours}</div>
                    <div className="text-[#0F766E] font-medium mt-0.5">
                      {pharmacy.emergencyHoursNote}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold">Phone &amp; Email</div>
                    <div className="text-stone-600 mt-0.5">{pharmacy.phone}</div>
                    <div className="text-stone-600">{pharmacy.email}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-stone-300 overflow-hidden shadow-sm">
              <div className="px-5 py-3.5 bg-[#F1EDE4] border-b border-stone-300 flex items-center justify-between">
                <span className="text-xs font-bold">Google Maps Location</span>
                <a
                  href={pharmacy.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline"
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
            <div className="rounded-2xl bg-white border border-stone-300 p-6 sm:p-8 shadow-sm">
              <h2 className="font-serif-editorial text-2xl font-bold">General Enquiry Form</h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">
                Enquire about medicine availability, insulin cold-chain stock, or pharmacist hours.
              </p>

              {submitted && (
                <div className="mt-4 p-4 rounded-xl bg-teal-50 border border-teal-200 flex items-center gap-2.5 text-xs text-teal-900 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0" />
                  Enquiry recorded! Our pharmacist will respond shortly.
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
                      placeholder="e.g. Arvind Mishra"
                      className="w-full px-4 py-2.5 rounded-lg bg-[#FAF8F4] border border-stone-300 text-sm focus:bg-white focus:border-[#0F766E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 94XXX XXXXX"
                      className="w-full px-4 py-2.5 rounded-lg bg-[#FAF8F4] border border-stone-300 text-sm focus:bg-white focus:border-[#0F766E] focus:outline-none"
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
                      className="w-full px-4 py-2.5 rounded-lg bg-[#FAF8F4] border border-stone-300 text-sm focus:bg-white focus:border-[#0F766E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Topic</label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#FAF8F4] border border-stone-300 text-sm focus:bg-white focus:border-[#0F766E] focus:outline-none"
                    >
                      <option>Medicine Availability &amp; PTR/PTC Check</option>
                      <option>2°C–8°C Cold-Chain Insulin</option>
                      <option>Pharmacist Consultation</option>
                      <option>Licence &amp; Store Details Enquiry</option>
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
                    placeholder="Mention medicine name, strength, or question..."
                    className="w-full px-4 py-2.5 rounded-lg bg-[#FAF8F4] border border-stone-300 text-sm focus:bg-white focus:border-[#0F766E] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#182426] hover:bg-[#0F766E] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Send Enquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
