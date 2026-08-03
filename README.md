# Live Sports FanZone & Streaming Engine

## Complete Development Roadmap

**Project type:** React Native Android application
**Primary platform:** Android APK
**Core stack:** Expo, React Native, TypeScript, Supabase, expo-video, TheSportsDB
**Primary features:** Live sports video, real-time fan chat, fixtures, reactions, remote match management, monetization
**Target delivery:** MVP → Beta → Production-ready release

---

# 1. Project Goals

## Primary goals

Build a mobile sports engagement platform where users can:

- Open the app and discover an active live match
- Watch an authorized live HLS stream
- View match information and live status
- Join a real-time FanZone chat
- Send messages and quick emoji reactions
- Browse upcoming sports fixtures
- Receive remotely updated match information without reinstalling the APK
- Use the application without mandatory registration

## Business goals

- Keep the initial infrastructure cost as low as possible
- Use managed and free-tier services during MVP development
- Support remote content management through Supabase
- Create a foundation for future advertising and premium features
- Build a reusable architecture that supports multiple sports

## Important content requirement

The platform should only use streams, highlights, logos, and sports content that are owned, licensed, authorized, or legally embeddable. The application architecture should not depend on unauthorized broadcasts or copyrighted streams without permission.

---

# 2. Product Scope

## MVP scope

The first release should contain:

1. Live match discovery
2. HLS video playback
3. Live match header
4. Team names and scores
5. Match status and elapsed time
6. Real-time FanZone chat
7. Quick emoji reactions
8. Upcoming fixture list
9. Anonymous temporary fan identity
10. Remote match configuration
11. Basic moderation controls
12. Android APK build

## Out of scope for MVP

These features should be postponed:

- User accounts
- Social login
- User profiles
- Private messages
- Video uploads
- Multiple simultaneous video streams
- Push notifications
- Payments
- Subscriptions
- Advanced analytics dashboards
- AI-generated match commentary
- Full administrator web dashboard

---

# 3. Development Phases

| Phase    | Name                       | Estimated effort | Main output              |
| -------- | -------------------------- | ---------------: | ------------------------ |
| Phase 0  | Validation and planning    |         2–3 days | Approved requirements    |
| Phase 1  | Project foundation         |         2–3 days | Running Expo application |
| Phase 2  | Supabase backend           |         3–5 days | Database and security    |
| Phase 3  | Core live experience       |         4–6 days | Video and match UI       |
| Phase 4  | FanZone chat               |         4–6 days | Real-time chat           |
| Phase 5  | Fixtures and sports data   |         2–4 days | Schedule experience      |
| Phase 6  | Moderation and reliability |         4–6 days | Safer public chat        |
| Phase 7  | Monetization integration   |         2–4 days | Compliant ad layer       |
| Phase 8  | Testing and optimization   |         5–7 days | Release candidate        |
| Phase 9  | APK release                |         2–3 days | Public beta APK          |
| Phase 10 | Post-launch growth         |          Ongoing | Analytics and iteration  |

**Estimated MVP implementation:** approximately 4–6 weeks for one developer, depending on testing, backend setup, and content availability.

---

# 4. Phase 0 — Validation and Product Planning

## Objective

Confirm the application’s technical, content, and business assumptions before writing production code.

## Tasks

### 4.1 Define the first supported sport

Select one sport for the MVP.

Recommended:

- Football/Soccer

Reason:

- Strong live engagement
- Familiar match structure
- Simple team-versus-team presentation
- Easy future expansion to other sports

### 4.2 Define the live content source

Document:

- Stream provider
- Content ownership or authorization
- HLS availability
- Expected stream quality
- Geographic restrictions
- Maximum expected concurrent viewers

### 4.3 Define MVP success metrics

Initial targets:

- App launch success rate: above 98%
- Video player initialization: under 5 seconds on normal mobile networks
- Chat message delivery: under 2 seconds
- Crash-free sessions: above 99%
- Average session duration: measure during beta
- Video playback failure rate: below 5%

### 4.4 Create product decisions

Decide:

