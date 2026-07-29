'use client';

import Image from 'next/image';
import {
  Heart,
  Sun,
  Mail,
  Moon,
  GraduationCap,
  Briefcase,
  MapPin,
  Cigarette,
  UserPlus,
  X,
  Ruler,
  Scale,
  Smile,
  Camera,
} from 'lucide-react';
import { Dialog, DialogContent } from '@/shared/ui/dialog';
import { Button } from '@/shared/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/shared/ui/avatar';
import { zSign, zodiacName, zodiacSymbol } from '../lib/helpers';
import type { SodfaProfileData } from '../types';
import { InfoTile } from './info-tile';

export function ProfileDetailDialog({
  profile,
  open,
  onClose,
  onSendMessage,
}: {
  profile: SodfaProfileData | null;
  open: boolean;
  onClose: () => void;
  onSendMessage: () => void;
}) {
  if (!profile) return null;
  const z = zSign(profile.zodiac);
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a]/95 border border-pink-500/20 backdrop-blur-xl text-foreground p-0 max-h-[90vh] overflow-x-hidden overflow-y-auto modal-scroll">
        <div className="relative p-6 pb-4 bg-gradient-to-br from-pink-500/10 via-fuchsia-600/5 to-transparent">
          <button
            onClick={onClose}
            className="absolute top-4 end-4 text-gray-400 hover:text-white transition-colors"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
            <span className="sr-only">إغلاق</span>
          </button>
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
            <Avatar className="w-24 h-24 rounded-2xl border border-pink-500/30 ring-2 ring-pink-500/20">
              <AvatarImage src={profile.avatar} alt={profile.name} />
              <AvatarFallback className="rounded-2xl bg-gradient-to-br from-pink-500 to-fuchsia-600 text-white text-2xl">
                {profile.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 text-center sm:text-start">
              <h2 className="text-2xl font-bold text-gradient-purple">{profile.name}</h2>
              <p className="text-pink-300 text-sm mt-1">
                {profile.age} سنة • {profile.maritalStatus} • {profile.country}، {profile.city}
              </p>
              <div className="flex flex-wrap gap-2 mt-3 justify-center sm:justify-start">
                <span className="tag-chip text-pink-200">
                  <Moon className="w-3 h-3 text-amber-300" /> {zodiacName(profile.zodiac)}{' '}
                  {zodiacSymbol(profile.zodiac)}
                </span>
                <span className="tag-chip text-gray-300">
                  <Ruler className="w-3 h-3" /> {profile.height} سم
                </span>
                <span className="tag-chip text-gray-300">{profile.religion} • {profile.sect}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="px-6 pb-6 max-h-[60vh] overflow-y-auto">
          <section className="mb-5">
            <h3 className="text-gold text-sm font-bold mb-2 flex items-center gap-2">
              <Sun className="w-4 h-4" /> نبذة
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed bg-white/[0.03] border border-white/5 rounded-xl p-3">
              {profile.bio}
            </p>
          </section>
          <section className="mb-5">
            <h3 className="text-gold text-sm font-bold mb-2 flex items-center gap-2">
              <Heart className="w-4 h-4" /> أبحث عن
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed bg-pink-500/[0.05] border border-pink-500/15 rounded-xl p-3">
              {profile.lookingFor}
            </p>
          </section>
          <section className="mb-5 grid grid-cols-2 sm:grid-cols-3 gap-3">
            <InfoTile icon={<GraduationCap className="w-3.5 h-3.5" />} label="التعليم" value={profile.education} />
            <InfoTile icon={<Briefcase className="w-3.5 h-3.5" />} label="المهنة" value={profile.job} />
            <InfoTile icon={<MapPin className="w-3.5 h-3.5" />} label="المدينة" value={profile.city} />
            <InfoTile icon={<Heart className="w-3.5 h-3.5" />} label="الدين" value={`${profile.religion} - ${profile.sect}`} />
            <InfoTile icon={<Sun className="w-3.5 h-3.5" />} label="الصلاة" value={profile.prayer} />
            <InfoTile icon={<Cigarette className="w-3.5 h-3.5" />} label="التدخين" value={profile.smoking} />
            {profile.gender === 'female' && (
              <InfoTile icon={<UserPlus className="w-3.5 h-3.5" />} label="الحجاب" value={profile.hijab} />
            )}
            <InfoTile icon={<Moon className="w-3.5 h-3.5 text-amber-300" />} label="البرج" value={`${zodiacName(profile.zodiac)} ${zodiacSymbol(profile.zodiac)}`} />
            {z && (
              <InfoTile icon={<Sun className="w-3.5 h-3.5" />} label="العنصر" value={`${z.element} • ${z.rulingPlanet}`} />
            )}
            <InfoTile icon={<Scale className="w-3.5 h-3.5" />} label="الوزن" value={`${profile.weight} كغم`} />
            <InfoTile icon={<Smile className="w-3.5 h-3.5" />} label="الأطفال" value={profile.children} />
            <InfoTile icon={<Briefcase className="w-3.5 h-3.5" />} label="العمل" value={profile.workWith} />
          </section>
          <section className="mb-5">
            <h3 className="text-gold text-sm font-bold mb-2">الاهتمامات</h3>
            <div className="flex flex-wrap gap-1.5">
              {profile.interests.map((tag) => (
                <span key={tag} className="tag-chip text-pink-100">{tag}</span>
              ))}
            </div>
          </section>
          {profile.photos && profile.photos.length > 0 && (
            <section className="mb-5">
              <h3 className="text-gold text-sm font-bold mb-2 flex items-center gap-2">
                <Camera className="w-4 h-4" /> الصور
              </h3>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {profile.photos.map((url, i) => (
                  <div key={i} className="aspect-square rounded-xl overflow-hidden border border-white/10">
                    <Image src={url} alt="" width={200} height={200} className="w-full h-full object-cover" unoptimized />
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
        <div className="border-t border-white/10 p-4 flex gap-2 bg-white/[0.02]">
          <Button
            onClick={onSendMessage}
            className="flex-1 bg-gradient-to-r rtl:bg-gradient-to-l from-pink-500 to-fuchsia-600 hover:from-pink-400 hover:to-fuchsia-500 text-white border-0"
          >
            <Mail className="w-4 h-4 ms-2" />
            أرسل رسالة
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
