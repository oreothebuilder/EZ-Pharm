import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { PharmacyInfo } from '../types/pharmacy';

interface ContactPageProps {
  pharmacy: PharmacyInfo;
  onSubmitEnquiry: (enquiry: {
    name: string;
    phone: string;
    email: string;
    subject: string;
    message: string;
  }) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ pharmacy, onSubmitEnquiry }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.message.trim()) return;
    onSubmitEnquiry(formData);
    setSubmitted(true);
    setFormData({ name: '', phone: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 6000);
  };

  const whatsappDirectUrl = `https://wa.me/${pharmacy.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${pharmacy.name}, I would like to enquire about medicine availability / store hours.`
  )}`;

  return (
    <section className="py-12 sm:py-16 bg-[#F5F9FC] min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0A2540] text-white rounded-[36px] p-6 sm:p-10 lg:p-12 shadow-2xl">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2DD4BF] mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#2DD4BF]" />
                  Contact Us
                </div>
                <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
                  Visit our store or reach our pharmacist desk.
                </h1>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 min-w-0">
                  <div className="flex items-center gap-2 text-[#2DD4BF] text-xs font-bold uppercase tracking-wider mb-1.5">
                    <Phone className="w-3.5 h-3.5" />
                    Phone Desk
                  </div>
                  <a href={pharmacy.phoneHref} className="font-semibold hover:underline">
                    {pharmacy.phone}
                  </a>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 min-w-0">
                  <div className="flex items-center gap-2 text-[#2DD4BF] text-xs font-bold uppercase tracking-wider mb-1.5">
                    <Mail className="w-3.5 h-3.5" />
                    Email Address
                  </div>
                  <a
                    href={`mailto:${pharmacy.email}`}
                    className="font-semibold hover:underline text-xs sm:text-sm break-words block"
                  >
                    {pharmacy.email}
                  </a>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 xl:col-span-2">
                  <div className="flex items-center gap-2 text-[#2DD4BF] text-xs font-bold uppercase tracking-wider mb-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    Pharmacy Address &amp; Directions
                  </div>
                  <p className="font-medium text-white">
                    {pharmacy.addressLine1}, {pharmacy.addressLine2}, {pharmacy.city},{' '}
                    {pharmacy.state} – {pharmacy.pincode}
                  </p>
                  <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                    <span className="text-[#2DD4BF] font-semibold">Landmark:</span>{' '}
                    {pharmacy.landmark}. {pharmacy.directions}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 xl:col-span-2">
                  <div className="flex items-center gap-2 text-[#2DD4BF] text-xs font-bold uppercase tracking-wider mb-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    Opening &amp; Closing Hours
                  </div>
                  <div className="text-white font-medium">{pharmacy.weekdayHours}</div>
                  <div className="text-slate-300 text-xs mt-0.5">{pharmacy.sundayHours}</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-semibold transition-colors shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Pharmacy
                </a>

                <a
                  href={pharmacy.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Navigation className="w-4 h-4 text-[#2DD4BF]" />
                  Get Directions on Google Maps
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#0F3154] h-56">
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 text-slate-300 text-xs pointer-events-none">
                  <MapPin className="w-6 h-6 text-[#2DD4BF] mb-1.5" />
                  <span className="font-semibold text-white">
                    {pharmacy.addressLine1}, {pharmacy.city}
                  </span>
                  <span className="text-slate-400 mt-0.5">{pharmacy.landmark}</span>
                </div>
                <iframe
                  title={`${pharmacy.name} Location Map`}
                  src={pharmacy.googleMapsEmbedUrl}
                  className="relative z-10 w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="lg:col-span-6 bg-white text-[#0A2540] rounded-3xl p-6 sm:p-8 shadow-xl">
              <h2 className="font-display text-2xl font-bold text-[#0A2540]">
                Send a General Enquiry
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Ask about medicine availability, cold-chain storage, medical devices, or store
                timings. Our pharmacist desk responds promptly.
              </p>

              {submitted ? (
                <div className="my-8 p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <div className="font-display font-bold text-lg text-[#0A2540]">
                    Enquiry Received
                  </div>
                  <p className="text-sm text-slate-600">
                    Thank you! Your enquiry has been logged with our pharmacy counter and will be
                    reviewed shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enq-name"
                        className="block text-xs font-semibold text-slate-600 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="enq-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Ananya Sharma"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200 text-sm focus:outline-none focus:border-[#0D9488]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="enq-phone"
                        className="block text-xs font-semibold text-slate-600 mb-1.5"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="enq-phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200 text-sm focus:outline-none focus:border-[#0D9488]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enq-email"
                        className="block text-xs font-semibold text-slate-600 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="enq-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@example.in"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200 text-sm focus:outline-none focus:border-[#0D9488]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="enq-subject"
                        className="block text-xs font-semibold text-slate-600 mb-1.5"
                      >
                        Enquiry Topic
                      </label>
                      <input
                        id="enq-subject"
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="Stock availability / General query"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200 text-sm focus:outline-none focus:border-[#0D9488]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enq-message"
                      className="block text-xs font-semibold text-slate-600 mb-1.5"
                    >
                      Message *
                    </label>
                    <textarea
                      id="enq-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your medicine enquiry or question here (do not share sensitive medical records online)..."
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F5F9FC] border border-slate-200 text-sm focus:outline-none focus:border-[#0D9488]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-[#0A2540] hover:bg-[#0D9488] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-md cursor-pointer"
                  >
                    <span>Submit Enquiry</span>
                    <span className="w-8 h-8 rounded-full bg-white text-[#0A2540] flex items-center justify-center">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
