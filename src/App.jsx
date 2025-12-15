import React from 'react';
// 引入所有拆分出去的组件
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RoleNav from './components/RoleNav';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white text-gray-800">
      {/* 这里的结构一目了然，这就是 React 的魅力 */}
      <TopBar />
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <RoleNav />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;