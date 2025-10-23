import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { organizationStructure } from '@/data/lpmOrganizationData';
import { Users, Mail } from 'lucide-react';

export const OrganizationSection = () => {
  return (
    <section id="organization" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Struktur Organisasi</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Tim profesional yang berdedikasi untuk menjamin mutu pendidikan tinggi
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {organizationStructure.map((division, idx) => (
            <Card 
              key={division.id} 
              className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-slide-in-bottom"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="flex items-start gap-4 mb-4">
                <img src={division.icon} alt={division.name} className="w-16 h-16 rounded-lg object-cover" />
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{division.name}</h3>
                  <p className="text-gray-600">{division.description}</p>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <Users className="w-4 h-4" /> Anggota
                </h4>
                <div className="space-y-2">
                  {division.members.map(member => (
                    <div key={member.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <div>
                        <div className="font-medium text-gray-900">{member.name}</div>
                        <div className="text-sm text-gray-600">{member.position}</div>
                      </div>
                      {member.email && (
                        <a href={`mailto:${member.email}`} className="text-blue-600 hover:text-blue-700">
                          <Mail className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Tugas & Tanggung Jawab</h4>
                <div className="flex flex-wrap gap-2">
                  {division.tasks.map((task, i) => (
                    <Badge key={i} variant="secondary" className="text-xs">{task}</Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
