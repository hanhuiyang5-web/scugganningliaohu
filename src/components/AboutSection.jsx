import React from 'react';

const AboutSection = () => (
  <section className="py-20 px-4">
    {/* 加一个白色容器，让文字更清晰 */}
    <div className="container mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-sm flex flex-col md:flex-row items-center gap-16">
      <div className="md:w-1/2">
        <div className="h-80 w-full bg-gray-200 rounded-xl overflow-hidden relative">
           <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80" alt="Hospital" className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity" />
        </div>
      </div>
      <div className="md:w-1/2">
        <h2 className="text-3xl font-bold text-modern-rose mb-6">
          About SHC
        </h2>
        <p className="text-gray-600 mb-6 leading-relaxed text-lg font-light">
          Established in 1995, the Singapore Hospice Council (SHC) acts as the collective voice of the palliative care community.
        </p>
        <button className="text-modern-rose font-bold border-b border-modern-rose hover:text-gray-600 hover:border-gray-600 pb-1 transition-colors">
          Read Our Story &rarr;
        </button>
      </div>
    </div>
  </section>
);

export default AboutSection;