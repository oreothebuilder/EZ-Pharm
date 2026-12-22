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
    <div className="bg-[#FAFBF9] min-h-[82vh] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="rounded-3xl bg-[#0F2922] text-white p-6 sm:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              Counter Desk &amp; Directions
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold">
              Contact {pharmacy.shortName}
            </h1>
            <p className="text-emerald-100/80 text-sm sm:text-base">
              Reach our registered pharmacists for medicine availability confirmation, cold-chain
              pickup preparation, or regulatory verification.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={pharmacy.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#0F2922] text-xs font-bold hover:bg-emerald-50 transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-emerald-700" />
              {pharmacy.phone}
            </a>
            <a
              href={`https://wa.me/${pharmacy.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Desk
            </a>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left: Details & Map */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-3xl bg-white border border-emerald-950/10 p-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <div className="font-display font-bold text-base text-[#0F2922]">
                    Licensed Pharmacy Address
                  </div>
                  <p className="text-sm text-slate-600 mt-1">
                    {pharmacy.addressLine1}
                    <br />
                    {pharmacy.addressLine2}
                    <br />
                    {pharmacy.city}, {pharmacy.state} – {pharmacy.pincode}
                  </p>
                  <p className="text-xs text-emerald-700 font-semibold mt-1">{pharmacy.landmark}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-slate-100">
                <Navigation className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <div className="font-display font-bold text-sm text-[#0F2922]">Directions</div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {pharmacy.directions}
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100 text-xs">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#0F2922]">Opening &amp; Closing Hours</div>
                    <div className="text-slate-600 mt-0.5">{pharmacy.weekdayHours}</div>
                    <div className="text-slate-600">{pharmacy.sundayHours}</div>
                    <div className="text-emerald-700 font-medium mt-0.5">
                      {pharmacy.emergencyHoursNote}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#0F2922]">Phone &amp; Email</div>
                    <div className="text-slate-600 mt-0.5">{pharmacy.phone}</div>
                    <div className="text-slate-600">{pharmacy.email}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map */}
            <div className="rounded-3xl bg-white border border-emerald-950/10 overflow-hidden shadow-sm">
              <div className="px-5 py-3.5 bg-[#F1F6F4] border-b border-emerald-950/10 flex items-center justify-between">
                <span className="text-xs font-bold text-[#0F2922]">Google Maps Location</span>
                <a
                  href={pharmacy.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline"
                >
                  Open in Maps <ExternalLink className="w-3.5 h-3.5" />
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

          {/* Right: General Enquiry Form */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-white border border-emerald-950/10 p-6 sm:p-8 shadow-sm">
              <h2 className="font-display text-2xl font-bold text-[#0F2922]">
                Send a General Enquiry
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Ask about medicine stock availability, cold-chain storage, or counter timings.
                (For prescription dispensing, please visit our counter with your valid Rx.)
              </p>

              {submitted && (
                <div className="mt-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-2.5 text-xs text-emerald-900 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  Enquiry recorded! Our duty pharmacist will respond shortly.
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2922] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rakesh Srivastava"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F1F6F4] border border-emerald-950/10 text-sm focus:bg-white focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2922] mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F1F6F4] border border-emerald-950/10 text-sm focus:bg-white focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2922] mb-1.5">
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.in"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F1F6F4] border border-emerald-950/10 text-sm focus:bg-white focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F2922] mb-1.5">
                      Enquiry Topic
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F1F6F4] border border-emerald-950/10 text-sm focus:bg-white focus:border-emerald-600 focus:outline-none"
                    >
                      <option>Medicine Availability &amp; PTR/PTC Check</option>
                      <option>2°C–8°C Cold-Chain Insulin / Injection</option>
                      <option>Pharmacist Counselling Request</option>
                      <option>Licence / Regulatory Verification</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F2922] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Mention medicine name, strength, or your question..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F1F6F4] border border-emerald-950/10 text-sm focus:bg-white focus:border-emerald-600 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0F2922] hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer"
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
