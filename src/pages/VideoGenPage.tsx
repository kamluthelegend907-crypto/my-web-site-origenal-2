
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";

const VideoGenPage: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [status, setStatus] = useState('');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const generateVideo = async () => {
    if (!image) return;
    setIsGenerating(true);
    setVideoUrl(null);
    setStatus('Analyzing image details...');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const base64Data = image.split(',')[1];
      
      setStatus('Starting Veo engine...');
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: 'Cinematic slow zoom and lighting shift of this restaurant scene, atmospheric and inviting, professional food videography style.',
        image: {
          imageBytes: base64Data,
          mimeType: 'image/jpeg',
        },
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: aspectRatio,
        }
      });

      while (!operation.done) {
        setStatus('Polishing frames... (this takes ~1 min)');
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
        const blob = await response.blob();
        setVideoUrl(URL.createObjectURL(blob));
        setStatus('Ready!');
      }
    } catch (error) {
      console.error(error);
      setStatus('Generation failed. Please try a different image.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-background-dark min-h-screen py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-black tracking-widest uppercase text-xs mb-4 block animate-pulse">AI Creative Lab</span>
          <h1 className="font-display text-5xl md:text-7xl font-black mb-6">Animate Your Space</h1>
          <p className="text-white/50 max-w-2xl mx-auto">Turn static photos of your restaurant into stunning cinematic videos for Instagram and Facebook ads using Veo 3.1 AI.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="bg-card-dark p-8 rounded-[2.5rem] border border-white/10 shadow-2xl">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">upload_file</span> 1. Upload Photo
            </h2>
            <div className={`aspect-video rounded-2xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center relative overflow-hidden group cursor-pointer hover:border-primary/50 transition-colors ${image ? 'border-none' : ''}`}>
              {image ? (
                <img src={image} className="absolute inset-0 w-full h-full object-cover" alt="Source" />
              ) : (
                <div className="text-center">
                  <span className="material-symbols-outlined text-5xl text-white/20 mb-2">add_a_photo</span>
                  <p className="text-sm text-white/30">Click to upload image</p>
                </div>
              )}
              <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
            </div>

            <div className="mt-8 space-y-6">
              <div>
                <label className="block text-sm font-bold text-white/70 mb-3 uppercase tracking-widest">Video Format</label>
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => setAspectRatio('16:9')}
                    className={`p-4 rounded-xl border font-bold transition-all ${aspectRatio === '16:9' ? 'bg-primary border-primary text-background-dark' : 'border-white/10 text-white/50'}`}
                  >
                    Landscape (16:9)
                  </button>
                  <button 
                    onClick={() => setAspectRatio('9:16')}
                    className={`p-4 rounded-xl border font-bold transition-all ${aspectRatio === '9:16' ? 'bg-primary border-primary text-background-dark' : 'border-white/10 text-white/50'}`}
                  >
                    Portrait (9:16)
                  </button>
                </div>
              </div>

              <button 
                onClick={generateVideo}
                disabled={!image || isGenerating}
                className="w-full bg-primary text-background-dark font-black h-16 rounded-2xl hover:brightness-110 active:scale-95 disabled:opacity-50 disabled:grayscale transition-all text-lg uppercase tracking-widest flex items-center justify-center gap-3"
              >
                {isGenerating ? (
                   <span className="material-symbols-outlined animate-spin">sync</span>
                ) : (
                  <span className="material-symbols-outlined">movie_edit</span>
                )}
                {isGenerating ? 'Processing...' : 'Generate AI Video'}
              </button>
              {status && <p className="text-center text-xs font-bold text-primary uppercase tracking-[0.2em]">{status}</p>}
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">play_circle</span> 2. Generated Output
            </h2>
            <div className="aspect-[9/16] max-h-[600px] mx-auto bg-black rounded-[2.5rem] border border-white/10 shadow-2xl flex items-center justify-center relative overflow-hidden">
              {videoUrl ? (
                <video src={videoUrl} controls autoPlay loop className="w-full h-full object-contain" />
              ) : isGenerating ? (
                <div className="flex flex-col items-center gap-4">
                  <div className="size-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                  <p className="text-white/40 text-sm animate-pulse">Dreaming up your video...</p>
                </div>
              ) : (
                <div className="text-center px-10">
                  <span className="material-symbols-outlined text-6xl text-white/10 mb-4">movie</span>
                  <p className="text-white/20 text-sm">Your AI-generated video will appear here after processing.</p>
                </div>
              )}
            </div>
            {videoUrl && (
              <a href={videoUrl} download="restaurant-promo.mp4" className="block w-full text-center py-4 bg-white/5 rounded-2xl font-bold hover:bg-white/10 transition-all border border-white/10">
                Download Video
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoGenPage;
