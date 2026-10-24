import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { 
  Briefcase, 
  Sparkles, 
  MapPin, 
  Bookmark, 
  BookmarkCheck, 
  Filter, 
  CheckCircle2, 
  AlertTriangle, 
  ExternalLink,
  Search
} from 'lucide-react';

export const SmartJobMatchingPage: React.FC = () => {
  const { jobs, savedJobIds, toggleSaveJob, navigateTo } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [selectedJobModal, setSelectedJobModal] = useState<any>(null);
  const [appliedJobs, setAppliedJobs] = useState<string[]>([]);

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterType === 'saved') return matchesSearch && savedJobIds.includes(job.id);
    if (filterType === 'remote') return matchesSearch && job.location.toLowerCase().includes('remote');
    return matchesSearch;
  });

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-purple-100 shadow-pastel-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <Badge variant="mint" size="sm" icon={<Briefcase className="w-3.5 h-3.5" />}>
            AI Compatibility Matcher
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
            AI Smart Job Matching
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Curated entry-level roles ranked by your real-time skill overlap.
          </p>
        </div>

        <Badge variant="lavender" size="lg">
          {filteredJobs.length} Verified Jobs Available
        </Badge>
      </div>

      {/* Filter Toolbar */}
      <Card variant="default" className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Filter by title, company, city..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-purple-400"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
          {['all', 'saved', 'remote'].map(f => (
            <button
              key={f}
              onClick={() => setFilterType(f)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition-all border shrink-0 ${
                filterType === f
                  ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {f === 'all' ? 'All Roles' : f === 'saved' ? `Saved (${savedJobIds.length})` : 'Remote Only'}
            </button>
          ))}
        </div>
      </Card>

      {/* Job Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredJobs.map(job => {
          const isSaved = savedJobIds.includes(job.id);
          const isApplied = appliedJobs.includes(job.id);

          return (
            <Card 
              key={job.id} 
              variant={job.matchScore >= 90 ? 'lavender' : 'default'}
              className="p-6 border-purple-100 hover:border-purple-300 flex flex-col justify-between"
            >
              <div>
                {/* Header line */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">{job.title}</h3>
                    <p className="text-xs font-semibold text-purple-700 mt-0.5">{job.company}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge variant="mint" size="md">
                      🟢 {job.matchScore}% Match
                    </Badge>
                    <button
                      onClick={() => toggleSaveJob(job.id)}
                      className={`p-2 rounded-xl border transition-colors ${
                        isSaved 
                          ? 'bg-purple-100 border-purple-300 text-purple-700' 
                          : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-600'
                      }`}
                      aria-label="Save job"
                    >
                      {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Job Metadata */}
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-4 pb-3 border-b border-slate-100">
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-purple-600" /> {job.location}</span>
                  <span>•</span>
                  <span>{job.employmentType}</span>
                  <span>•</span>
                  <span>{job.experienceLevel}</span>
                  {job.salary && (
                    <>
                      <span>•</span>
                      <span className="font-bold text-slate-800">{job.salary}</span>
                    </>
                  )}
                </div>

                {/* Skill Match Breakdown */}
                <div className="space-y-2 mb-4 text-xs">
                  <div>
                    <span className="font-bold text-slate-700 block mb-1">Matching Skills:</span>
                    <div className="flex flex-wrap gap-1">
                      {job.matchingSkills.map((s, i) => (
                        <Badge key={i} variant="mint" size="sm" icon={<CheckCircle2 className="w-3 h-3" />}>
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {job.missingSkills.length > 0 && (
                    <div className="pt-1">
                      <span className="font-bold text-slate-700 block mb-1">Missing Skills:</span>
                      <div className="flex flex-wrap gap-1">
                        {job.missingSkills.map((s, i) => (
                          <Badge key={i} variant="peach" size="sm" icon={<AlertTriangle className="w-3 h-3" />}>
                            {s}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* AI Recommendation Box */}
                <div className="p-3 rounded-2xl bg-white/90 border border-purple-100 text-xs text-purple-900 mb-4">
                  <span className="font-bold flex items-center gap-1 mb-0.5">
                    <Sparkles className="w-3.5 h-3.5 text-purple-600" /> AI Compatibility Advice:
                  </span>
                  <p className="text-[11px] text-slate-600">"{job.aiRecommendation}"</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1"
                  onClick={() => setSelectedJobModal(job)}
                >
                  View Job Details
                </Button>
                <Button 
                  variant={isApplied ? "mint" : "primary"} 
                  size="sm"
                  className="flex-1"
                  disabled={isApplied}
                  onClick={() => {
                    setAppliedJobs(prev => [...prev, job.id]);
                    alert(`Application submitted to ${job.company} for ${job.title}!`);
                  }}
                  icon={<ExternalLink className="w-3.5 h-3.5" />}
                >
                  {isApplied ? "Applied ✓" : "Apply Now"}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Detail Modal */}
      {selectedJobModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <Card variant="default" className="w-full max-w-lg p-6 bg-white shadow-2xl relative animate-fade-in">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900">{selectedJobModal.title}</h3>
                <p className="text-xs text-purple-700 font-semibold">{selectedJobModal.company}</p>
              </div>
              <button onClick={() => setSelectedJobModal(null)} className="p-1 text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <div className="mt-4 space-y-3 text-xs text-slate-600">
              <p><strong>Location:</strong> {selectedJobModal.location}</p>
              <p><strong>Employment Type:</strong> {selectedJobModal.employmentType}</p>
              <p><strong>Salary Package:</strong> {selectedJobModal.salary || 'Market standard'}</p>
              <p><strong>Match Score:</strong> {selectedJobModal.matchScore}%</p>
              <div className="p-3 bg-purple-50 rounded-xl">
                <p className="font-bold text-purple-900">AI Compatibility Analysis:</p>
                <p className="mt-1">{selectedJobModal.aiRecommendation}</p>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={() => setSelectedJobModal(null)}>Close</Button>
              <Button 
                variant="primary" 
                size="sm" 
                onClick={() => {
                  setAppliedJobs(prev => [...prev, selectedJobModal.id]);
                  setSelectedJobModal(null);
                  alert(`Application submitted to ${selectedJobModal.company}!`);
                }}
              >
                Submit Application
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};
