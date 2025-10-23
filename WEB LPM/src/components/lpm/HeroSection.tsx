import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, Award } from 'lucide-react';

export const HeroSection = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-[600px] flex items-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://d64gsuwffb70l.cloudfront.net/68f9eb6aa2c1d1709135ec11_1761209492814_274b6026.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 via-blue-800/90 to-transparent"></div>
      </div>
      
      <div className="container mx-auto px-4 z-10 relative">
        <div className="max-w-3xl animate-fade-in">
          <div className="flex items-center gap-2 mb-4 animate-slide-in-left">
            <Shield className="w-8 h-8 text-yellow-400" />
            <span className="text-yellow-400 font-semibold text-lg">Lembaga Penjaminan Mutu</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 animate-slide-in-left" style={{ animationDelay: '0.1s' }}>
            Universitas HKBP Nommensen Pematangsiantar
          </h1>
          
          <p className="text-xl text-gray-200 mb-8 animate-slide-in-left" style={{ animationDelay: '0.2s' }}>
            Menjamin mutu pendidikan tinggi melalui sistem penjaminan mutu internal yang berkelanjutan dan akreditasi yang kredibel
          </p>
          
          <div className="flex flex-wrap gap-4 animate-slide-in-left" style={{ animationDelay: '0.3s' }}>
            <Button size="lg" onClick={() => scrollToSection('programs')} className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-semibold">
              Lihat Program <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => scrollToSection('contact')} className="border-white text-white hover:bg-white hover:text-blue-900">
              Hubungi Kami
            </Button>
          </div>
          
          <div className="grid grid-cols-3 gap-6 mt-12 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="text-center">
              <Award className="w-12 h-12 text-yellow-400 mx-auto mb-2" />
              <div className="text-3xl font-bold text-white">15+</div>
              <div className="text-gray-300">Program Terakreditasi</div>
            </div>
            <div className="text-center">
              <Shield className="w-12 h-12 text-yellow-400 mx-auto mb-2" />
              <div className="text-3xl font-bold text-white">100%</div>
              <div className="text-gray-300">Standar SPMI</div>
            </div>
            <div className="text-center">
              <Award className="w-12 h-12 text-yellow-400 mx-auto mb-2" />
              <div className="text-3xl font-bold text-white">A</div>
              <div className="text-gray-300">Akreditasi Institusi</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
