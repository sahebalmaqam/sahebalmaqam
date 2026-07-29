'use client';

import * as React from 'react';
import {
  Heart,
  Loader2,
  Bell,
  Check,
  Ban,
} from 'lucide-react';
import { Button } from '@/shared/ui/button';
import { Badge } from '@/shared/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/shared/ui/avatar';
import { toast } from 'sonner';
import { get, post } from '../lib/api';
import type { LikeData } from '../types';

export function LikesMatchesTab() {
  const [tab, setTab] = React.useState<'likes' | 'matches'>('likes');
  const [likes, setLikes] = React.useState<LikeData[]>([]);
  const [matches, setMatches] = React.useState<LikeData[]>([]);
  const [loading, setLoading] = React.useState(true);
  const abortRef = React.useRef<AbortController | null>(null);

  const fetchData = React.useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    try {
      const [likesResp, matchesResp] = await Promise.all([
        get<{ success: boolean; data: LikeData[] }>('/api/sodfa/likes/received', signal),
        get<{ success: boolean; data: LikeData[] }>('/api/sodfa/matches', signal),
      ]);
      if (!signal?.aborted) {
        if (likesResp.data?.data) setLikes(likesResp.data.data);
        if (matchesResp.data?.data) setMatches(matchesResp.data.data);
      }
    } catch {
      if (!signal?.aborted) {
        toast.error('فشل تحميل البيانات');
      }
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    fetchData(controller.signal);
    return () => { abortRef.current?.abort(); };
  }, [fetchData]);

  const processingRef = React.useRef(new Set<string>());

  const handleAccept = async (profileId: string) => {
    if (processingRef.current.has(profileId)) return;
    processingRef.current.add(profileId);
    const { error } = await post('/api/sodfa/like/accept', { profileId });
    processingRef.current.delete(profileId);
    if (error) { toast.error(error); return; }
    toast.success('تم القبول! تهانينا على التوافق');
    fetchData();
  };

  const handleReject = async (profileId: string) => {
    if (processingRef.current.has(profileId)) return;
    processingRef.current.add(profileId);
    const { error } = await post('/api/sodfa/like/reject', { profileId });
    processingRef.current.delete(profileId);
    if (error) { toast.error(error); return; }
    toast.success('تم الرفض');
    fetchData();
  };

  const currentData = tab === 'likes' ? likes : matches;

  return (
    <div className="space-y-5">

      <div className="flex gap-2">
        <Button
          variant={tab === 'likes' ? 'default' : 'outline'}
          onClick={() => setTab('likes')}
           className={tab === 'likes'
            ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-pink-500 to-fuchsia-600 text-white border-0'
            : 'bg-white/5 border-white/10 text-foreground hover:bg-white/10'
          }
        >
          <Bell className="w-4 h-4 ms-1.5" /> من أعجب بي ({likes.length})
        </Button>
        <Button
          variant={tab === 'matches' ? 'default' : 'outline'}
          onClick={() => setTab('matches')}
          className={tab === 'matches'
            ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-pink-500 to-fuchsia-600 text-white border-0'
            : 'bg-white/5 border-white/10 text-foreground hover:bg-white/10'
          }
        >
          <Heart className="w-4 h-4 ms-1.5" /> المتوافقون ({matches.length})
        </Button>
      </div>

      {loading ? (
        <div className="glass-card p-14 text-center">
          <Loader2 className="w-8 h-8 mx-auto animate-spin text-pink-400" />
          <p className="text-gray-400 mt-3">جاري التحميل...</p>
        </div>
      ) : currentData.length === 0 ? (
        <div className="glass-card p-14 text-center">
          <Heart className="w-10 h-10 mx-auto mb-3 opacity-40 text-pink-400" />
          <p className="text-gray-400">
            {tab === 'likes' ? 'لا يوجد إعجابات بعد' : 'لا يوجد توافق بعد'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {currentData.map((item) => (
            <div key={item.id} className="glass-card glow-border p-4 flex items-start gap-3">
              <Avatar className="w-14 h-14 rounded-2xl border border-pink-500/20">
                <AvatarImage src={item.avatar} alt={item.name} />
                <AvatarFallback className="rounded-2xl bg-gradient-to-br from-pink-500 to-fuchsia-600 text-white">
                  {item.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-foreground">{item.name}</h4>
                <p className="text-xs text-gray-400">{item.age} سنة • {item.country}</p>
                <p className="text-xs text-gray-500 mt-1 line-clamp-1">{item.bio}</p>
                {item.mutual && (
                  <Badge variant="outline" className="mt-2 bg-pink-500/10 border-pink-400/30 text-pink-200 text-[10px]">
                    <Heart className="w-3 h-3 ms-1" /> إعجاب متبادل
                  </Badge>
                )}
              </div>
              {tab === 'likes' && (
                <div className="flex gap-1 shrink-0">
                  <Button
                    size="sm"
                    onClick={() => handleAccept(item.profileId)}
                    className="bg-gradient-to-r rtl:bg-gradient-to-l from-green-500 to-emerald-600 text-white border-0"
                    aria-label="قبول"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span className="sr-only">قبول</span>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleReject(item.profileId)}
                    className="bg-white/5 border-white/10 text-foreground hover:bg-white/10"
                    aria-label="رفض"
                  >
                    <Ban className="w-3.5 h-3.5" />
                    <span className="sr-only">رفض</span>
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
