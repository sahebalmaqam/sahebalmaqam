'use client';

import * as React from 'react';
import {
  Heart,
  Search,
  Mail,
  Filter,
  MapPin,
  GraduationCap,
  Briefcase,
  Moon,
  Loader2,
} from 'lucide-react';
import {
  ARAB_COUNTRIES,
  MARITAL_STATUSES,
  EDUCATION_LEVELS,
} from '@/shared/lib/data/sodfa-profiles';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';
import { Button } from '@/shared/ui/button';
import { Badge } from '@/shared/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/shared/ui/avatar';
import { toast } from 'sonner';
import { get, post, del } from '../lib/api';
import { zodiacName } from '../lib/helpers';
import type { SodfaProfileData } from '../types';
import { Field } from './field';

export function BrowseProfilesTab({
  onOpenProfile,
  onSendMessage,
}: {
  onOpenProfile: (p: SodfaProfileData) => void;
  onSendMessage: (p: SodfaProfileData) => void;
}) {
  const [profiles, setProfiles] = React.useState<SodfaProfileData[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [page, setPage] = React.useState(1);
  const [totalPages, setTotalPages] = React.useState(1);
  const [likedIds, setLikedIds] = React.useState<Set<string>>(new Set());
  const [gender, setGender] = React.useState<string>('all');
  const [minAge, setMinAge] = React.useState(18);
  const [maxAge, setMaxAge] = React.useState(60);
  const [debouncedMinAge, setDebouncedMinAge] = React.useState(18);
  const [debouncedMaxAge, setDebouncedMaxAge] = React.useState(60);
  const ageTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const [country, setCountry] = React.useState('all');
  const [marital, setMarital] = React.useState('all');
  const [education, setEducation] = React.useState('all');
  const abortRef = React.useRef<AbortController | null>(null);

  React.useEffect(() => {
    if (ageTimerRef.current) clearTimeout(ageTimerRef.current);
    ageTimerRef.current = setTimeout(() => {
      setDebouncedMinAge(minAge);
      setDebouncedMaxAge(maxAge);
      setPage(1);
    }, 300);
    return () => { if (ageTimerRef.current) clearTimeout(ageTimerRef.current); };
  }, [minAge, maxAge]);

  const fetchProfiles = React.useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    const params = new URLSearchParams();
    if (gender !== 'all') params.set('gender', gender);
    params.set('minAge', String(debouncedMinAge));
    params.set('maxAge', String(debouncedMaxAge));
    if (country !== 'all') params.set('country', country);
    if (marital !== 'all') params.set('maritalStatus', marital);
    if (education !== 'all') params.set('education', education);
    params.set('page', String(page));
    params.set('limit', '12');
    const { data, error } = await get<{ profiles: SodfaProfileData[]; total: number; page: number; totalPages: number }>(
      `/api/sodfa/profiles?${params.toString()}`,
      signal
    );
    if (!signal?.aborted) {
      if (data) {
        setProfiles(data.profiles || []);
        setPage(data.page || 1);
        setTotalPages(data.totalPages || 1);
      } else {
        toast.error(error || 'فشل تحميل الملفات');
      }
      setLoading(false);
    }
  }, [gender, debouncedMinAge, debouncedMaxAge, country, marital, education, page]);

  React.useEffect(() => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    fetchProfiles(controller.signal);
    return () => { abortRef.current?.abort(); };
  }, [fetchProfiles]);

  const likingRef = React.useRef(new Set<string>());

  const toggleLike = async (profileId: string) => {
    if (likingRef.current.has(profileId)) return;
    likingRef.current.add(profileId);
    const isLiked = likedIds.has(profileId);
    if (isLiked) {
      const { error } = await del('/api/sodfa/like', { likedId: profileId });
      if (error) { toast.error(error); likingRef.current.delete(profileId); return; }
      setLikedIds((prev) => { const n = new Set(prev); n.delete(profileId); return n; });
      toast.success('تم إلغاء الإعجاب');
    } else {
      const { error } = await post('/api/sodfa/like', { likedId: profileId });
      if (error) { toast.error(error); likingRef.current.delete(profileId); return; }
      setLikedIds((prev) => new Set(prev).add(profileId));
      toast.success('تم الإعجاب');
    }
    likingRef.current.delete(profileId);
  };

  return (
    <div className="space-y-5">
      <div className="glass-card p-4">
        <div className="flex items-center gap-2 text-pink-300 text-sm font-bold mb-3">
          <Filter className="w-4 h-4" /> تصفية
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <Field label="الجنس">
            <Select value={gender} onValueChange={(v) => { setGender(v); setPage(1); }}>
              <SelectTrigger className="bg-white/5 border-white/10 text-foreground">
                <SelectValue />
              </SelectTrigger>
              <SelectContent >
                <SelectItem value="all">الكل</SelectItem>
                <SelectItem value="male">رجال</SelectItem>
                <SelectItem value="female">نساء</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Field label="البلد">
            <Select value={country} onValueChange={(v) => { setCountry(v); setPage(1); }}>
              <SelectTrigger className="bg-white/5 border-white/10 text-foreground">
                <SelectValue placeholder="الكل" />
              </SelectTrigger>
              <SelectContent >
                <SelectItem value="all">كل البلدان</SelectItem>
                {ARAB_COUNTRIES.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field label="الحالة">
            <Select value={marital} onValueChange={(v) => { setMarital(v); setPage(1); }}>
              <SelectTrigger className="bg-white/5 border-white/10 text-foreground">
                <SelectValue placeholder="الكل" />
              </SelectTrigger>
              <SelectContent >
                <SelectItem value="all">الكل</SelectItem>
                {MARITAL_STATUSES.map((m) => (
                  <SelectItem key={m} value={m}>{m}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field label="التعليم">
            <Select value={education} onValueChange={(v) => { setEducation(v); setPage(1); }}>
              <SelectTrigger className="bg-white/5 border-white/10 text-foreground">
                <SelectValue placeholder="الكل" />
              </SelectTrigger>
              <SelectContent >
                <SelectItem value="all">الكل</SelectItem>
                {EDUCATION_LEVELS.map((e) => (
                  <SelectItem key={e} value={e}>{e}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field label={`العمر: ${minAge} - ${maxAge}`}>
            <div className="flex gap-2 items-center">
              <input
                type="range"
                min={18}
                max={60}
                value={minAge}
                onChange={(e) => { setMinAge(Math.min(Number(e.target.value), maxAge - 1)); }}
                className="flex-1 accent-pink-500"
              />
              <input
                type="range"
                min={18}
                max={60}
                value={maxAge}
                onChange={(e) => { setMaxAge(Math.max(Number(e.target.value), minAge + 1)); }}
                className="flex-1 accent-pink-500"
              />
            </div>
          </Field>
        </div>
      </div>

      {loading ? (
        <div className="glass-card p-14 text-center">
          <Loader2 className="w-8 h-8 mx-auto animate-spin text-pink-400" />
          <p className="text-gray-400 mt-3">جاري التحميل...</p>
        </div>
      ) : profiles.length === 0 ? (
        <div className="glass-card p-14 text-center">
          <Search className="w-10 h-10 mx-auto mb-3 opacity-40 text-gray-400" />
          <p className="text-gray-400">لا توجد ملفات مطابقة. جرّب تغيير معايير البحث.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profiles.map((p, _i) => (
              <div key={p.id} className="glass-card glow-border p-5 flex flex-col gap-3 relative">
                <div className="flex items-start gap-3">
                  <Avatar className="w-16 h-16 rounded-2xl border border-white/10 ring-1 ring-pink-500/20">
                    <AvatarImage src={p.avatar} alt={p.name} />
                    <AvatarFallback className="rounded-2xl bg-gradient-to-br from-pink-500 to-fuchsia-600 text-white">
                      {p.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-lg font-bold text-foreground truncate">{p.name}</h3>
                      <span className="text-xs text-pink-300/80">{p.age} سنة</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-400 mt-1 flex-wrap">
                      <MapPin className="w-3 h-3" /> {p.country}
                      <span className="text-pink-300">•</span>
                      <Moon className="w-3 h-3 text-amber-300" /> {zodiacName(p.zodiac)}
                    </div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleLike(p.id); }}
                    className="text-gray-400 hover:text-pink-400 transition-colors p-1"
                    aria-label={likedIds.has(p.id) ? 'إلغاء الإعجاب' : 'إعجاب'}
                  >
                    <Heart className={`w-5 h-5 ${likedIds.has(p.id) ? 'fill-pink-400 text-pink-400' : ''}`} />
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <Badge variant="outline" className="bg-white/5 border-white/10 text-gray-300 text-[11px]">
                    <GraduationCap className="w-3 h-3 ms-1 text-pink-300" /> {p.education}
                  </Badge>
                  <Badge variant="outline" className="bg-white/5 border-white/10 text-gray-300 text-[11px]">
                    <Briefcase className="w-3 h-3 ms-1 text-pink-300" /> {p.job}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={
                      p.gender === 'female'
                        ? 'bg-pink-500/10 border-pink-400/30 text-pink-200 text-[11px]'
                        : 'bg-fuchsia-500/10 border-fuchsia-400/30 text-fuchsia-200 text-[11px]'
                    }
                  >
                    {p.maritalStatus}
                  </Badge>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed line-clamp-2">{p.bio}</p>
                <div className="flex gap-2 mt-auto pt-2">
                  <Button
                    size="sm"
                    onClick={() => onOpenProfile(p)}
                    className="flex-1 bg-gradient-to-r rtl:bg-gradient-to-l from-pink-500 to-fuchsia-600 hover:from-pink-400 hover:to-fuchsia-500 text-white border-0"
                  >
                    عرض الملف
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onSendMessage(p)}
                    className="bg-white/5 border-white/10 text-foreground hover:bg-white/10"
                    aria-label="إرسال رسالة"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span className="sr-only">إرسال رسالة</span>
                  </Button>
                </div>
              </div>
            ))}
          </div>
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="bg-white/5 border-white/10 text-foreground hover:bg-white/10"
              >
                السابق
              </Button>
              <span className="text-sm text-gray-400">
                صفحة {page} من {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="bg-white/5 border-white/10 text-foreground hover:bg-white/10"
              >
                التالي
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
