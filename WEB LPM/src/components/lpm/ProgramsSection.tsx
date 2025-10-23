import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileCheck, BarChart3, MessageSquare, BookOpen, ArrowRight } from 'lucide-react';

const programs = [
  {
    id: 1,
    icon: FileCheck,
    title: 'Modul Akreditasi',
    description: 'Sistem akreditasi online dengan pelacakan status real-time',
    features: ['Formulir online multi-tahap', 'Upload dokumen terenkripsi', 'Notifikasi otomatis', 'Tracking status'],
    color: 'blue'
  },
  {
    id: 2,
    icon: BarChart3,
    title: 'Modul Pemantauan',
    description: 'Dashboard pemantauan kualitas dengan sistem early warning',
    features: ['Dashboard indikator mutu', 'Grafik trend kualitas', 'Pelaporan otomatis', 'Early warning system'],
    color: 'green'
  },
  {
    id: 3,
    icon: MessageSquare,
    title: 'Modul Pengaduan',
    description: 'Sistem pengaduan dan ticketing untuk feedback stakeholder',
    features: ['Form pengaduan anonim', 'Sistem ticketing', 'Escalation matrix', 'Pelacakan resolusi'],
    color: 'yellow'
  },
  {
    id: 4,
    icon: BookOpen,
    title: 'Knowledge Base',
    description: 'Repository dokumen dan panduan sistem mutu',
    features: ['Repository dokumen', 'FAQ interaktif', 'Video panduan', 'Forum diskusi'],
    color: 'purple'
  }
];

export const ProgramsSection = () => {
  return (
    <section id="programs" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Program & Modul</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Sistem terintegrasi untuk mendukung penjaminan mutu pendidikan tinggi
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {programs.map((program, idx) => {
            const Icon = program.icon;
            return (
              <Card 
                key={program.id}
                className="p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-slide-in-bottom"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className={`w-16 h-16 bg-${program.color}-100 rounded-full flex items-center justify-center mb-6`}>
                  <Icon className={`w-8 h-8 text-${program.color}-600`} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{program.title}</h3>
                <p className="text-gray-600 mb-6">{program.description}</p>
                <ul className="space-y-2 mb-6">
                  {program.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full group">
                  Pelajari Lebih Lanjut 
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