- Application name
- Package identifier
- App icon
- Splash screen
- Primary sport
- Initial supported language
- Anonymous username format
- Maximum message length
- Chat retention period
- Initial ad strategy

## Deliverables

- Product requirements document
- MVP feature list
- Authorized content-source decision
- Brand name and package name
- Success metrics

## Completion criteria

Do not begin backend implementation until the live-content source and MVP scope are confirmed.

---

# 5. Phase 1 — Project Foundation

## Objective

Create a clean Expo React Native project with TypeScript and a scalable folder structure.

## Tasks

### 5.1 Initialize the project

Create the Expo application.

Install:

- `expo-video`
- `@supabase/supabase-js`
- `@react-native-async-storage/async-storage`
- `react-native-url-polyfill`
- `react-native-safe-area-context`
- Navigation dependencies
- Environment configuration support

### 5.2 Recommended project structure

```text
fanzone-live/
├── app/
│   ├── index.tsx
│   ├── live.tsx
│   ├── fixtures.tsx
│   └── settings.tsx
│
├── src/
│   ├── components/
│   │   ├── NativePlayer.tsx
│   │   ├── MatchHeader.tsx
│   │   ├── AudienceChat.tsx
│   │   ├── QuickReactions.tsx
│   │   ├── FixtureCard.tsx
│   │   ├── LoadingState.tsx
│   │   └── ErrorState.tsx
│   │
│   ├── services/
│   │   ├── supabase.ts
│   │   ├── matches.service.ts
│   │   ├── chat.service.ts
│   │   └── sports-data.service.ts
│   │
│   ├── hooks/
│   │   ├── useLiveMatch.ts
│   │   ├── useMatchRealtime.ts
│   │   ├── useChat.ts
│   │   └── useAnonymousFan.ts
│   │
│   ├── store/
│   │   ├── match.store.ts
│   │   └── app.store.ts
│   │
│   ├── types/
│   │   ├── match.ts
│   │   ├── chat.ts
│   │   └── fixture.ts
│   │
│   ├── constants/
│   │   ├── colors.ts
│   │   └── config.ts
│   │
│   └── utils/
│       ├── date.ts
│       ├── validation.ts
│       └── fan-name.ts
│
├── assets/
├── app.json
├── eas.json
├── package.json
└── README.md
```

### 5.3 Create design tokens

Use the blueprint’s visual system:

```ts
export const colors = {
  background: "#0B0F17",
  surface: "#151C28",
  border: "#1E2738",
  primary: "#00F0FF",
  secondary: "#FF2A6D",
  live: "#E11D48",
  text: "#FFFFFF",
  mutedText: "#94A3B8",
};
```

### 5.4 Create reusable UI primitives

Build:

- `Screen`
- `Card`
- `Button`
- `Badge`
- `LoadingState`
- `EmptyState`
- `ErrorState`

## Deliverables

- Expo project
- TypeScript configuration
- Navigation shell
- Design system
- Reusable UI components

## Completion criteria

The app launches successfully on:

- Android emulator
- Physical Android device

---

# 6. Phase 2 — Supabase Backend

## Objective

Create a secure backend for match configuration, chat, moderation, and real-time updates.

## Database design

### 6.1 Matches

Recommended fields:

```text
matches
├── id
├── sport_category
├── team_a
├── team_b
├── team_a_logo
├── team_b_logo
├── score_a
├── score_b
├── minute
├── status
├── stream_url
├── stream_authorized
├── starts_at
├── created_at
└── updated_at
```

### 6.2 Chat messages

```text
chat_messages
├── id
├── match_id
├── user_id
├── user_name
├── message
├── message_type
├── moderation_status
├── created_at
└── deleted_at
```

### 6.3 Anonymous users

```text
anonymous_users
├── id
├── display_name
├── device_install_id
├── created_at
└── last_seen_at
```

### 6.4 Moderation records

```text
moderation_actions
├── id
├── user_id
├── action
├── reason
├── expires_at
└── created_at
```

## Security requirements

Do not use unrestricted public write access in production.

Implement:

- Row Level Security
- Validated inserts
- Message length limits
- Rate limiting
- Blocked-word filtering
- Temporary user identifiers
- Admin-only match updates
- Admin-only stream URL updates

