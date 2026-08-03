# Complete End-to-End Production Guide: Live Sports + Audience Chat App

Here is the **complete, end-to-end blueprint and production documentation** for building your zero-cost Live Sports + Audience Chat app.

By utilizing **Supabase (Free Tier)**, **Expo Native Engine**, **Adsterra**, and **TheSportsDB (Free Multi-Sport API)**, your operating cost is **$0.00/month**—meaning 100% of your Adsterra ad revenue is pure passive profit.

---

## Architecture Blueprint ($0 Tech Stack)

```
┌─────────────────────────────────────────────────────────┐
│               100% FREE BACKEND & DATA                  │
│                                                         │
│  [ TheSportsDB API ]       [ Supabase Free Tier ]       │
│  (Multi-sport info,        (Live .m3u8 URLs, Realtime   │
│   schedules & scores)       WebSockets & Chat messages) │
└───────────┬────────────────────────────┬────────────────┘
            │                            │
            └──────────────┬─────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│              REACT NATIVE EXPO APP (CLIENT)             │
│                                                         │
│  • Video Engine: expo-video (Ultra-fast HLS .m3u8)     │
│  • Audience Fun: Supabase Realtime WebSocket Chat       │
│  • Multi-Sport Info: Tabbed Dashboard (Football, etc.)  │
│  • Passive Income: Adsterra WebView Banner & Popunders  │
└─────────────────────────────────────────────────────────┘
```

---

## 1. Supabase Database Setup ($0 Tier)

Run this SQL in your **Supabase SQL Editor**. It creates tables for **multi-sport matches** and **sub-100ms real-time chat**.

```sql
-- 1. Multi-Sport Matches Table (Stores video streams & live info)
CREATE TABLE public.matches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sport_category TEXT DEFAULT 'Soccer', -- Soccer, Basketball, Cricket, F1, etc.
    team_a TEXT NOT NULL,
    team_b TEXT NOT NULL,
    team_a_logo TEXT,
    team_b_logo TEXT,
    score TEXT DEFAULT '0 - 0',
    status TEXT DEFAULT 'LIVE', -- LIVE, UPCOMING, ENDED
    stream_url TEXT NOT NULL,   -- Direct .m3u8 HLS stream URL
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Audience Chat Messages Table
CREATE TABLE public.chat_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    match_id UUID REFERENCES public.matches(id) ON DELETE CASCADE,
    user_name TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Enable Realtime Engine on Chat Table
ALTER PUBLICATION supabase_realtime ADD TABLE chat_messages;

-- 4. Enable Public Read/Write Policies (No authentication overhead)
ALTER TABLE public.matches ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public Read Matches" ON public.matches FOR SELECT USING (true);

ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public Read Chat" ON public.chat_messages FOR SELECT USING (true);
CREATE POLICY "Public Insert Chat" ON public.chat_messages FOR INSERT WITH CHECK (true);
```

---

## 2. Project Setup & Dependencies

Initialize your Expo app and install the zero-cost libraries:

```bash
# 1. Create project
npx create-expo-app LiveSportsApp --template blank
cd LiveSportsApp

# 2. Install high-performance native video & WebView
npx expo install expo-video react-native-webview

# 3. Install Supabase & Async Storage
npm install @supabase/supabase-js @react-native-async-storage/async-storage react-native-url-polyfill
```

Add `expo-video` plugin to `app.json`:

```json
{
  "expo": {
    "name": "Live Sports FanZone",
    "slug": "live-sports-fanzone",
    "plugins": [
      [
        "expo-video",
        { "supportsPictureInPicture": true }
      ]
    ]
  }
}
```

---

## 3. Production Code Base

### 3.1 Supabase & Sports API Service (`src/services/api.ts`)

Fetches both your live video feeds from Supabase AND multi-sport schedules/info from **TheSportsDB (Free Tier)**.

```typescript
import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://YOUR_PROJECT_ID.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { storage: AsyncStorage, autoRefreshToken: true, persistSession: true },
});

// Free Sports Data Service (No API Key required for basic free endpoints)
export class SportsDataService {
  // Fetch upcoming fixtures from TheSportsDB (e.g., EPL League ID 4328)
  static async getUpcomingFixtures(leagueId: string = '4328') {
    try {
      const res = await fetch(`https://www.thesportsdb.com/api/v1/json/3/eventsnext.php?id=${leagueId}`);
      const data = await res.json();
      return data.events || [];
    } catch (e) {
      console.error('Sports API Error:', e);
      return [];
    }
  }
}
```

---

### 3.2 Live HLS Video Player (`src/components/LivePlayer.tsx`)

```tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';

interface Props {
  streamUrl: string;
}

