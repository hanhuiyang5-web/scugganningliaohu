import React from 'react';
import heroBgImg from '../assets/manhuazhuye.png';
const Hero = () => (
  <div className="relative bg-gray-200 h-[500px] flex items-center justify-center text-center px-4 overflow-hidden">
    {/* 遮罩：暖灰色到玫瑰色的柔和渐变 */}
    <div className="absolute inset-0 bg-gradient-to-r from-gray-900/60 to-modern-rose/40 z-10"></div>

    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{backgroundImage: `url(${heroBgImg})`}}
    ></div>

    <div className="relative z-20 max-w-3xl text-white">
      {/* 字体可以用 serif 增加优雅感 */}
      <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-sm">
        Hospice Care Services
      </h1>
      <p className="text-lg md:text-xl mb-8 font-light opacity-95">
        Providing comfort, dignity and support.
      </p>
      {/* 按钮：玫瑰色背景 */}
      <button className="bg-modern-rose text-white hover:bg-white hover:text-modern-rose font-bold py-3 px-12 rounded-full transition-all hover:shadow-lg">
        Find Out More
      </button>
    </div>
  </div>
);

export default Hero;