## Realtime configuration

Enable real-time updates for:

- `matches`
- `chat_messages`

## Deliverables

- Database schema
- RLS policies
- Realtime subscriptions
- Development seed data
- Admin update workflow

## Completion criteria

- Users can read active matches
- Users can send valid messages
- Invalid messages are rejected
- Match changes appear without restarting the app

---

# 7. Phase 3 — Core Live Match Experience

## Objective

Build the primary screen where users watch and follow an active match.

## Features

### 7.1 Live match loading

On application startup:

1. Request the active match
2. Display a loading state
3. Load match metadata
4. Initialize the video player
5. Subscribe to match updates

### 7.2 Match header

Display:

- LIVE badge
- Team A
- Team B
- Team logos
- Score
- Match minute
- Match status

### 7.3 Video player

Use `expo-video`.

Required capabilities:

- HLS playback
- Play and pause
- Fullscreen
- Picture-in-picture where supported
- Loading indicator
- Playback error handling
- Retry button
- Audio controls
- Proper player cleanup

### 7.4 Empty live state

If no match is live, show:

```text
No live match right now

Check upcoming fixtures or return later.
```

Do not return a blank screen.

### 7.5 Network failure state

Display:

- Connection error
- Retry action
- Offline explanation

## Deliverables

- Live match screen
- Native HLS player
- Match header
- Loading state
- Empty state
- Video error recovery

## Completion criteria

- An authorized HLS stream plays correctly
- Fullscreen works
- The app handles unavailable streams gracefully
- Match score changes update in real time

---

# 8. Phase 4 — Real-Time FanZone Chat

## Objective

Create a fast, engaging, and moderated public chat experience.

## Features

### 8.1 Anonymous fan identity

On first launch:

1. Generate an installation identifier
2. Generate a display name
3. Save the identity locally
4. Reuse the same name during future sessions

Example:

```text
Fan_4821
GoalHunter_91
BlueLion_27
```

Avoid generating a new identity every component render.

### 8.2 Chat history

Load:

- Most recent 50 messages
- Paginated older messages if needed

### 8.3 Real-time messages

Subscribe to messages by `match_id`.

Requirements:

- No duplicate messages
- Correct chronological order
- Automatic reconnection
- Subscription cleanup when changing matches

### 8.4 Message composer

Add:

- Maximum length: 200 characters
- Send button
- Disabled state while sending
- Empty-message validation
- Basic profanity filtering

### 8.5 Quick reactions

Initial reactions:

```text
🔥 ⚽ 🎯 🚩 😱 👏
```

Store reactions as structured message types rather than treating every reaction as ordinary text.

Example:

```ts
type MessageType = "TEXT" | "REACTION";
```

### 8.6 Rate limiting

Initial rule:

- Maximum five messages per ten seconds

### 8.7 Moderation

Support:

- Delete message
- Temporary mute
- Permanent ban
- Report message
- Blocked phrases

## Deliverables

- Real-time chat
- Persistent anonymous identity
- Emoji reactions
- Message validation
- Rate limiting
- Moderation foundation

## Completion criteria

- Two devices see messages in real time
- Duplicate messages do not appear
- Spam is limited
- A muted user cannot submit messages

---

# 9. Phase 5 — Fixtures and Sports Data

## Objective

Add upcoming schedules without affecting the live viewing experience.

## Features

### 9.1 Fixtures screen

Display:

- League
- Match name
- Team names
- Date
- Start time
- Sport category

### 9.2 Data service

Create a dedicated service:

```text
SportsDataService
├── getUpcomingFixtures()
├── getLeagueFixtures()
├── normalizeFixture()
└── handleApiFailure()
```

### 9.3 Caching

Cache fixtures locally.

Recommended behavior:

- Use cached data immediately
- Refresh in the background
- Display last-updated time
- Handle API failures without breaking the screen

### 9.4 Time-zone handling

Convert fixture times to the user’s device time zone.

## Deliverables

- Fixtures screen
- Sports API service
- Data normalization
- Local cache
- Empty and error states

## Completion criteria

