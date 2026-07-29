'use client';

import * as React from 'react';
import {
  Heart,
  Users,
  Mail,
  Phone,
  User,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import { toast } from 'sonner';
import { useProfile } from './lib/use-profile';
import { sectionMeta } from './lib/helpers';
import type { SodfaProfileData } from './types';
import { MyProfileTab } from './components/my-profile-tab';
import { BrowseProfilesTab } from './components/browse-profiles-tab';
import { LikesMatchesTab } from './components/likes-matches-tab';
import { MessagesTab } from './components/messages-tab';
import { CallsTab } from './components/calls-tab';
import { ProfileDetailDialog } from './components/profile-detail-dialog';

export function SodfaSection() {
  const { profile: myProfile } = useProfile();
  const [activeTab, setActiveTab] = React.useState('profile');
  const [detailProfile, setDetailProfile] = React.useState<SodfaProfileData | null>(null);
  const [detailDialogOpen, setDetailDialogOpen] = React.useState(false);
  const [callConvId, setCallConvId] = React.useState<string | null>(null);
  const [callUserName, setCallUserName] = React.useState('');

  const openProfile = (p: SodfaProfileData) => {
    setDetailProfile(p);
    setDetailDialogOpen(true);
  };

  const sendMessageTo = (p: SodfaProfileData) => {
    setActiveTab('messages');
    toast.success(`سيتم فتح محادثة مع ${p.name}`);
  };

  const startCallWith = (convId: string, userName: string) => {
    setCallConvId(convId);
    setCallUserName(userName);
    setActiveTab('calls');
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-10 sm:py-12" dir="rtl">
      <SectionHeader section={sectionMeta} />

      <Tabs dir="rtl" value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="bg-white/5 border border-white/10 h-auto p-1 flex flex-wrap gap-1 mb-6">
          <TabsTrigger
            value="profile"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:rtl:bg-gradient-to-l data-[state=active]:from-pink-500 data-[state=active]:to-fuchsia-600 data-[state=active]:text-white"
          >
            <User className="w-4 h-4 ms-1.5" />
            الملف الشخصي
          </TabsTrigger>
          <TabsTrigger
            value="browse"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:rtl:bg-gradient-to-l data-[state=active]:from-pink-500 data-[state=active]:to-fuchsia-600 data-[state=active]:text-white"
          >
            <Users className="w-4 h-4 ms-1.5" />
            تصفح الأعضاء
          </TabsTrigger>
          <TabsTrigger
            value="likes"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:rtl:bg-gradient-to-l data-[state=active]:from-pink-500 data-[state=active]:to-fuchsia-600 data-[state=active]:text-white"
          >
            <Heart className="w-4 h-4 ms-1.5" />
            الإعجابات
          </TabsTrigger>
          <TabsTrigger
            value="messages"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:rtl:bg-gradient-to-l data-[state=active]:from-pink-500 data-[state=active]:to-fuchsia-600 data-[state=active]:text-white"
          >
            <Mail className="w-4 h-4 ms-1.5" />
            الرسائل
          </TabsTrigger>
          <TabsTrigger
            value="calls"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:rtl:bg-gradient-to-l data-[state=active]:from-pink-500 data-[state=active]:to-fuchsia-600 data-[state=active]:text-white"
          >
            <Phone className="w-4 h-4 ms-1.5" />
            المكالمات
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <MyProfileTab />
        </TabsContent>

        <TabsContent value="browse">
          <BrowseProfilesTab
            onOpenProfile={openProfile}
            onSendMessage={sendMessageTo}
          />
        </TabsContent>

        <TabsContent value="likes">
          <LikesMatchesTab />
        </TabsContent>

        <TabsContent value="messages">
          <MessagesTab onStartCall={startCallWith} currentUserId={myProfile?.id || ''} />
        </TabsContent>

        <TabsContent value="calls">
          <CallsTab
            activeConversationId={callConvId}
            otherUserName={callUserName}
            onEndCall={() => setCallConvId(null)}
          />
        </TabsContent>
      </Tabs>

      <ProfileDetailDialog
        profile={detailProfile}
        open={detailDialogOpen}
        onClose={() => {
          setDetailDialogOpen(false);
          setDetailProfile(null);
        }}
        onSendMessage={() => {
          if (detailProfile) sendMessageTo(detailProfile);
          setDetailDialogOpen(false);
        }}
      />
    </section>
  );
}
