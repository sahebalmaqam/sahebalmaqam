'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  PhoneCall,
  PhoneOff,
  Video,
  VideoOff,
  Mic,
  MicOff,
  Bell,
  Loader2,
} from 'lucide-react';
import { Button } from '@/shared/ui/button';
import { toast } from 'sonner';
import { get, post } from '../lib/api';
import type { CallStatus } from '../types';

interface TurnCredentials {
  url: string;
  username: string;
  credential: string;
  expiresIn: number;
  fetchedAt: number;
}

let cachedTurn: TurnCredentials | null = null;

async function fetchTurnCredentials(): Promise<RTCIceServer | null> {
  const now = Date.now();
  if (cachedTurn && now - cachedTurn.fetchedAt < (cachedTurn.expiresIn - 300) * 1000) {
    return { urls: cachedTurn.url, username: cachedTurn.username, credential: cachedTurn.credential };
  }
  try {
    const res = await fetch('/api/sodfa/turn');
    const json = await res.json();
    if (!res.ok || !json.success || !json.url) return null;
    cachedTurn = { url: json.url, username: json.username, credential: json.credential, expiresIn: json.expiresIn, fetchedAt: now };
    return { urls: json.url, username: json.username, credential: json.credential };
  } catch {
    return null;
  }
}

export function CallsTab({
  activeConversationId,
  otherUserName,
  onEndCall,
}: {
  activeConversationId: string | null;
  otherUserName: string;
  onEndCall: () => void;
}) {
  const [status, setStatus] = React.useState<CallStatus>('idle');
  const [isMuted, setIsMuted] = React.useState(false);
  const [isVideo, setIsVideo] = React.useState(false);
  const [incomingCall, setIncomingCall] = React.useState<{ conversationId: string; callerName: string; callType: string } | null>(null);
  const localVideoRef = React.useRef<HTMLVideoElement>(null);
  const remoteVideoRef = React.useRef<HTMLVideoElement>(null);
  const peerRef = React.useRef<RTCPeerConnection | null>(null);
  const localStreamRef = React.useRef<MediaStream | null>(null);
  const checkIntervalRef = React.useRef<ReturnType<typeof setInterval> | null>(null);
  const activeConvIdRef = React.useRef(activeConversationId);
  const incomingCallRef = React.useRef(incomingCall);
  const isVideoRef = React.useRef(isVideo);
  const onEndCallRef = React.useRef(onEndCall);
  const callingRef = React.useRef(false);
  React.useEffect(() => {
    activeConvIdRef.current = activeConversationId;
    incomingCallRef.current = incomingCall;
    isVideoRef.current = isVideo;
    onEndCallRef.current = onEndCall;
  });

  const getIceConfig = React.useCallback(async (): Promise<RTCConfiguration> => {
    const servers: RTCIceServer[] = [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
    ];
    const turnServer = await fetchTurnCredentials();
    if (turnServer) servers.push(turnServer);
    return { iceServers: servers };
  }, []);

  React.useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const check = async () => {
      if (!active) return;
      const { data } = await get<{ success: boolean; session: { id: string; conversationId: string; callerName: string; callType: string; status: string } | null }>('/api/sodfa/call/incoming', controller.signal);
      if (data?.session) {
        setIncomingCall({ conversationId: data.session.conversationId, callerName: data.session.callerName, callType: data.session.callType });
      } else {
        setIncomingCall(null);
      }
    };
    const start = () => {
      if (checkIntervalRef.current) return;
      check();
      checkIntervalRef.current = setInterval(check, 5000);
    };
    const stop = () => {
      if (checkIntervalRef.current) { clearInterval(checkIntervalRef.current); checkIntervalRef.current = null; }
    };
    if (document.visibilityState === 'visible') start();
    const onVisibility = () => { if (document.visibilityState === 'visible') start(); else stop(); };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      active = false;
      stop();
      controller.abort();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const startLocalStream = async (video: boolean) => {
    try {
      if (localStreamRef.current) localStreamRef.current.getTracks().forEach((t) => t.stop());
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video });
      localStreamRef.current = stream;
      if (localVideoRef.current) localVideoRef.current.srcObject = stream;
      return stream;
    } catch {
      toast.error('تعذر الوصول إلى الكاميرا أو الميكروفون');
      return null;
    }
  };

  const createPeer = async (stream: MediaStream) => {
    const iceConfig = await getIceConfig();
    const pc = new RTCPeerConnection(iceConfig);
    stream.getTracks().forEach((track) => pc.addTrack(track, stream));
    pc.ontrack = (event) => {
      if (remoteVideoRef.current) remoteVideoRef.current.srcObject = event.streams[0] ?? null;
    };
    pc.onicecandidate = (event) => {
      if (event.candidate) {
        const convId = activeConvIdRef.current || incomingCallRef.current?.conversationId;
        if (!convId) return;
        post('/api/sodfa/call', {
          conversationId: convId,
          callType: isVideoRef.current ? 'video' : 'audio',
          action: 'ice-candidate',
          candidate: event.candidate.toJSON(),
        }).catch(() => {});
      }
    };
    pc.oniceconnectionstatechange = () => {
      if (pc.iceConnectionState === 'disconnected' || pc.iceConnectionState === 'failed') {
        endCall();
        toast.error('انقطع الاتصال');
      }
    };
    peerRef.current = pc;
    return pc;
  };

  const startCall = async (type: 'audio' | 'video') => {
    if (callingRef.current || status === 'outgoing' || status === 'active') {
      toast.error('مكالمة نشطة بالفعل');
      return;
    }
    callingRef.current = true;
    try {
      setIsVideo(type === 'video');
      const stream = await startLocalStream(type === 'video');
      if (!stream) return;
      const convId = activeConversationId;
      if (!convId) { toast.error('لا توجد محادثة نشطة'); return; }
      const pc = await createPeer(stream);
      setStatus('outgoing');
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      const { error } = await post('/api/sodfa/call', {
        conversationId: convId,
        callType: type,
        action: 'offer',
        offer: pc.localDescription,
      });
      if (error) { toast.error(error); endCall(); }
    } catch {
      toast.error('فشل بدء المكالمة');
      endCall();
    } finally {
      callingRef.current = false;
    }
  };

  const answerCall = async () => {
    if (!incomingCall) return;
    const stream = await startLocalStream(incomingCall.callType === 'video');
    if (!stream) return;
    try {
      setIsVideo(incomingCall.callType === 'video');
      const pc = await createPeer(stream);
      setStatus('active');
      setIncomingCall(null);
      const { data: offerResp } = await get<{ success: boolean; offer: RTCSessionDescriptionInit | null }>(`/api/sodfa/call/offer?conversationId=${incomingCall.conversationId}`);
      if (offerResp?.offer) {
        await pc.setRemoteDescription(new RTCSessionDescription(offerResp.offer));
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        await post('/api/sodfa/call', {
          conversationId: incomingCall.conversationId,
          callType: incomingCall.callType,
          action: 'answer',
          answer,
        });
      }
    } catch {
      toast.error('فشل الرد على المكالمة');
      endCall();
    }
  };

  const rejectCall = async () => {
    if (!incomingCall) return;
    try {
      await post('/api/sodfa/call', {
        conversationId: incomingCall.conversationId,
        callType: incomingCall.callType,
        action: 'reject',
      });
    } catch {
      // best-effort notify server
    }
    setIncomingCall(null);
    toast.success('تم رفض المكالمة');
  };

  const endCall = async () => {
    if (peerRef.current) {
      peerRef.current.close();
      peerRef.current = null;
    }
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((t) => t.stop());
      localStreamRef.current = null;
    }
    const convId = activeConvIdRef.current;
    if (convId) {
      try {
        await post('/api/sodfa/call', {
          conversationId: convId,
          callType: isVideoRef.current ? 'video' : 'audio',
          action: 'end',
        });
      } catch {
        // best-effort notify server
      }
    }
    setStatus('idle');
    setIsMuted(false);
    onEndCall();
  };

  const toggleMute = () => {
    if (localStreamRef.current) {
      const audioTrack = localStreamRef.current.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setIsMuted(!audioTrack.enabled);
      }
    }
  };

  const toggleVideo = async () => {
    const nextVideo = !isVideo;
    setIsVideo(nextVideo);
    const pc = peerRef.current;
    if (!pc || !localStreamRef.current) return;
    const sender = pc.getSenders().find((s) => s.track?.kind === 'video');
    if (nextVideo && !sender?.track) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: true });
        const videoTrack = stream.getVideoTracks()[0];
        if (videoTrack) {
          localStreamRef.current.addTrack(videoTrack);
          const videoSender = pc.getSenders().find((s) => s.track?.kind === 'video');
          if (videoSender) await videoSender.replaceTrack(videoTrack);
          if (localVideoRef.current) localVideoRef.current.srcObject = localStreamRef.current;
        }
      } catch {
        toast.error('تعذر الوصول إلى الكاميرا');
        setIsVideo(false);
      }
    } else if (!nextVideo && sender) {
      const track = localStreamRef.current.getVideoTracks()[0];
      if (track) {
        track.stop();
        localStreamRef.current.removeTrack(track);
      }
      await sender.replaceTrack(null);
    }
  };

  React.useEffect(() => {
    return () => {
      if (peerRef.current) peerRef.current.close();
      if (localStreamRef.current) localStreamRef.current.getTracks().forEach((t) => t.stop());
      const convId = activeConvIdRef.current || incomingCallRef.current?.conversationId;
      if (convId) {
        post('/api/sodfa/call', {
          conversationId: convId,
          callType: isVideoRef.current ? 'video' : 'audio',
          action: 'end',
        }).catch(() => {});
      }
      onEndCallRef.current();
    };
  }, []);

  return (
    <div className="space-y-5">
      {incomingCall && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card glow-border p-8 text-center relative"
        >
          <Bell className="w-16 h-16 mx-auto text-pink-400 animate-pulse mb-4" />
          <h3 className="text-2xl font-bold text-gradient-purple mb-2">مكالمة واردة</h3>
          <p className="text-pink-300 mb-6">{incomingCall.callerName} يتصل بك</p>
          <div className="flex gap-4 justify-center">
            <Button
              onClick={answerCall}
              className="bg-gradient-to-r rtl:bg-gradient-to-l from-green-500 to-emerald-600 text-white border-0 px-8"
            >
              <PhoneCall className="w-5 h-5 ms-2" /> رد
            </Button>
            <Button
              onClick={rejectCall}
              variant="outline"
              className="bg-white/5 border-red-500/30 text-red-300 hover:bg-red-500/10 px-8"
            >
              <PhoneOff className="w-5 h-5 ms-2" /> رفض
            </Button>
          </div>
        </motion.div>
      )}

      {status === 'outgoing' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card glow-border p-8 text-center"
        >
          <Loader2 className="w-16 h-16 mx-auto text-pink-400 animate-spin mb-4" />
          <h3 className="text-2xl font-bold text-gradient-purple mb-2">جاري الاتصال...</h3>
          <p className="text-pink-300 mb-6">{otherUserName}</p>
          <Button
            onClick={endCall}
            variant="outline"
            className="bg-white/5 border-red-500/30 text-red-300 hover:bg-red-500/10"
          >
            <PhoneOff className="w-5 h-5 ms-2" /> إنهاء
          </Button>
        </motion.div>
      )}

      {status === 'active' && (
        <div className="glass-card glow-border p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {isVideo && (
              <div className="aspect-video bg-black/50 rounded-xl overflow-hidden relative">
                <video ref={remoteVideoRef} autoPlay playsInline className="w-full h-full object-cover" />
                <span className="absolute bottom-2 end-2 text-xs text-white/60 bg-black/50 px-2 py-1 rounded">{otherUserName}</span>
              </div>
            )}
            <div className={`aspect-video bg-black/50 rounded-xl overflow-hidden relative ${!isVideo ? 'mx-auto max-w-[200px]' : ''}`}>
              <video ref={localVideoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
              <span className="absolute bottom-2 end-2 text-xs text-white/60 bg-black/50 px-2 py-1 rounded">أنت</span>
            </div>
          </div>
          {!isVideo && (
            <div className="text-center mb-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-500 to-fuchsia-600 flex items-center justify-center mx-auto mb-3">
                <PhoneCall className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-lg font-bold text-foreground">{otherUserName}</h3>
              <p className="text-xs text-gray-400">مكالمة صوتية</p>
            </div>
          )}
          <div className="flex items-center justify-center gap-4">
            <Button
              variant="outline"
              onClick={toggleVideo}
              className="bg-white/5 border-white/10 text-foreground hover:bg-white/10"
              aria-label={isVideo ? 'إيقاف الفيديو' : 'تشغيل الفيديو'}
            >
              {isVideo ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
            </Button>
            <Button
              variant="outline"
              onClick={toggleMute}
              className="bg-white/5 border-white/10 text-foreground hover:bg-white/10"
              aria-label={isMuted ? 'تشغيل الميكروفون' : 'إيقاف الميكروفون'}
            >
              {isMuted ? <MicOff className="w-5 h-5 text-red-400" /> : <Mic className="w-5 h-5" />}
            </Button>
            <Button
              onClick={endCall}
              className="bg-red-500 hover:bg-red-600 text-white border-0 rounded-full w-14 h-14"
              aria-label="إنهاء المكالمة"
            >
              <PhoneOff className="w-6 h-6" />
              <span className="sr-only">إنهاء المكالمة</span>
            </Button>
          </div>
        </div>
      )}

      {status === 'idle' && !incomingCall && (
        <div className="glass-card glow-border p-8 text-center">
          <Phone className="w-16 h-16 mx-auto text-pink-400 mb-4" />
          <h3 className="text-2xl font-bold text-gradient-purple mb-2">المكالمات الصوتية والمرئية</h3>
          <p className="text-gray-400 mb-6">
            يمكنك إجراء مكالمات صوتية أو مرئية مع من توافقت معهم. اختر محادثة من تبويب الرسائل ثم اضغط على زر الاتصال.
          </p>
          <div className="flex gap-4 justify-center">
            <Button
              disabled={!activeConversationId}
              onClick={() => startCall('audio')}
              className="bg-gradient-to-r rtl:bg-gradient-to-l from-pink-500 to-fuchsia-600 text-white border-0"
            >
              <Phone className="w-4 h-4 ms-2" /> اتصال صوتي
            </Button>
            <Button
              disabled={!activeConversationId}
              onClick={() => startCall('video')}
              className="bg-gradient-to-r rtl:bg-gradient-to-l from-purple-500 to-pink-600 text-white border-0"
            >
              <Video className="w-4 h-4 ms-2" /> اتصال فيديو
            </Button>
          </div>
          {!activeConversationId && (
            <p className="text-xs text-gray-500 mt-4">افتح محادثة من تبويب الرسائل لتفعيل المكالمات</p>
          )}
        </div>
      )}
    </div>
  );
}