- Fixtures load successfully
- Dates display correctly
- Cached fixtures remain visible offline

---

# 10. Phase 6 — Moderation, Security, and Reliability

## Objective

Prepare the application for public users.

## Security tasks

- Validate all database input
- Restrict administrative actions
- Protect service credentials
- Use environment variables
- Never place privileged Supabase keys inside the APK
- Validate stream configuration before publishing
- Prevent unrestricted database writes
- Add message abuse controls

## Reliability tasks

- Add error boundaries
- Add retry logic
- Handle Supabase disconnections
- Handle video playback failure
- Handle API timeout
- Handle empty responses
- Add application logging

## Privacy tasks

Create:

- Privacy policy
- Terms of use
- Community guidelines
- Content reporting policy

## Deliverables

- Security review
- Moderation controls
- Error handling
- Legal pages
- Production environment configuration

## Completion criteria

- No privileged secret is exposed
- Public users cannot modify matches
- Chat abuse controls work
- Application failures show recoverable UI

---

# 11. Phase 7 — Monetization Integration

## Objective

Add monetization without damaging usability or violating platform, advertising-network, or content requirements.

## Recommended sequence

### Step 1

Launch the beta without aggressive ads.

Measure:

- Session duration
- Video engagement
- Retention
- Crash rate
- Chat activity

### Step 2

Add one low-impact ad placement.

Potential placement:

- Bottom banner below chat or fixtures

### Step 3

Measure:

- Ad load success
- User retention
- Session duration
- User complaints
- Revenue per active user

### Step 4

Only add additional formats if they do not significantly reduce retention.

## Technical requirements

Create an abstraction:

```text
AdService
├── initialize()
├── loadBanner()
├── showInterstitial()
├── dispose()
└── trackAdEvent()
```

Do not tightly couple advertising code to the live match screen.

## Deliverables

- Configurable ad service
- Remote ad configuration
- Ad failure fallback
- Monetization analytics

## Completion criteria

- The application remains usable when ads fail
- Ads do not block video controls
- Ads do not cover chat input
- Monetization can be disabled remotely

---

# 12. Phase 8 — Testing and Optimization

## Objective

Validate the app across devices, networks, and failure conditions.

## Functional testing

Test:

- Application startup
- No active match
- Active match
- Stream playback
- Fullscreen playback
- Chat history
- Real-time chat
- Reactions
- Fixtures
- Network loss
- Network recovery
- App background and foreground behavior

## Device testing

Test:

- Low-end Android device
- Mid-range Android device
- High-end Android device
- Small screen
- Large screen
- Different Android versions

## Network testing

Test:

- Wi-Fi
- Mobile data
- Slow connection
- Unstable connection
- Temporary offline mode

## Performance targets

- Fast initial render
- No unnecessary component rerenders
- Efficient FlatList configuration
- Limited chat history
- Proper subscription cleanup
- No video player memory leaks

## Deliverables

- Test checklist
- Bug list
- Performance report
- Release candidate

## Completion criteria

- No critical bugs
- No repeated crash
- Core flow works on physical devices
- Major network failures are recoverable

---

# 13. Phase 9 — APK Release

## Objective

Produce and distribute the Android beta build.

## Tasks

### 13.1 Configure application metadata

Set:

- App name
- Package name
- Version
- Version code
- Icon
- Splash screen
- Permissions

### 13.2 Configure EAS

Create:

```json
{
  "cli": {
    "version": ">= 3.0.0"
  },
  "build": {
    "preview": {
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "android": {}
    }
  }
}
```

### 13.3 Build

Generate:

- Internal testing APK
- Beta APK
- Production release artifact

### 13.4 Beta testing

Recruit:

- 10–30 initial testers

Collect:

- Device model
- Android version
- Video quality
- Chat reliability
- Crash reports
- User feedback

## Deliverables

- Signed APK
- Installation guide
- Release notes
- Beta feedback form

## Completion criteria

- APK installs successfully
- App launches on supported devices
- Core live and chat features work

---

# 14. Phase 10 — Post-Launch Growth

## Objective

Use real usage data to improve retention and revenue.

