import React, { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import educationVideoData from '../data/educationVideos.json';
import type { EducationTrack } from '../types/wealthTypes';
import Templates from './Templates';

const learningTracks = (educationVideoData as { tracks: EducationTrack[] }).tracks;

function toEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.replace('/', '');
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (parsed.hostname.includes('youtube.com')) {
      const id = parsed.searchParams.get('v');
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    return null;
  } catch {
    return null;
  }
}

function getYouTubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) return parsed.pathname.replace('/', '');
    if (parsed.hostname.includes('youtube.com')) return parsed.searchParams.get('v');
    return null;
  } catch {
    return null;
  }
}

export default function Education() {
  const [activeVideo, setActiveVideo] = useState<{ url: string; title: string } | null>(null);

  const featuredTrack = learningTracks[0];
  const featuredVideo = featuredTrack.videos[0];

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-background text-on-surface">
        {/* Hero Section */}
        <div className="relative h-[70vh] md:h-[60vh] overflow-hidden flex items-center">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/30 via-background/95 to-background z-10" />
          <img 
            src={`https://img.youtube.com/vi/${getYouTubeId(featuredVideo.url)}/hqdefault.jpg`}
            className="absolute inset-0 w-full h-full object-cover opacity-30"
            alt="Featured"
          />
          <div className="relative z-20 h-full flex flex-col justify-center px-6 md:px-12 max-w-4xl pt-20">
            <span className="bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full w-fit mb-6">
              Featured Lesson
            </span>
            <h1 className="text-4xl md:text-6xl font-headline font-black mb-6 tracking-tighter leading-tight">
              NexusFi <span className="text-blue-500">Academy</span>
            </h1>
            <p className="text-base md:text-xl text-on-surface-variant mb-10 max-w-2xl leading-relaxed">
              Master the art of wealth creation. From blockchain fundamentals to advanced tactical budgeting, our curated tracks are designed to elevate your financial intelligence.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => setActiveVideo(featuredVideo)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-xl font-bold flex items-center gap-3 transition-all shadow-lg shadow-blue-600/30 active:scale-95"
              >
                <span className="material-symbols-outlined">play_circle</span>
                Watch Now
              </button>
            </div>
          </div>
        </div>

        {/* Learning Tracks */}
        <div className="px-4 md:px-12 -mt-20 relative z-30 pb-24 space-y-16">
          {learningTracks.map((track) => (
            <section key={track.sector} className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="max-w-2xl">
                  <h2 className="text-2xl font-headline font-bold mb-2">{track.sector}</h2>
                  <p className="text-sm text-on-surface-variant leading-relaxed opacity-80">{track.description}</p>
                </div>
                <div className="text-xs font-bold text-blue-500 uppercase tracking-widest bg-blue-500/10 px-3 py-1.5 rounded-lg">
                  {track.videos.length} Modules
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {track.videos.map((video) => {
                  const yid = getYouTubeId(video.url);
                  return (
                    <div 
                      key={video.url}
                      className="group cursor-pointer bg-surface-container-low rounded-2xl overflow-hidden border border-outline-variant/10 hover:border-blue-500/30 transition-all hover:shadow-xl hover:shadow-blue-500/5 active:scale-[0.98]"
                      onClick={() => setActiveVideo(video)}
                    >
                      <div className="relative aspect-video">
                        <img 
                          src={`https://img.youtube.com/vi/${yid}/hqdefault.jpg`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          alt={video.title}
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
                            <span className="material-symbols-outlined text-white">play_arrow</span>
                          </div>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold text-sm line-clamp-2 group-hover:text-blue-400 transition-colors min-h-[2.5rem]">
                          {video.title}
                        </h3>
                        <div className="flex items-center justify-between mt-3">
                          <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider opacity-60">
                            {track.channelHint.split(',')[0]}
                          </p>
                          <span className="material-symbols-outlined text-xs text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">play_circle</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}

          {/* Planning Tools Section */}
          <section className="bg-surface-container rounded-[2rem] p-8 md:p-12 border border-outline-variant/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-600/5 to-transparent pointer-events-none" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-blue-600/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-blue-500">grid_view</span>
                </div>
                <div>
                  <h2 className="text-2xl font-headline font-bold">Planning Templates</h2>
                  <p className="text-sm text-on-surface-variant">Ready-to-use frameworks for your wealth journey</p>
                </div>
              </div>
              <Templates />
            </div>
          </section>
        </div>

        {/* Video Player Modal */}
        {activeVideo && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div 
              className="absolute inset-0 bg-background/95 backdrop-blur-md"
              onClick={() => setActiveVideo(null)}
            />
            <div className="relative z-10 w-full max-w-5xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl border border-outline-variant/20">
              <button 
                onClick={() => setActiveVideo(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors text-white"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
              <iframe
                className="w-full h-full"
                src={`${toEmbedUrl(activeVideo.url)}?autoplay=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
