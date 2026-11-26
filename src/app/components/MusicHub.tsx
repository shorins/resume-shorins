// src/app/components/MusicHub.tsx
"use client";

import React, { useState, useRef, useEffect } from 'react';
import { musicData, Track } from '../data/musicData';
import { Play, Pause, SkipForward, SkipBack, Heart, ListMusic } from 'lucide-react';
import AudioVisualizer from './AudioVisualizer';
import VinylTurntable from './VinylTurntable';
import { extractDominantColors } from './ColorExtractor';

const MusicHub = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLiked, setIsLiked] = useState<Record<string, boolean>>({});
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playerCardRef = useRef<HTMLDivElement | null>(null);
  
  // Web Audio API ноды
  const [analyser, setAnalyser] = useState<AnalyserNode | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);

  const currentTrack: Track = musicData[currentIndex];

  // Анализ цветов обложки при смене трека
  useEffect(() => {
    const updateThemeColors = async () => {
      let colors = currentTrack.themeColors;
      if (!colors || colors.length < 3) {
        colors = await extractDominantColors(currentTrack.coverUrl);
      }
      const card = playerCardRef.current;
      if (card) {
        card.style.setProperty('--vibrant-1', colors[0]);
        card.style.setProperty('--vibrant-2', colors[1]);
        card.style.setProperty('--vibrant-3', colors[2]);
      }
    };
    updateThemeColors();
  }, [currentIndex, currentTrack.coverUrl, currentTrack.themeColors]);

  // Смена трека
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.load();
      if (isPlaying) {
        if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
          audioContextRef.current.resume();
        }
        audio.play().catch((err) => {
          console.warn("Playback blocked by browser:", err);
          setIsPlaying(false);
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex]);

  const initAudioContext = () => {
    const audio = audioRef.current;
    if (!audio || analyser) return;

    try {
      const AudioContextClass = window.AudioContext || 
        (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      const audioContext = new AudioContextClass();
      const analyserNode = audioContext.createAnalyser();
      analyserNode.fftSize = 128; // Компактный спектр для быстрой отрисовки
      
      if (!sourceRef.current) {
        const source = audioContext.createMediaElementSource(audio);
        source.connect(analyserNode);
        analyserNode.connect(audioContext.destination);
        sourceRef.current = source;
      }
      
      audioContextRef.current = audioContext;
      setAnalyser(analyserNode);
    } catch (e) {
      console.warn("Web Audio API not fully supported. Falling back to simulation.", e);
    }
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    initAudioContext();
    if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play()
        .then(() => setIsPlaying(true))
        .catch((err) => {
          console.error("Play failed:", err);
        });
    }
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % musicData.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + musicData.length) % musicData.length);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || duration === 0) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const newTime = (clickX / width) * duration;
    
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleSeek = (newTime: number) => {
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const toggleLike = (id: string) => {
    setIsLiked(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return '00:00';
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <section id="music" className="py-4 relative overflow-hidden">
      {/* Динамическое мягкое свечение в бэкграунде страницы */}
      <div 
        className="absolute w-[400px] h-[400px] rounded-full blur-[100px] opacity-10 pointer-events-none -z-10 transition-all duration-1000"
        style={{
          top: '20%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          backgroundColor: 'var(--vibrant-1, #a855f7)'
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <h2 className="section-title mb-8">Музыкальный хаб</h2>
        
        {/* Скрытый HTML5 аудиоплеер */}
        <audio
          ref={audioRef}
          src={currentTrack.url}
          crossOrigin="anonymous"
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={handleNext}
        />

        <div className="max-w-4xl mx-auto space-y-10">
          
          {/* ВЕРХНЯЯ ЧАСТЬ: ИНТЕРАКТИВНЫЙ ПЛЕЕР (Featured) */}
          <div 
            ref={playerCardRef}
            className="card p-6 sm:p-8 border border-white/5 bg-slate-900/40 backdrop-blur-md rounded-2xl flex flex-col md:flex-row gap-8 items-center relative transition-all duration-1000 shadow-[0_0_50px_-15px_var(--vibrant-1,rgba(168,85,247,0.15))]"
            style={{
              '--vibrant-1': '#a855f7',
              '--vibrant-2': '#ec4899',
              '--vibrant-3': '#6366f1',
            } as React.CSSProperties}
          >
            {/* Органическое пятно подсветки внутри карточки */}
            <div 
              className="absolute -inset-10 bg-[radial-gradient(circle_at_center,var(--vibrant-1)_0%,transparent_60%)] opacity-20 blur-3xl pointer-events-none rounded-full transition-all duration-1000" 
            />

            {/* Лево: Пластинка с обложкой и эквалайзером */}
            <div className="shrink-0 relative z-10">
              <VinylTurntable 
                coverUrl={currentTrack.coverUrl}
                isPlaying={isPlaying}
                currentTime={currentTime}
                duration={duration}
                onSeek={handleSeek}
                analyser={analyser}
              />
            </div>

            {/* Право: Контроллер и параметры */}
            <div className="flex-grow w-full flex flex-col justify-between py-2 relative z-10">
              <div>
                <div className="flex justify-between items-start gap-4">
                  <div className="min-h-[104px] sm:min-h-[80px] flex flex-col justify-center">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400">
                      Сейчас играет
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight mt-1 transition-colors duration-1000" style={{ color: 'var(--vibrant-2)' }}>
                      {currentTrack.title}
                    </h3>
                    <p className="text-base text-slate-300 mt-0.5 font-semibold">
                      {currentTrack.artist}
                    </p>
                  </div>
                  <button 
                    onClick={() => toggleLike(currentTrack.id)}
                    className="p-2.5 rounded-full bg-white/5 border border-white/10 text-slate-500 hover:text-red-500 transition-colors" 
                    title="Любимый трек"
                  >
                    <Heart 
                      className={`w-5 h-5 transition-all duration-300 ${
                        isLiked[currentTrack.id] 
                          ? 'fill-red-500 text-red-500 scale-110' 
                          : 'text-slate-400'
                      }`} 
                    />
                  </button>
                </div>
              </div>

              <div className="mt-8 space-y-5">
                {/* Аудиовизуализатор (линейный спектр) */}
                <AudioVisualizer analyser={analyser} isPlaying={isPlaying} />

                {/* Прогресс-бар с подсказкой при наведении */}
                <div className="space-y-1.5">
                  <div 
                    onClick={handleProgressClick}
                    className="w-full h-1.5 bg-slate-950/60 rounded-full cursor-pointer relative overflow-hidden group border border-white/5"
                  >
                    {/* Градиент прогресса меняется под обложку */}
                    <div 
                      className="h-full rounded-full transition-all duration-100"
                      style={{ 
                        width: `${progressPercent}%`,
                        background: 'linear-gradient(90deg, var(--vibrant-1) 0%, var(--vibrant-2) 100%)'
                      }}
                    />
                    <div 
                      className="absolute top-0 bottom-0 w-1 bg-white opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ left: `${progressPercent}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>

                {/* Блок управления воспроизведением */}
                <div className="flex items-center justify-center gap-6">
                  <button 
                    onClick={handlePrev}
                    className="text-slate-400 hover:text-white transition-colors p-2.5 rounded-full hover:bg-white/5 border border-transparent hover:border-white/5"
                  >
                    <SkipBack className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={togglePlay}
                    className="w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-105 shadow-lg"
                    style={{
                      backgroundColor: 'var(--vibrant-1)',
                      boxShadow: '0 8px 20px -6px var(--vibrant-1)'
                    }}
                  >
                    {isPlaying ? <Pause className="w-6 h-6 text-white" /> : <Play className="w-6 h-6 text-white translate-x-0.5" />}
                  </button>
                  <button 
                    onClick={handleNext}
                    className="text-slate-400 hover:text-white transition-colors p-2.5 rounded-full hover:bg-white/5 border border-transparent hover:border-white/5"
                  >
                    <SkipForward className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* НИЖНЯЯ ЧАСТЬ: ПЛЕЙЛИСТ-ОЧЕРЕДЬ */}
          <div className="card p-6 border border-white/5 bg-slate-900/40 backdrop-blur-md rounded-2xl w-full">
            <h3 className="text-lg font-extrabold text-white flex items-center gap-2 border-b border-white/5 pb-4 mb-4">
              <ListMusic className="w-5 h-5 text-purple-400" />
              <span>Список треков</span>
            </h3>

            <div className="divide-y divide-white/5">
              {musicData.map((track, index) => {
                const isActive = index === currentIndex;
                
                return (
                  <div
                    key={track.id}
                    className={`py-3 px-4 rounded-xl flex items-center justify-between gap-4 transition-all duration-300 group ${
                      isActive 
                        ? 'bg-white/5 border border-white/5 text-white' 
                        : 'bg-transparent border border-transparent text-slate-400 hover:bg-white/5'
                    }`}
                  >
                    {/* Трек данные */}
                    <div className="flex items-center gap-4 min-w-0 flex-grow">
                      {/* Индекс/Иконка запуска */}
                      <button
                        onClick={() => {
                          setCurrentIndex(index);
                          setIsPlaying(true);
                        }}
                        className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 border border-white/10 bg-slate-950/40 hover:bg-purple-600 hover:border-purple-600 transition-colors group-hover:border-purple-500/50"
                      >
                        {isActive && isPlaying ? (
                          // Неоновый bouncing эквалайзер
                          <div className="flex items-end gap-0.5 h-3.5 w-4 justify-center">
                            <span className="w-0.5 bg-purple-400 eq-bar eq-bar-1" />
                            <span className="w-0.5 bg-purple-400 eq-bar eq-bar-2" />
                            <span className="w-0.5 bg-purple-400 eq-bar eq-bar-3" />
                          </div>
                        ) : (
                          <Play className="w-3.5 h-3.5 text-white translate-x-0.5" />
                        )}
                      </button>

                      {/* Обложка */}
                      <div 
                        className="w-12 h-12 rounded-lg bg-cover bg-center shrink-0 border border-white/10"
                        style={{ backgroundImage: `url(${track.coverUrl})` }}
                      />

                      {/* Название и исполнитель */}
                      <div className="min-w-0">
                        <p className={`text-sm font-bold truncate ${isActive ? 'text-purple-400' : 'text-slate-200'}`}>
                          {track.title}
                        </p>
                        <p className="text-xs text-slate-500 truncate mt-0.5">
                          {track.artist}
                        </p>
                      </div>
                    </div>

                    {/* Время трека и Лайк */}
                    <div className="flex items-center gap-4 shrink-0">
                      <button 
                        onClick={() => toggleLike(track.id)}
                        className="text-slate-500 hover:text-red-500 p-1"
                      >
                        <Heart className={`w-4 h-4 ${isLiked[track.id] ? 'fill-red-500 text-red-500' : 'text-slate-600'}`} />
                      </button>
                      <span className="text-xs text-slate-500 font-mono">
                        {track.duration}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MusicHub;
