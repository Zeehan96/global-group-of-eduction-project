'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'What is Global Group of Education?',
    a: 'In this era of educational competition, the Global Group of Education brings you the finest consultants to help you achieve your desired degree from one of the best institutes in the UK and the world top ranked universities. Our consultants are co-operative and excel at their work.',
  },
  {
    q: 'Is GGE\'s consultation service free?',
    a: 'Yes. GGE offers 100% free initial consultation to all students. Our counsellors will assess your academic profile, discuss your study goals and recommend the most suitable universities and courses without any charge.',
  },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="border border-gray-200 rounded-lg cursor-pointer"
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-center justify-between px-6 py-5">
        <h3 className="text-sm font-bold text-[#0b1a37]">{q}</h3>
        <ChevronDown
          size={18}
          className="flex-shrink-0 text-gray-400 transition-transform duration-300"
          style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
        />
      </div>
      {open && (
        <div className="px-6 pb-5">
          <p className="text-sm leading-relaxed" style={{ color: '#212529' }}>{a}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQPage() {
  return (
    <div className="bg-white min-h-screen">

      {/* Header */}
      <section className="pt-16 pb-10 text-center">
        <h1 className="text-4xl font-bold text-[#0b1a37]">
          Frequently Asked <span className="text-[#fbaf1b]">Questions</span>
        </h1>
      
      </section>

      {/* FAQ List */}
      <section className="pb-20">
        <div className="max-w-[780px] mx-auto px-6 flex flex-col gap-3">
          {faqs.map((f, i) => (
            <FAQItem key={i} q={f.q} a={f.a} />
          ))}
        </div>
      </section>

    </div>
  );
}
