import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Image as ImageIcon, Film, Mic, Sparkles, Newspaper } from 'lucide-react';
import ParticleBackground from '../components/ui/ParticleBackground';
import ScanLineOverlay from '../components/ui/ScanLineOverlay';
import NavBar from '../components/ui/NavBar';

const UserDashboardPage = () => {
  const navigate = useNavigate();

  const modules = [
    {
      id: 'image',
      title: 'IMAGE FORENSIC',
      desc: 'Verify image authenticity via spatial, error level, and spectral analysis',
      icon: ImageIcon,
      color: 'border-blue-500/50 hover:border-blue-400',
      text: 'text-blue-400',
      bg: 'bg-blue-500/10',
      path: '/user/image'
    },
    {
      id: 'video',
      title: 'VIDEO FORENSIC',
      desc: 'Analyze video keyframes for temporal drift and GAN artificial fingerprints',
      icon: Film,
      color: 'border-cyan-500/50 hover:border-cyan-400',
      text: 'text-cyan-400',
      bg: 'bg-cyan-500/10',
      path: '/user/video'
    },
    {
      id: 'audio',
      title: 'AUDIO FORENSIC',
      desc: 'Detect vocal cloning patterns, mfcc features, and prosodic inconsistencies',
      icon: Mic,
      color: 'border-emerald-500/50 hover:border-emerald-400',
      text: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      path: '/user/audio'
    },
    {
      id: 'news',
      title: 'MISINFORMATION DETECTION',
      desc: 'Analyze fake news, misleading content, and AI-generated articles.',
      icon: Newspaper,
      color: 'border-orange-500/50 hover:border-orange-400',
      text: 'text-orange-400',
      bg: 'bg-orange-500/10',
      path: '/user/news'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col relative overflow-hidden">
      <ParticleBackground />
      <ScanLineOverlay />
      <NavBar />

      <main className="flex-1 relative z-10 flex flex-col items-center pt-28 pb-20 px-6 w-full max-w-6xl mx-auto">

        <motion.div initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs tracking-widest mb-6 uppercase">
            <Sparkles className="w-3.5 h-3.5"/> Public Verification Hub
          </div>

          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400">VFI Portal</span>
          </h1>

          <p className="text-slate-400 max-w-xl mx-auto">
            Upload and analyze media using professional-grade deepfake forensic algorithms.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {modules.map((mod)=>(
            <motion.div key={mod.id}
              whileHover={{scale:1.03}}
              onClick={()=>navigate(mod.path)}
              className={`bg-slate-900/40 backdrop-blur-md cursor-pointer p-8 text-center border rounded-2xl ${mod.color}`}>
              <div className={`w-16 h-16 mx-auto rounded-xl border border-slate-700 flex items-center justify-center mb-5 ${mod.bg}`}>
                <mod.icon className={`w-8 h-8 ${mod.text}`}/>
              </div>
              <h2 className="text-lg font-bold mb-2">{mod.title}</h2>
              <p className="text-slate-400 text-sm">{mod.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.section
          initial={{opacity:0,y:40}}
          whileInView={{opacity:1,y:0}}
          viewport={{once:true}}
          className="w-full mt-24">

          <div className="text-center mb-12">
            <span className="px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 uppercase text-xs">
              About VFI
            </span>

            <h2 className="text-4xl font-bold mt-6">
              Building Trust Through
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400">
                {" "}AI & Digital Forensics
              </span>
            </h2>

            <p className="max-w-3xl mx-auto mt-6 text-slate-400">
              VFI (Verification Forensic Intelligence) helps detect deepfake images,
              manipulated videos, AI voices and misinformation using advanced AI.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              ["🛡 AI Detection","Detect manipulated images, videos and audio."],
              ["⚡ Instant Analysis","Get results within seconds."],
              ["📊 Explainable AI","Confidence score with reasons."],
              ["🔒 Secure Reports","Download verification reports."]
            ].map(([t,d])=>(
              <div key={t} className="bg-slate-900/40 border border-cyan-500/20 rounded-2xl p-6">
                <h3 className="text-cyan-400 text-xl font-semibold mb-2">{t}</h3>
                <p className="text-slate-400">{d}</p>
              </div>
            ))}
          </div>
        </motion.section>

      </main>
    </div>
  );
};

export default UserDashboardPage;
