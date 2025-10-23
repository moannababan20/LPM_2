import { Card } from '@/components/ui/card';
import { Target, Eye, Lightbulb } from 'lucide-react';

export const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Tentang LPM UHN</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Lembaga Penjaminan Mutu berkomitmen untuk meningkatkan kualitas pendidikan tinggi melalui sistem penjaminan mutu yang komprehensif
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-slide-in-bottom">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
              <Eye className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Visi</h3>
            <p className="text-gray-600">
              Menjadi lembaga penjaminan mutu yang unggul dan terpercaya dalam menjamin mutu pendidikan tinggi di Indonesia
            </p>
          </Card>

          <Card className="p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-slide-in-bottom" style={{ animationDelay: '0.1s' }}>
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-6">
              <Target className="w-8 h-8 text-yellow-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Misi</h3>
            <p className="text-gray-600">
              Mengembangkan dan mengimplementasikan sistem penjaminan mutu internal yang berkelanjutan dan efektif
            </p>
          </Card>

          <Card className="p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-slide-in-bottom" style={{ animationDelay: '0.2s' }}>
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <Lightbulb className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Nilai</h3>
            <p className="text-gray-600">
              Integritas, profesionalisme, transparansi, dan komitmen terhadap peningkatan mutu berkelanjutan
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};