## Track

- Daily active users
- Weekly active users
- Average session duration
- Video start rate
- Video completion or watch duration
- Chat participation rate
- Messages per session
- Fixture-screen usage
- Ad impressions
- Revenue per active user
- Crash-free sessions

## First post-launch improvements

Prioritize:

1. Playback reliability
2. Chat stability
3. Faster app startup
4. Better match discovery
5. Push notifications
6. Favorite teams
7. Match reminders
8. Multiple live matches
9. User profiles
10. Premium ad-free experience

---

# 15. Recommended MVP Release Order

## Release 0.1 — Internal Prototype

Include:

- Static match data
- Test HLS stream
- Basic video player
- Static chat UI

## Release 0.2 — Backend Integration

Include:

- Supabase matches
- Real-time match updates
- Real-time chat
- Anonymous fan identity

## Release 0.3 — Feature Complete MVP

Include:

- Fixtures
- Reactions
- Error states
- Caching
- Basic moderation

## Release 0.4 — Closed Beta

Include:

- Analytics
- Performance fixes
- Security review
- APK distribution

## Release 1.0 — Public Launch

Include:

- Stable live experience
- Reliable chat
- Production policies
- Monetization
- Support channel

---

# 16. MVP Definition of Done

The MVP is complete when:

- [ ] Expo Android application builds successfully
- [ ] Active matches load from Supabase
- [ ] Authorized HLS streams play correctly
- [ ] Match score and status update remotely
- [ ] Users receive persistent anonymous fan names
- [ ] Chat messages synchronize in real time
- [ ] Emoji reactions work
- [ ] Fixtures load successfully
- [ ] Loading, empty, and error states exist
- [ ] Chat rate limiting is active
- [ ] Moderation controls exist
- [ ] Database security policies are enabled
- [ ] No privileged backend key is included in the APK
- [ ] Application is tested on physical Android devices
- [ ] APK is signed and installable
- [ ] Privacy and community policies are available
- [ ] Analytics are operational

---

# 17. Final Recommended Build Sequence

Build in this exact order:

```text
1. Product validation
        ↓
2. Expo project setup
        ↓
3. Design system
        ↓
4. Supabase database
        ↓
5. Secure database policies
        ↓
6. Live match API
        ↓
7. Native HLS player
        ↓
8. Match header and live UI
        ↓
9. Anonymous fan identity
        ↓
10. Real-time chat
        ↓
11. Emoji reactions
        ↓
12. Fixtures API
        ↓
13. Caching and error handling
        ↓
14. Moderation and rate limiting
        ↓
15. Analytics
        ↓
16. Monetization
        ↓
17. Device testing
        ↓
18. Beta APK
        ↓
19. Public release
        ↓
20. Data-driven improvements
```

---

# 18. Recommended First Sprint

## Sprint goal

Create a working vertical slice:

> Open app → load one active match → play an authorized HLS stream → display match details → open FanZone chat.

## Sprint tasks

- Initialize Expo TypeScript project
- Add project folder structure
- Configure Supabase
- Create `matches` table
- Add one test match
- Build `NativePlayer`
- Build `MatchHeader`
- Build live screen
- Add loading state
- Add video error state
- Test on one physical Android device

## Sprint output

A functioning prototype proving that:

- Expo can play the selected HLS source
- Supabase can deliver match configuration
- The core user experience is technically viable

---

# 19. Architecture Principle

Keep the system separated into five layers:

```text
Presentation Layer
React Native screens and components

Application Layer
Hooks, state, and feature logic

Service Layer
Supabase, sports API, ads, analytics

Data Layer
Supabase PostgreSQL and local cache

Infrastructure Layer
Expo, EAS, environment configuration
```

This separation will make the application easier to test, maintain, scale, and extend.

---

# Final Project Outcome

The completed application will provide:

- A dark-mode sports viewing experience
- Remote live-match management
- Authorized HLS video playback
- Real-time audience engagement
- Anonymous fan participation
- Multi-sport fixture discovery
- Moderation and abuse controls
- Remote configuration
- Android APK distribution
- A foundation for compliant monetization and future premium features
