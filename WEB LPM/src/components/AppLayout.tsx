import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Shield } from 'lucide-react';
import { HeroSection } from '@/components/lpm/HeroSection';
import { AboutSection } from '@/components/lpm/AboutSection';
import { OrganizationSection } from '@/components/lpm/OrganizationSection';
import { ProgramsSection } from '@/components/lpm/ProgramsSection';
import { NewsSection } from '@/components/lpm/NewsSection';
import { ContactSection } from '@/components/lpm/ContactSection';

const AppLayout: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const navItems = [
    { label: 'Beranda', id: 'hero' },
    { label: 'Tentang', id: 'about' },
    { label: 'Organisasi', id: 'organization' },
    { label: 'Program', id: 'programs' },
    { label: 'Berita', id: 'news' },
    { label: 'Kontak', id: 'contact' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-md z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-blue-600" />
              <div>
                <div className="font-bold text-gray-900">LPM UHN</div>
                <div className="text-xs text-gray-600">Pematangsiantar</div>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-6">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                Login Admin
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 animate-slide-in-top">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left py-2 text-gray-700 hover:text-blue-600 font-medium"
                >
                  {item.label}
                </button>
              ))}
              <Button size="sm" className="w-full mt-4 bg-blue-600 hover:bg-blue-700">
                Login Admin
              </Button>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-16">
        <div id="hero"><HeroSection /></div>
        <AboutSection />
        <OrganizationSection />
        <ProgramsSection />
        <NewsSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-8 h-8 text-yellow-400" />
                <div className="font-bold text-lg">LPM UHN</div>
              </div>
              <p className="text-gray-400 text-sm">
                Lembaga Penjaminan Mutu Universitas HKBP Nommensen Pematangsiantar
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Menu</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {navItems.map(item => (
                  <li key={item.id}>
                    <button onClick={() => scrollToSection(item.id)} className="hover:text-white transition-colors">
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Layanan</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Akreditasi</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pemantauan</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pengaduan</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Knowledge Base</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Kontak</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Jl. Sangnaualuh No.4</li>
                <li>Pematangsiantar, Sumut</li>
                <li>+62 622 22201</li>
                <li>lpm@uhn.ac.id</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 LPM Universitas HKBP Nommensen Pematangsiantar. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AppLayout;

