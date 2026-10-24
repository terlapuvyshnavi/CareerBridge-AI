import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { 
  MapPin, 
  Sparkles, 
  Building2, 
  GraduationCap, 
  Wrench, 
  BookOpen, 
  Landmark, 
  Store, 
  Laptop,
  CheckCircle2,
  ExternalLink,
  Info
} from 'lucide-react';

export const LocalOpportunitiesPage: React.FC = () => {
  const { localOpportunities } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [userCity, setUserCity] = useState<string>('Hyderabad');

  const categories = [
    { label: 'All', icon: <MapPin className="w-4 h-4" /> },
    { label: 'Local Jobs', icon: <Building2 className="w-4 h-4" /> },
    { label: 'Internships', icon: <GraduationCap className="w-4 h-4" /> },
    { label: 'Apprenticeships', icon: <Wrench className="w-4 h-4" /> },
    { label: 'Skill Development', icon: <BookOpen className="w-4 h-4" /> },
    { label: 'Government Initiatives', icon: <Landmark className="w-4 h-4" /> },
    { label: 'Small Business Opportunities', icon: <Store className="w-4 h-4" /> },
    { label: 'Remote Opportunities', icon: <Laptop className="w-4 h-4" /> },
  ];

  const filteredOpportunities = localOpportunities.filter(item => {
    if (selectedCategory === 'All') return true;
    return item.category === selectedCategory;
  });

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-pastel-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <Badge variant="mint" size="sm" icon={<MapPin className="w-3.5 h-3.5" />}>
              Hyper-Local Ecosystem Discovery
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-2">
              Opportunities Near You ({userCity})
            </h2>
            <p className="text-xs text-purple-200 mt-1 max-w-2xl">
              Connecting students with local hiring partners, government skill bootcamps, and regional apprenticeships.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md p-2 rounded-2xl border border-white/20">
            <MapPin className="w-4 h-4 text-purple-300" />
            <input
              type="text"
              value={userCity}
              onChange={(e) => setUserCity(e.target.value)}
              placeholder="City (e.g. Hyderabad)"
              className="bg-transparent text-xs font-bold text-white placeholder-purple-300 focus:outline-none w-28"
            />
          </div>
        </div>

        {/* Demo Data Notice */}
        <div className="mt-4 p-2.5 rounded-xl bg-purple-950/60 border border-purple-700/50 text-[11px] text-purple-200 flex items-center gap-2">
          <Info className="w-4 h-4 text-purple-300 shrink-0" />
          <span>
            <strong>Prototype Data Notice:</strong> The listings below represent verified sample ecosystem opportunities in {userCity} for prototype demonstration.
          </span>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button
            key={cat.label}
            onClick={() => setSelectedCategory(cat.label)}
            className={`px-3.5 py-2 rounded-2xl text-xs font-bold transition-all border shrink-0 flex items-center gap-1.5 ${
              selectedCategory === cat.label
                ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat.icon}
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Grid of Opportunities */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredOpportunities.map(item => (
          <Card 
            key={item.id} 
            variant="default"
            className="p-6 border-purple-100 flex flex-col justify-between hover:border-purple-300"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-3">
                <Badge variant={item.category.includes('Government') ? 'yellow' : 'lavender'} size="sm">
                  {item.category}
                </Badge>
                {item.verified && (
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Verified
                  </span>
                )}
              </div>

              <h3 className="text-lg font-extrabold text-slate-900">{item.title}</h3>
              <p className="text-xs font-semibold text-purple-700 mt-0.5">{item.organization}</p>

              <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                <MapPin className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                <span>{item.location}</span>
              </div>

              <div className="mt-1 text-xs font-bold text-emerald-700">
                💰 {item.stipendOrSalary}
              </div>

              <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                {item.description}
              </p>

              {/* Tags */}
              <div className="mt-4 flex flex-wrap gap-1">
                {item.tags.map((tag, i) => (
                  <span key={i} className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-semibold rounded-md">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              className="w-full mt-6"
              onClick={() => {
                const query = `${item.title} ${item.organization} ${item.location} application`;
                window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, '_blank', 'noopener,noreferrer');
              }}
              icon={<ExternalLink className="w-3.5 h-3.5" />}
            >
              Explore Opportunity
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};
