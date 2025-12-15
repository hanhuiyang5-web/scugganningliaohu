import React from 'react';

const Footer = () => (
  <footer className="bg-modern-bg text-gray-400 py-12 mt-auto">
    <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
      <div>
        <h4 className="text-white font-bold mb-6 text-lg">Contact Us</h4>
        <p className="text-sm mb-2">Email: info@singaporehospice.org.sg</p>
      </div>
      <div>
        <h4 className="text-white font-bold mb-6 text-lg">Links</h4>
        <ul className="text-sm space-y-3">
          <li><a href="#" className="hover:text-modern-rose">FAQ</a></li>
          <li><a href="#" className="hover:text-modern-rose">Volunteer</a></li>
        </ul>
      </div>
      <div className="md:col-span-2">
        <h4 className="text-white font-bold mb-6 text-lg">Newsletter</h4>
        <div className="flex gap-2 max-w-md">
          <input type="email" placeholder="Email" className="p-3 rounded-lg w-full text-gray-800 bg-gray-100 focus:outline-none" />
          <button className="bg-modern-rose text-white px-6 rounded-lg font-bold hover:bg-white hover:text-modern-rose transition-colors">Join</button>
        </div>
      </div>
    </div>
    <div className="text-center text-xs mt-16 border-t border-gray-800 pt-8 opacity-50">
      &copy; 2025 Modern Clone Project.
    </div>
  </footer>
);

export default Footer;