export const LivePlayer: React.FC<Props> = ({ streamUrl }) => {
  const player = useVideoPlayer(streamUrl, (p) => {
    p.loop = true;
    p.play();
  });

  return (
    <View style={styles.container}>
      <VideoView
        style={styles.video}
        player={player}
        allowsFullscreen
        allowsPictureInPicture
        contentFit="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { width: '100%', height: 220, backgroundColor: '#000' },
  video: { width: '100%', height: '100%' },
});
```

---

### 3.3 Audience Interactive Realtime Chat (`src/components/LiveAudienceChat.tsx`)

Supports instant real-time message broadcasting and quick reaction emojis for maximum audience interaction.

```tsx
import React, { useEffect, useState, useRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, FlatList,
  StyleSheet, KeyboardAvoidingView, Platform
} from 'react-native';
import { supabase } from '../services/api';

interface Message {
  id: string;
  user_name: string;
  message: string;
}

export const LiveAudienceChat = ({ matchId }: { matchId: string }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [userName] = useState(`Fan_${Math.floor(1000 + Math.random() * 9000)}`);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    // 1. Fetch initial chat history
    supabase
      .from('chat_messages')
      .select('*')
      .eq('match_id', matchId)
      .order('created_at', { ascending: true })
      .limit(40)
      .then(({ data }) => { if (data) setMessages(data); });

    // 2. Subscribe to Supabase WebSockets
    const channel = supabase
      .channel(`room_${matchId}`)
      .on('postgres_changes', 
        { event: 'INSERT', schema: 'public', table: 'chat_messages', filter: `match_id=eq.${matchId}` },
        (payload) => setMessages((prev) => [...prev, payload.new as Message])
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [matchId]);

  const sendMessage = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;
    if (!textToSend) setInput('');

    await supabase.from('chat_messages').insert([
      { match_id: matchId, user_name: userName, message: text.trim() }
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={260}
    >
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        renderItem={({ item }) => (
          <View style={styles.msgRow}>
            <Text style={styles.user}>{item.user_name}: </Text>
            <Text style={styles.msg}>{item.message}</Text>
          </View>
        )}
      />

      {/* Quick Reaction Emoji Bar for Fun */}
      <View style={styles.reactionBar}>
        {['🔥', '⚽', '🎯', '🚩', '😱', '👏'].map((emoji) => (
          <TouchableOpacity key={emoji} onPress={() => sendMessage(emoji)} style={styles.emojiBtn}>
            <Text style={{ fontSize: 16 }}>{emoji}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Input Field */}
      <View style={styles.inputBar}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Banter with fans..."
          placeholderTextColor="#64748B"
        />
        <TouchableOpacity style={styles.sendBtn} onPress={() => sendMessage()}>
          <Text style={styles.sendTxt}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0F17', paddingHorizontal: 10 },
  msgRow: { flexDirection: 'row', flexWrap: 'wrap', marginVertical: 3 },
  user: { color: '#00F0FF', fontWeight: 'bold', fontSize: 13 },
  msg: { color: '#FFFFFF', fontSize: 13 },
  reactionBar: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 6 },
  emojiBtn: { backgroundColor: '#151C28', padding: 6, borderRadius: 12 },
  inputBar: { flexDirection: 'row', paddingVertical: 6, borderTopWidth: 1, borderTopColor: '#1E2738' },
  input: { flex: 1, height: 38, backgroundColor: '#151C28', borderRadius: 19, paddingHorizontal: 14, color: '#FFF' },
  sendBtn: { marginLeft: 8, backgroundColor: '#00F0FF', paddingHorizontal: 16, borderRadius: 19, justifyContent: 'center' },
  sendTxt: { color: '#0B0F17', fontWeight: 'bold' },
});
```

---

### 3.4 Adsterra Monetization Engine (`src/components/AdsterraBanner.tsx`)

Renders Adsterra ads smoothly inside an isolated, non-blocking native container.

```tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

export const AdsterraBanner = ({ adKey }: { adKey: string }) => {
  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
      <body style="margin:0;padding:0;background:#0B0F17;display:flex;justify-content:center;align-items:center;">
        <script type="text/javascript">
          atOptions = { 'key' : '${adKey}', 'format' : 'iframe', 'height' : 50, 'width' : 320, 'params' : {} };
        </script>
        <script type="text/javascript" src="//www.highperformanceformat.com/${adKey}/invoke.js"></script>
      </body>
    </html>
  `;

  return (
    <View style={styles.adBox}>
      <WebView source={{ html: htmlContent }} style={{ backgroundColor: 'transparent' }} scrollEnabled={false} />
    </View>
  );
};

const styles = StyleSheet.create({
  adBox: { height: 55, width: '100%', backgroundColor: '#0B0F17', borderTopWidth: 1, borderTopColor: '#1E2738' },
});
```

---

### 3.5 Master Application Screen (`App.tsx`)

Combines **Live Player**, **Match Info / Schedule Tabs**, **Realtime Chat**, and **Adsterra Monetization**.

```tsx
import React, { useEffect, useState } from 'react';
import { SafeAreaView, View, Text, StyleSheet, StatusBar, TouchableOpacity, FlatList } from 'react-native';
import { supabase, SportsDataService } from './src/services/api';
import { LivePlayer } from './src/components/LivePlayer';
import { LiveAudienceChat } from './src/components/LiveAudienceChat';
import { AdsterraBanner } from './src/components/AdsterraBanner';

export default function App() {
  const [activeTab, setActiveTab] = useState<'LIVE' | 'INFO'>('LIVE');
  const [liveMatch, setLiveMatch] = useState<any>(null);
  const [upcomingEvents, setUpcomingEvents] = useState<any[]>([]);

  useEffect(() => {
    // 1. Fetch current live match from Supabase
    supabase.from('matches').select('*').eq('status', 'LIVE').limit(1).single()
      .then(({ data }) => { if (data) setLiveMatch(data); });

    // 2. Fetch multi-sport upcoming info from TheSportsDB
    SportsDataService.getUpcomingFixtures('4328').then((events) => setUpcomingEvents(events));
  }, []);

  if (!liveMatch) return null;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0B0F17" />

      {/* 1. Live Header */}
      <View style={styles.header}>
        <Text style={styles.liveBadge}>LIVE</Text>
        <Text style={styles.title}>{liveMatch.team_a} vs {liveMatch.team_b}</Text>
      </View>

      {/* 2. Expo Native Video Stream Player */}
      <LivePlayer streamUrl={liveMatch.stream_url} />

      {/* 3. Tab Switcher (Live Fan Chat vs Match Info) */}
      <View style={styles.tabBar}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'LIVE' && styles.activeTab]} 
          onPress={() => setActiveTab('LIVE')}
        >
          <Text style={styles.tabTxt}>🔥 Fan Chat</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'INFO' && styles.activeTab]} 
          onPress={() => setActiveTab('INFO')}
        >
          <Text style={styles.tabTxt}>📅 Match Info & Schedule</Text>
        </TouchableOpacity>
      </View>

      {/* 4. Tab Content */}
      <View style={{ flex: 1 }}>
        {activeTab === 'LIVE' ? (
          <LiveAudienceChat matchId={liveMatch.id} />
        ) : (
          <FlatList
            data={upcomingEvents}
            keyExtractor={(item) => item.idEvent}
            renderItem={({ item }) => (
              <View style={styles.infoCard}>
                <Text style={styles.infoLeague}>{item.strLeague}</Text>
                <Text style={styles.infoMatch}>{item.strEvent}</Text>
                <Text style={styles.infoTime}>{item.strDate} • {item.strTime}</Text>
              </View>
            )}
          />
        )}
      </View>

      {/* 5. Passive Revenue Banner */}
      <AdsterraBanner adKey="YOUR_ADSTERRA_ZONE_KEY" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0F17' },
  header: { height: 44, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, backgroundColor: '#151C28' },
  liveBadge: { backgroundColor: '#E11D48', color: '#FFF', fontSize: 10, fontWeight: 'bold', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, marginRight: 8 },
  title: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },
  tabBar: { flexDirection: 'row', backgroundColor: '#151C28', borderBottomWidth: 1, borderBottomColor: '#1E2738' },
  tab: { flex: 1, paddingVertical: 10, alignItems: 'center' },
  activeTab: { borderBottomWidth: 2, borderBottomColor: '#00F0FF' },
  tabTxt: { color: '#FFF', fontWeight: 'bold', fontSize: 13 },
  infoCard: { backgroundColor: '#151C28', padding: 12, marginHorizontal: 12, marginVertical: 6, borderRadius: 8 },
  infoLeague: { color: '#00F0FF', fontSize: 11, fontWeight: 'bold' },
  infoMatch: { color: '#FFF', fontSize: 13, fontWeight: 'bold', marginVertical: 2 },
  infoTime: { color: '#94A3B8', fontSize: 11 },
});
```

---

## 4. Zero-Cost APK Build & Passive Monetization

### Building the APK for $0 (EAS Free Tier)

Create an `eas.json` file in the project root:

```json
{
  "cli": { "version": ">= 3.0.0" },
  "build": {
    "preview": {
      "android": { "buildType": "apk" }
    }
  }
}
```

Run this command in your terminal to generate a standalone Android `.apk` binary:

```bash
npx eas-cli build --platform android --profile preview
```

### Maximizing Adsterra Revenue

1. Register on **Adsterra** as a Publisher.
2. Create two zones for your app:
   * **In-App Banner (320x50):** Paste the Key into `AdsterraBanner.tsx`.
   * **Social Bar / Popunder:** Triggers high-CPM payouts when users navigate or send messages.
3. Distribute the compiled `.apk` on **Telegram Channels**, **WordPress / Blogger websites**, or **TikTok / Instagram Reels short clips**, pointing users to your direct APK download link.
