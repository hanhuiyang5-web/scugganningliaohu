import React, { useState } from 'react';
import { FaSearch, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    // 修改：背景改成 bg-modern-bg (亚麻色)，去掉深重阴影，改用轻微的 shadow-sm
    <nav className="bg-modern-bg shadow-sm sticky top-0 z-50 border-b border-modern-rose/10">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo: 玫瑰色文字 + 玫瑰色圆圈 */}
        <div className="text-2xl font-bold text-modern-rose flex items-center gap-2">
          <div className="w-10 h-10 bg-modern-rose rounded-full flex items-center justify-center text-white text-xs">Logo</div>
          <span>SHC Modern</span>
        </div>

        {/* 菜单: 文字深灰，悬停变玫瑰色 */}
        <div className="hidden md:flex gap-6 text-sm font-semibold text-gray-600 uppercase tracking-wide">
          {['Home', 'About SHC', 'Live Well', 'Resources', 'Contact'].map((item) => (
            <a key={item} href="#" className="hover:text-modern-rose transition-colors border-b-2 border-transparent hover:border-modern-rose pb-1">
              {item}
            </a>
          ))}
        </div>

        <div className="flex gap-4 items-center">
          <FaSearch className="text-gray-400 cursor-pointer hover:text-modern-rose" />
          <button className="md:hidden text-gray-700 text-xl" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* 移动端菜单背景也改一下 */}
      {isOpen && (
        <div className="md:hidden bg-modern-bg border-t border-modern-rose/20">
          {['Home', 'About SHC', 'Live Well', 'Resources', 'Contact'].map((item) => (
            <a key={item} href="#" className="block py-3 px-4 border-b border-modern-rose/10 text-gray-700 hover:text-modern-rose">
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;