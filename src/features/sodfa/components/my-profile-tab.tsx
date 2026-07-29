'use client';

import * as React from 'react';
import Image from 'next/image';
import { toast } from 'sonner';
import {
  Heart,
  Sun,
  Moon,
  UserPlus,
  X,
  GraduationCap,
  Briefcase,
  MapPin,
  Cigarette,
  Edit3,
  Save,
  Camera,
  Loader2,
  Scale,
  Smile,
  Ruler,
} from 'lucide-react';
import {
  ARAB_COUNTRIES,
  MARITAL_STATUSES,
  EDUCATION_LEVELS,
  PRAYER_LEVELS,
  HIJAB_LEVELS_FEMALE,
  SMOKING_LEVELS,
  RELIGIONS,
  MUSLIM_SECTS,
  CHRISTIAN_SECTS,
} from '@/shared/lib/data/sodfa-profiles';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Avatar, AvatarImage, AvatarFallback } from '@/shared/ui/avatar';
import { useProfile } from '../lib/use-profile';
import { zSign, zodiacName, zodiacSymbol } from '../lib/helpers';
import { DEFAULT_PROFILE } from '../types';
import type { SodfaProfileData } from '../types';
import { InfoTile } from './info-tile';
import { Field } from './field';
import { ZodiacSignSelect } from './zodiac-sign-select';

