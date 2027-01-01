'use client';

import { useState } from 'react';
import Icon, { type IconName } from '@/components/Icon';
import { useApp } from '@/context/AppContext';
import FadedAstrologyBg from '@/components/FadedAstrologyBg';

export default function ContactTab() {
  const { playTone, officeAddress, contactEmail, contactPhone } = useApp();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const onChange = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [key]: e.target.value }));

  const rawNum = contactPhone.replace(/\D/g, '');
  const waNum = rawNum.length === 10 ? `91${rawNum}` : rawNum;
  const waUrl = `https://wa.me/${waNum}?text=${encodeURIComponent(
`🙏 *Message from the website*

👤 *Name:* ${form.name}
📧 *Email:* ${form.email}

${form.message}`)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playTone(523.25, 'triangle', 0.2);
    window.open(waUrl, '_blank');
    setSubmitted(true);
  };

  const reset = () => {
    playTone(293.66, 'sine', 0.12);
    setSubmitted(false);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section className="py-16 md:py-24 px-4 bg-[#0a0818] text-white min-h-[85vh] relative overflow-hidden">
      <FadedAstrologyBg opacity={0.16} />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-12">
          <span className="eyebrow text-amber-300">Contact</span>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white leading-tight">Get In Touch</h1>
          <p className="text-purple-200/80 font-normal text-xs sm:text-sm max-w-lg mx-auto">
            Ask Garima Verma about a consultation, a crystal or an order.
          </p>
        </div>

        {/* White Card Wrapper */}
        <div className="bg-white border border-stone-100 rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12">

          {/* Left Column: Contact Details (Dark Purple Accent Pane) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#180e2e] via-[#1f123d] to-[#120924] p-8 sm:p-12 space-y-8 flex flex-col justify-between border-r border-purple-900/30 text-white relative">
            
            {/* Subtle glow inside pane */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-purple-600/20 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-4 relative z-10">
              <span className="eyebrow text-amber-300">Send a message</span>
              <h2 className="text-2xl sm:text-3xl font-serif text-white font-bold leading-tight">Write to us</h2>
              <p className="text-purple-200/80 text-xs font-normal leading-relaxed">
                Fill in the form and send it on WhatsApp, or call or email us.
              </p>
            </div>

            <div className="space-y-5 text-sm relative z-10">
              {[
                { icon: 'pin', label: 'Office Location', value: officeAddress },
                { icon: 'mail', label: 'Contact Email', value: contactEmail },
                { icon: 'phone', label: 'Phone Number', value: contactPhone },
              ].map(({ icon, label, value }) => (
                <div key={label} className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-200 text-base shadow-sm shrink-0">
                    <Icon name={icon as IconName} className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-sm block text-amber-300 font-medium">{label}</span>
                    <span className="font-semibold text-white">{value}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-sm text-purple-200/80 leading-relaxed font-normal border-t border-purple-800/40 pt-4 relative z-10">
              We usually reply within a day.
            </div>
          </div>

          {/* Right Column: White Card Form */}
          <div className="lg:col-span-7 p-8 sm:p-12 justify-center flex flex-col bg-white text-stone-900">
            {submitted ? (
              <div className="text-center py-8 space-y-4 max-w-sm mx-auto">
                <div className="w-16 h-16 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center mx-auto font-serif"><Icon name="check" className="w-8 h-8" /></div>
                <h3 className="text-xl font-serif text-stone-900 font-bold">One last step</h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  WhatsApp has opened with your message ready. Tap Send there and it will reach us.
                </p>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp w-full">Open WhatsApp again</a>
                <button onClick={reset} className="text-sm font-semibold text-purple-700 hover:underline">
                  Write a new message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="label">Your Full Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={onChange('name')}
                    placeholder="Enter your name"
                    className="field"
                    required
                  />
                </div>
                <div>
                  <label className="label">Your Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={onChange('email')}
                    placeholder="yourname@domain.com"
                    className="field"
                    required
                  />
                </div>
                <div>
                  <label className="label">Your Message</label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={onChange('message')}
                    placeholder="What would you like to ask?"
                    className="field"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-whatsapp w-full"
                >
                  Send on WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
