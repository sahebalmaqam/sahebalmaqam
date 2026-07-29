'use client';

import { Mail, Heart, Github, Twitter, Instagram, Send } from 'lucide-react';
import { useSectionStore, SectionId } from '@/shared/lib/section-store';
import { SECTIONS } from '@/shared/lib/sections-data';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { toast } from 'sonner';
import { SiteLogo } from '@/shared/ui/site-logo';

const HIDDEN_FOOTER_SECTIONS = [
  'qiraatalfanjan', 'wheel', 'treasure', 'sodfa', 'numerology',
  'chakras', 'intentions', 'shadowwork', 'akashic', 'humandesign',
  'humanspectrum', 'energycleansing', 'aurareading', 'astral', 'soundhealing',
  'abjad', 'fengshui', 'medicalastrology', 'cosmicnumbers', 'cosmicpulses',
  'spiritualseasons', 'energygates', 'cosmicmessages', 'shadowplanets', 'wombsounds',
  'karma', 'quantum', 'bioenergy', 'dimensions', 'cosmicmemory',
  'geneticpatterns', 'emcolors', 'electional', 'astrocontracts', 'watermemory',
  'energycalendar', 'nameselection', 'energyhealing', 'energyweights', 'sacredgeometry',
  'cosmicreflections', 'weddingcalendar', 'openendings', 'astralbody', 'timegates',
  'dashboard',
];

export function Footer() {
  const setSection = useSectionStore((s) => s.setSection);
  const [email, setEmail] = useState('');

  const handleNav = (id: SectionId) => setSection(id);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.info('النشرة البريدية قادمة قريباً! شكراً لاهتمامك');
    setEmail('');
  };

  const visibleSections = SECTIONS.filter((s) => !HIDDEN_FOOTER_SECTIONS.includes(s.id));
  const sectionsColumn1 = visibleSections.slice(0, 5);

  return (
    <footer
      className="mt-auto relative border-t border-white/5 bg-gradient-to-b from-transparent via-[#0a0a0f]/50 to-[#0a0a0f]"
      
    >
      {/* Glow line on top */}
       <div className="absolute top-0 start-0 end-0 h-px bg-gradient-to-r rtl:bg-gradient-to-l from-transparent via-purple-500/40 to-transparent" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1 lg:col-span-1">
            <div className="mb-4">
              <SiteLogo variant="footer" showText onClick={() => handleNav('home')} />
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              فضاء وعي يتجاوز حدود المادة إلى حيث تلتقي الحكمة بالسر. نغوص في أعماق الفلك والطاقة والميتافيزيقا لنكشف ما وراء الظواهر.
            </p>
            <div className="flex items-center gap-2">
              {[
                { icon: Twitter, label: 'تويتر', href: 'https://twitter.com' },
                { icon: Instagram, label: 'انستغرام', href: 'https://instagram.com' },
                { icon: Github, label: 'جيتهب', href: 'https://github.com' },
                { icon: Mail, label: 'البريد', href: 'mailto:info@sahebalmaqam.com' },
              ].map(({ icon: Icon, label, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:border-purple-500/30 hover:bg-purple-500/10 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Sections Column 1 */}
          <div>
            <h3 className="text-gold text-sm font-semibold mb-4">الأقسام</h3>
            <ul className="space-y-2">
              {sectionsColumn1.map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => handleNav(s.id)}
                    className="text-sm text-gray-400 hover:text-white transition-colors text-start"
                  >
                    {s.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-gold text-sm font-semibold mb-4">النشرة البريدية</h3>
            <p className="text-sm text-gray-400 mb-4 leading-relaxed">
              اشترك لتصلك توقعات الأبراج الأسبوعية ورسائل روحانية تنير طريقك.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="بريدك الإلكتروني"
                  aria-label="البريد الإلكتروني"
                  className="w-full px-4 py-2.5 pe-10 text-sm rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.05] transition-all"
                />
                <Mail className="absolute end-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-l rtl:bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all"
              >
                <Send className="w-4 h-4 rtl:rotate-180" />
                اشترك الآن
              </motion.button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500 text-center sm:text-start">
            © {new Date().getFullYear()} صاحب المقام. جميع الحقوق محفوظة.
          </p>
          <p className="text-xs text-gray-500 flex items-center gap-1.5">
            صُنع بـ <Heart className="w-3 h-3 fill-pink-500 text-pink-500" /> في الوطن العربي
          </p>
        </div>
      </div>
    </footer>
  );
}
