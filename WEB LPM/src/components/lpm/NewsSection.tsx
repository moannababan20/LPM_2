import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { newsData } from '@/data/newsData';
import { Calendar, User, ArrowRight } from 'lucide-react';

export const NewsSection = () => {
  const [filter, setFilter] = useState<'all' | 'berita' | 'agenda' | 'pengumuman'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  const filteredNews = filter === 'all' 
    ? newsData 
    : newsData.filter(item => item.category === filter);

  const totalPages = Math.ceil(filteredNews.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const displayedNews = filteredNews.slice(startIdx, startIdx + itemsPerPage);

  const getCategoryColor = (category: string) => {
    switch(category) {
      case 'berita': return 'bg-blue-100 text-blue-700';
      case 'agenda': return 'bg-green-100 text-green-700';
      case 'pengumuman': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <section id="news" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Berita & Pengumuman</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Informasi terkini seputar kegiatan dan program LPM
          </p>
        </div>

        <div className="flex justify-center gap-3 mb-8 flex-wrap">
          {['all', 'berita', 'agenda', 'pengumuman'].map(cat => (
            <Button
              key={cat}
              variant={filter === cat ? 'default' : 'outline'}
              onClick={() => { setFilter(cat as any); setCurrentPage(1); }}
              className="capitalize"
            >
              {cat === 'all' ? 'Semua' : cat}
            </Button>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {displayedNews.map((news, idx) => (
            <Card 
              key={news.id}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-slide-in-bottom"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <img src={news.image} alt={news.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <Badge className={`mb-3 ${getCategoryColor(news.category)}`}>
                  {news.category.toUpperCase()}
                </Badge>
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{news.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{news.excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {new Date(news.date).toLocaleDateString('id-ID')}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {news.author}
                  </span>
                </div>
                <Button variant="link" className="p-0 h-auto group">
                  Baca Selengkapnya 
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="flex justify-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <Button
                key={page}
                variant={currentPage === page ? 'default' : 'outline'}
                onClick={() => setCurrentPage(page)}
                className="w-10 h-10"
              >
                {page}
              </Button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