export function MyProfileTab() {
  const { profile, loading, saveProfile, refetch } = useProfile();
  const [editing, setEditing] = React.useState(false);
  const [form, setForm] = React.useState<SodfaProfileData>(DEFAULT_PROFILE);
  const [saving, setSaving] = React.useState(false);
  const [newInterest, setNewInterest] = React.useState('');

  React.useEffect(() => {
    if (profile && !editing) {
      setForm(profile);
    }
    if (!profile) {
      setEditing(true);
      setForm(DEFAULT_PROFILE);
    }
  }, [profile, editing]);

  if (loading) {
    return (
      <div className="glass-card p-10 text-center">
        <Loader2 className="w-8 h-8 mx-auto animate-spin text-pink-400" />
        <p className="text-gray-400 mt-3">جاري تحميل الملف الشخصي...</p>
      </div>
    );
  }

  const update = <K extends keyof SodfaProfileData>(k: K, v: SodfaProfileData[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const addInterest = () => {
    const t = newInterest.trim();
    if (t && !form.interests.includes(t)) {
      update('interests', [...form.interests, t]);
      setNewInterest('');
    }
  };

  const removeInterest = (t: string) =>
    update('interests', form.interests.filter((x) => x !== t));

  const handleSave = async () => {
    setSaving(true);
    const ok = await saveProfile(form);
    setSaving(false);
    if (ok) {
      setEditing(false);
      refetch();
    }
  };

  const sectOptions =
    form.religion === 'الإسلام' ? MUSLIM_SECTS :
    form.religion === 'المسيحية' ? CHRISTIAN_SECTS :
    [...MUSLIM_SECTS, ...CHRISTIAN_SECTS];

  if (!editing && profile) {
    const z = zSign(profile.zodiac);
    return (
      <div className="space-y-5">
        <div className="glass-card glow-border p-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            <Avatar className="w-28 h-28 rounded-2xl border border-pink-500/30 ring-2 ring-pink-500/20">
              <AvatarImage src={profile.avatar} alt={profile.name} />
              <AvatarFallback className="rounded-2xl bg-gradient-to-br from-pink-500 to-fuchsia-600 text-white text-3xl">
                {profile.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 text-center sm:text-start">
              <h2 className="text-3xl font-bold text-gradient-purple">{profile.name}</h2>
              <p className="text-pink-300 text-sm mt-1">
                {profile.age} سنة • {profile.maritalStatus} • {profile.country}، {profile.city}
              </p>
              <div className="flex flex-wrap gap-2 mt-3 justify-center sm:justify-start">
                <span className="tag-chip text-pink-200">
                  <Moon className="w-3 h-3 text-amber-300" /> {zodiacName(profile.zodiac)}
                </span>
                <span className="tag-chip text-gray-300">
                  <Ruler className="w-3 h-3" /> {profile.height} سم
                </span>
                <span className="tag-chip text-gray-300">{profile.religion} • {profile.sect}</span>
              </div>
            </div>
            <Button
              onClick={() => setEditing(true)}
              variant="outline"
              className="bg-white/5 border-white/10 text-foreground hover:bg-white/10 shrink-0"
            >
              <Edit3 className="w-4 h-4 ms-2" /> تعديل
            </Button>
          </div>
        </div>
        <div className="glass-card p-6">
          <section className="mb-5">
            <h3 className="text-gold text-sm font-bold mb-2 flex items-center gap-2">
              <Sun className="w-4 h-4" /> نبذة عني
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">{profile.bio}</p>
          </section>
          <section className="mb-5">
            <h3 className="text-gold text-sm font-bold mb-2 flex items-center gap-2">
              <Heart className="w-4 h-4" /> أبحث عن
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">{profile.lookingFor}</p>
          </section>
          <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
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
            <InfoTile icon={<Briefcase className="w-3.5 h-3.5" />} label="الوضع" value={profile.workWith} />
          </section>
          <section className="mt-5">
            <h3 className="text-gold text-sm font-bold mb-2">الاهتمامات</h3>
            <div className="flex flex-wrap gap-1.5">
              {profile.interests.map((t) => (
                <span key={t} className="tag-chip text-pink-100">{t}</span>
              ))}
            </div>
          </section>
          {profile.photos && profile.photos.length > 0 && (
            <section className="mt-5">
              <h3 className="text-gold text-sm font-bold mb-2 flex items-center gap-2">
                <Camera className="w-4 h-4" /> صوري
              </h3>
              <div className="grid grid-cols-4 gap-2">
                {profile.photos.map((url, i) => (
                  <div key={i} className="aspect-square rounded-xl overflow-hidden border border-white/10">
                    <Image src={url} alt="" width={200} height={200} className="w-full h-full object-cover" unoptimized onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card glow-border p-6">
      <div className="flex items-center gap-2 text-pink-300 text-sm font-bold mb-5">
        <UserPlus className="w-4 h-4" /> {profile ? 'تعديل الملف الشخصي' : 'إنشاء ملف شخصي'}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Field label="الاسم">
          <Input
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="الاسم الكامل"
            className="bg-white/5 border-white/10 text-foreground placeholder:text-gray-500"
          />
        </Field>
        <Field label="العمر">
          <Input
            type="number"
            min={18}
            max={99}
            value={form.age}
            onChange={(e) => update('age', Number(e.target.value))}
            className="bg-white/5 border-white/10 text-foreground"
          />
        </Field>
        <Field label="الجنس">
          <Select value={form.gender} onValueChange={(v) => update('gender', v as 'male' | 'female')}>
            <SelectTrigger className="bg-white/5 border-white/10 text-foreground">
              <SelectValue />
            </SelectTrigger>
            <SelectContent >
              <SelectItem value="male">ذكر</SelectItem>
              <SelectItem value="female">أنثى</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field label="البلد">
          <Select value={form.country} onValueChange={(v) => update('country', v)}>
            <SelectTrigger className="bg-white/5 border-white/10 text-foreground">
              <SelectValue placeholder="اختر بلدك" />
            </SelectTrigger>
            <SelectContent >
              {ARAB_COUNTRIES.map((c) => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field label="المدينة">
          <Input
            value={form.city}
            onChange={(e) => update('city', e.target.value)}
            placeholder="المدينة"
            className="bg-white/5 border-white/10 text-foreground placeholder:text-gray-500"
          />
        </Field>
        <Field label="الحالة الاجتماعية">
          <Select value={form.maritalStatus} onValueChange={(v) => update('maritalStatus', v)}>
            <SelectTrigger className="bg-white/5 border-white/10 text-foreground">
              <SelectValue placeholder="اختر" />
            </SelectTrigger>
            <SelectContent >
              {MARITAL_STATUSES.map((m) => (
                <SelectItem key={m} value={m}>{m}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field label="التعليم">
          <Select value={form.education} onValueChange={(v) => update('education', v)}>
            <SelectTrigger className="bg-white/5 border-white/10 text-foreground">
              <SelectValue placeholder="اختر" />
            </SelectTrigger>
            <SelectContent >
              {EDUCATION_LEVELS.map((e) => (
                <SelectItem key={e} value={e}>{e}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field label="المهنة">
          <Input
            value={form.job}
            onChange={(e) => update('job', e.target.value)}
            placeholder="مثال: مهندس"
            className="bg-white/5 border-white/10 text-foreground placeholder:text-gray-500"
          />
        </Field>
        <Field label="الطول (سم)">
          <Input
            type="number"
            value={form.height}
            onChange={(e) => update('height', Number(e.target.value))}
            className="bg-white/5 border-white/10 text-foreground"
          />
        </Field>
        <Field label="الوزن (كغم)">
          <Input
            type="number"
            value={form.weight}
            onChange={(e) => update('weight', Number(e.target.value))}
            className="bg-white/5 border-white/10 text-foreground"
          />
        </Field>
        <Field label="الديانة">
          <Select value={form.religion} onValueChange={(v) => update('religion', v)}>
            <SelectTrigger className="bg-white/5 border-white/10 text-foreground">
              <SelectValue placeholder="اختر" />
            </SelectTrigger>
            <SelectContent >
              {RELIGIONS.map((r) => (
                <SelectItem key={r} value={r}>{r}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field label="المذهب">
          <Select value={form.sect} onValueChange={(v) => update('sect', v)}>
            <SelectTrigger className="bg-white/5 border-white/10 text-foreground">
              <SelectValue placeholder="اختر" />
            </SelectTrigger>
            <SelectContent >
              {sectOptions.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field label="مستوى الصلاة">
          <Select value={form.prayer} onValueChange={(v) => update('prayer', v)}>
            <SelectTrigger className="bg-white/5 border-white/10 text-foreground">
              <SelectValue placeholder="اختر" />
            </SelectTrigger>
            <SelectContent >
              {PRAYER_LEVELS.map((p) => (
                <SelectItem key={p} value={p}>{p}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        {form.gender === 'female' && (
          <Field label="الحجاب">
            <Select value={form.hijab} onValueChange={(v) => update('hijab', v)}>
              <SelectTrigger className="bg-white/5 border-white/10 text-foreground">
                <SelectValue placeholder="اختر" />
              </SelectTrigger>
              <SelectContent >
                {HIJAB_LEVELS_FEMALE.map((h) => (
                  <SelectItem key={h} value={h}>{h}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        )}
        <Field label="التدخين">
          <Select value={form.smoking} onValueChange={(v) => update('smoking', v)}>
            <SelectTrigger className="bg-white/5 border-white/10 text-foreground">
              <SelectValue placeholder="اختر" />
            </SelectTrigger>
            <SelectContent >
              {SMOKING_LEVELS.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field label="برجك">
          <ZodiacSignSelect
            value={form.zodiac}
            onChange={(v) => update('zodiac', v)}
            placeholder="اختر برجك"
          />
        </Field>
        <Field label="الأطفال">
          <Select value={form.children} onValueChange={(v) => update('children', v)}>
            <SelectTrigger className="bg-white/5 border-white/10 text-foreground">
              <SelectValue placeholder="اختر" />
            </SelectTrigger>
            <SelectContent >
              <SelectItem value="لدي أطفال">لدي أطفال</SelectItem>
              <SelectItem value="أرغب بأطفال">أرغب بأطفال</SelectItem>
              <SelectItem value="لا أرغب">لا أرغب</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field label="وضع العمل">
          <Select value={form.workWith} onValueChange={(v) => update('workWith', v)}>
            <SelectTrigger className="bg-white/5 border-white/10 text-foreground">
              <SelectValue placeholder="اختر" />
            </SelectTrigger>
            <SelectContent >
              <SelectItem value="يدرس">يدرس</SelectItem>
              <SelectItem value="يعمل">يعمل</SelectItem>
              <SelectItem value="يدرس ويعمل">يدرس ويعمل</SelectItem>
            </SelectContent>
          </Select>
        </Field>
      </div>
      <div className="mt-4 space-y-1.5">
        <label className="text-xs text-gray-400 block">نبذة عني</label>
        <textarea
          value={form.bio}
          onChange={(e) => update('bio', e.target.value)}
          placeholder="اكتب نبذة قصيرة عن نفسك..."
          className="w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 text-sm text-foreground placeholder:text-gray-500 focus:border-pink-500 outline-none min-h-[80px]"
        />
      </div>
      <div className="mt-4 space-y-1.5">
        <label className="text-xs text-gray-400 block">ما أبحث عنه</label>
        <textarea
          value={form.lookingFor}
          onChange={(e) => update('lookingFor', e.target.value)}
          placeholder="صف ما تبحث عنه في شريك الحياة..."
          className="w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 text-sm text-foreground placeholder:text-gray-500 focus:border-pink-500 outline-none min-h-[60px]"
        />
      </div>
      <div className="mt-4 space-y-1.5">
        <label className="text-xs text-gray-400 block">الاهتمامات</label>
        <div className="flex gap-2">
          <Input
            value={newInterest}
            onChange={(e) => setNewInterest(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addInterest(); } }}
            placeholder="أضف اهتماماً..."
            className="bg-white/5 border-white/10 text-foreground placeholder:text-gray-500"
          />
          <Button
            onClick={addInterest}
            variant="outline"
            className="bg-white/5 border-white/10 text-foreground hover:bg-white/10"
          >
            إضافة
          </Button>
        </div>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {form.interests.map((t) => (
            <span key={t} className="tag-chip text-pink-100 inline-flex items-center gap-1">
              {t}
              <button onClick={() => removeInterest(t)} className="text-pink-300 hover:text-pink-200" aria-label="حذف">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      </div>
      <div className="mt-4 space-y-1.5">
        <label className="text-xs text-gray-400 block">الصور (حتى 5 صور)</label>
        <div className="flex flex-wrap gap-3">
          {(form.photos || []).map((url, i) => (
            <div key={i} className="relative w-24 h-24 rounded-xl overflow-hidden border border-white/10 group">
              <Image src={url} alt="" width={200} height={200} className="w-full h-full object-cover" unoptimized onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
              <button
                onClick={() => update('photos', (form.photos || []).filter((_, j) => j !== i))}
                className="absolute top-1 end-1 w-5 h-5 bg-red-500/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="حذف الصورة"
              >
                <X className="w-3 h-3 text-white" />
              </button>
            </div>
          ))}
          {(form.photos || []).length < 5 && (
            <label className="w-24 h-24 rounded-xl border-2 border-dashed border-white/10 flex items-center justify-center cursor-pointer hover:border-pink-500/50 transition-colors">
              <Camera className="w-6 h-6 text-gray-500" />
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const MAX_PHOTO_SIZE = 5 * 1024 * 1024;
                  if (file.size > MAX_PHOTO_SIZE) {
                    toast.error('حجم الصورة يتجاوز 5 ميغابايت');
                    e.target.value = '';
                    return;
                  }
                  const reader = new FileReader();
                  reader.onload = (ev) => {
                    setForm((prev) => {
                      const urls = prev.photos || [];
                      if (urls.length < 5) return { ...prev, photos: [...urls, ev.target?.result as string] };
                      return prev;
                    });
                  };
                  reader.readAsDataURL(file);
                  e.target.value = '';
                }}
              />
            </label>
          )}
        </div>
        <p className="text-[10px] text-gray-500 mt-1">يمكنك رفع الصور من جهازك (بحد أقصى 5)</p>
      </div>
      <div className="flex gap-3 mt-6 justify-end">
        {profile && (
          <Button
            variant="outline"
            onClick={() => { setEditing(false); setForm(profile); }}
            className="bg-white/5 border-white/10 text-foreground hover:bg-white/10"
          >
            إلغاء
          </Button>
        )}
        <Button
          onClick={handleSave}
          disabled={saving}
          className="bg-gradient-to-r rtl:bg-gradient-to-l from-pink-500 to-fuchsia-600 hover:from-pink-400 hover:to-fuchsia-500 text-white border-0"
        >
          {saving ? <Loader2 className="w-4 h-4 ms-2 animate-spin" /> : <Save className="w-4 h-4 ms-2" />}
          حفظ
        </Button>
      </div>
    </div>
  );
}
