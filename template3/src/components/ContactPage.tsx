import React, { useState } from 'react';
import { motion } from 'framer-motion';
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
    <div className="bg-[#F8FAFC] min-h-[82vh] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="rounded-3xl bg-gradient-to-br from-[#0B1120] via-slate-900 to-indigo-950 text-white p-6 sm:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
              Varanasi Clinical Desk
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold">
              Contact {pharmacy.shortName}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base">
              Call or WhatsApp our registered pharmacists for stock availability, cold-chain
              pickup, or directions.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={pharmacy.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#0B1120] text-xs font-bold"
            >
              <PhoneCall className="w-4 h-4 text-indigo-600" />
              {pharmacy.phone}
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={`https://wa.me/${pharmacy.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 text-white text-xs font-bold"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Desk
            </motion.a>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-3xl bg-white border border-slate-200 p-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-display font-bold text-base text-[#0B1120]">
                    Licensed Address
                  </div>
                  <p className="text-sm text-slate-600 mt-1">
                    {pharmacy.addressLine1}
                    <br />
                    {pharmacy.addressLine2}
                    <br />
                    {pharmacy.city}, {pharmacy.state} – {pharmacy.pincode}
                  </p>
                  <p className="text-xs text-indigo-600 font-semibold mt-1">{pharmacy.landmark}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-slate-100">
                <Navigation className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-display font-bold text-sm text-[#0B1120]">Directions</div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {pharmacy.directions}
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100 text-xs">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#0B1120]">Opening Hours</div>
                    <div className="text-slate-600 mt-0.5">{pharmacy.weekdayHours}</div>
                    <div className="text-slate-600">{pharmacy.sundayHours}</div>
                    <div className="text-indigo-600 font-medium mt-0.5">
                      {pharmacy.emergencyHoursNote}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#0B1120]">Phone &amp; Email</div>
                    <div className="text-slate-600 mt-0.5">{pharmacy.phone}</div>
                    <div className="text-slate-600">{pharmacy.email}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm">
              <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <span className="text-xs font-bold text-[#0B1120]">Google Maps Location</span>
                <a
                  href={pharmacy.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline"
                >
                  Directions <ExternalLink className="w-3.5 h-3.5" />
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
            <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
              <h2 className="font-display text-2xl font-bold text-[#0B1120]">
                General Enquiry Form
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Verify stock availability or request pharmacist counselling prior to visiting.
              </p>

              {submitted && (
                <div className="mt-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-2.5 text-xs text-emerald-900 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  Enquiry submitted! Our pharmacist desk will respond shortly.
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0B1120] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Amitabh Tiwari"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B1120] mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 94XXX XXXXX"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0B1120] mb-1.5">
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.in"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B1120] mb-1.5">
                      Subject
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                    >
                      <option>Medicine Availability &amp; PTR/PTC Check</option>
                      <option>2°C–8°C Cold-Chain Insulin Pickup</option>
                      <option>Pharmacist Counselling</option>
                      <option>Regulatory / Licence Query</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0B1120] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Mention medicine name, strength, or your question..."
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-600 text-white text-sm font-semibold shadow-md cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Submit Enquiry
                </motion.button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
