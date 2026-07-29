'use client';

import * as React from 'react';
import { toast } from 'sonner';
import { get, put } from './api';
import { avatarUrl } from './helpers';
import type { SodfaProfileData } from '../types';

export function useProfile() {
  const [profile, setProfile] = React.useState<SodfaProfileData | null>(null);
  const [loading, setLoading] = React.useState(true);
  const abortRef = React.useRef<AbortController | null>(null);

  const fetchProfile = React.useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    const effectiveSignal = signal || abortRef.current?.signal;
    const { data } = await get<{ success: boolean; profile: SodfaProfileData }>('/api/sodfa/profile', effectiveSignal);
    if (!effectiveSignal?.aborted) {
      if (data?.profile) setProfile(data.profile);
      else setProfile(null);
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    fetchProfile(controller.signal);
    return () => { abortRef.current?.abort(); };
  }, [fetchProfile]);

  const saveProfile = React.useCallback(async (p: SodfaProfileData) => {
    const { data, error: saveError } = await put<{ success: boolean; profile: SodfaProfileData }>('/api/sodfa/profile', {
      ...p,
      avatar: p.avatar || avatarUrl(p.name),
      id: profile?.id || '',
    });
    if (data?.profile) {
      setProfile(data.profile);
      toast.success('تم حفظ الملف الشخصي');
      return true;
    }
    toast.error(saveError || 'فشل الحفظ');
    return false;
  }, [profile]);

  return { profile, loading, saveProfile, refetch: fetchProfile };
}
