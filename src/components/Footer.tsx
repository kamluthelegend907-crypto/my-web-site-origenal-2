
import React from 'react';
import { WHATSAPP_NUMBER } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-primary text-3xl">rocket_launch</span>
              <h2 className="text-2xl font-bold font-display">SwiftWeb Studio</h2>
            </div>
            <p className="text-white/50 max-w-sm mb-6">
              We bridge the gap between local hospitality and modern digital technology. Your success is our mission.
            </p>
            <div className="flex gap-4">
              <SocialIcon icon="social_leaderboard" />
              <SocialIcon icon="photo_camera" />
              <SocialIcon icon="alternate_email" />
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-primary text-lg uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4 text-white/60 text-sm">
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-sm">call</span> {WHATSAPP_NUMBER}
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-sm">mail</span> premiumyk666@gmail.com
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-sm">location_on</span> Raipur, Sarangarh
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-primary text-lg uppercase tracking-wider text-sm">Legal</h4>
            <ul className="space-y-4 text-white/60 text-sm">
              <li className="hover:text-white transition-colors cursor-pointer">Privacy Policy</li>
              <li className="hover:text-white transition-colors cursor-pointer">Terms of Service</li>
              <li className="hover:text-white transition-colors cursor-pointer">Cookie Policy</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/30 uppercase tracking-widest">
          <p>© 2024 SwiftWeb Studio. All Rights Reserved.</p>
          <div className="flex gap-6">
            <span className="cursor-pointer hover:text-white transition-colors">Privacy Policy</span>
            <span className="cursor-pointer hover:text-white transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ icon }: { icon: string }) => (
  <a className="size-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-all hover:scale-110" href="#">
    <span className="material-symbols-outlined text-sm">{icon}</span>
  </a>
);

export default Footer;
