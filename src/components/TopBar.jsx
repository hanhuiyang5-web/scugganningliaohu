import React from 'react';
import { FaFacebookF, FaInstagram } from 'react-icons/fa';

const TopBar = () => (
  <div className="bg-white text-modern-rose text-xs py-2 px-4 hidden md:flex justify-end items-center gap-4">
    <a href="#" className="hover:text-gray-200">SHC Capacity Dashboard</a>
    <span>|</span>
    <a href="#" className="hover:text-gray-200">Donation</a>
    <div className="flex gap-3 ml-4">
      <FaFacebookF className="cursor-pointer hover:text-gray-200" />
      <FaInstagram className="cursor-pointer hover:text-gray-200" />
    </div>
  </div>
);

export default TopBar;