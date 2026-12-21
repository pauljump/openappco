# Brief: Open Bubble

Public brief for [issue #20](https://github.com/pauljump/openappco/issues/20), launch 12.

**Provenance.** This is a public restatement, written on December 21, 2026, after version 1.0.0
(build 2) was resubmitted to Apple. It is assembled only from records already published in this
repository: the tracking issue, `apps.config.json`, `app-pages.config.json`, and the
[app page](https://openappco.com/open-bubble/), [support page](https://openappco.com/open-bubble/support/)
and [privacy policy](https://openappco.com/open-bubble/privacy/). The working brief, the
selected-candidate review audit and the app source stay private (see
[WORKFLOW.md](../../docs/WORKFLOW.md)). Where a decision is not on the public record, this file
says so instead of filling it in.

## The job
- **What someone opens it to do:** play a calm bubble shooter for a set amount of time, then stop.
- **First ten seconds, no setup:** tap Start under "Ready for your session?", aim, see where the
  bubble will land and what will pop, tap Shoot.
- **The harm we're fixing:** bubble shooters that interrupt play with full-screen ads (sometimes
  with sound while the phone is muted), deal unusable colors, fire on an accidental touch,
  overstimulate with pop-ups, rely on color alone, and lose progress when they freeze.

## Evidence

The October 2026 selected-candidate audit covered 15,619 entries in the recorded App Store review
feeds for 23 bubble shooters. Apple's public feed is bounded (at most ten pages per storefront and
sort order), so this is every entry Apple returned from the recorded feeds, not a complete archive.
The per-feed coverage table is not published here.

The origin complaint is the first row below; its record in `apps.config.json` carries a count of 148. Each row is a
short quoted review excerpt, linked to its source listing, followed by the reviewer-written
product decision it drove.

| Quoted complaint (source) | Decision |
|---|---|
| "There are full screen ads that are unmuted despite the app being on mute" ([Bubble Shooter Rainbow](https://apps.apple.com/us/app/id1504361627)) | No ads. Sound is off until turned on, and follows the silent switch. |
| "it gives you every color that you don't need so your wasting hits until you lose" ([Bubble Shooter Classic Match](https://apps.apple.com/us/app/id1239356155)) | The bubble you get is always a color still on the board, and the next one is shown. |
| "Too easy to set off a shot when it's not intended" ([Bubble Shooter Classic Match](https://apps.apple.com/us/app/id1239356155)) | Aiming never fires. Only the Shoot button does, after the landing spot is shown. |
| "any pop up makes it overstimulating" ([Bubble Shooter - Panda Pop!](https://apps.apple.com/us/app/id700970012)) | Session messages sit in a fixed area under the board. No pop-ups. |
| "A few colours are hard to differentiate if you're colourblind like I am." ([Shoot Bubbles - Bubble Pop](https://apps.apple.com/us/app/id1596684882)) | Every color has its own printed mark. |
| "Used to love this game but it froze so I had to delete." ([Bubble Mags - bubble shooter](https://apps.apple.com/us/app/id487208855)) | Scene and session progress are saved locally after each completed shot and on backgrounding. |

## What's in, what's out
| Feature | required / recommended / omit / forbidden | Why |
|---|---|---|
| Support and Privacy links in the app | required | Every app needs them |
| Shot preview: dotted path, dashed landing square, outlined bubbles that will pop | required | Accidental and wasted shots |
| Separate Shoot button; aiming never fires | required | Accidental shots |
| Separate Swap button (current and next bubble) | required | Usable without drag gestures |
| Undo of the previous shot during the current play session | required | Mistakes cost nothing |
| Dealt bubble is always a color still on the board; next bubble shown | required | Unusable colors |
| Printed mark per color: circle, square, triangle, diamond, cross, star | required | Color-blind players |
| Sessions of 10, 15, 20, 30 or 45 minutes, or No end, set in Settings | required | A grown-up sets when play ends |
| Three messages under the board (halfway, nearly done, a few more shots), no visible clock | required | An ending you can see coming, without pressure |
| Random scenes made of bubbles, not levels; 3 to 6 colors per scene | required | Calm play with no progression grind |
| No losing: when bubbles reach the bottom, the lowest row fades away | required | No fail state |
| Pop sound (off by default) and haptics toggles | required | Sound only when chosen |
| Score, timer on the board, losing | omit | Calm play |
| Parental lock | omit | The session end is voluntary, and the support page says so |
| Ads, tracking, analytics, accounts, purchases, links to pay, network calls | forbidden | Open AppCo defaults; confirmed by the privacy policy |

## Screens and states
- **First launch / ready:** "Ready for your session?" with Start.
- **Playing:** board, launcher, Aim, Swap, Shoot, Undo, the "…" Settings button, and the message
  area under the board.
- **Session ending:** after the last message, the session ends once the shot in flight lands.
  Start a new session at any time.
- **Settings:** session length (takes effect next session), colors per scene, new scene, sound,
  haptics.
- **Interrupted:** session time counts only during active play in the foreground. Progress is saved
  when the app moves to the background. Starting a new scene or session cancels a pending shot so
  it cannot land in the replacement scene. The app page says build 2 added interrupted-shot recovery; the detail of that change is not public.
- **Empty / error:** not on the public record.

No background audio.

## Screenshot states
| Screenshot | What it shows | Launch argument that sets it up |
|---|---|---|
| 1 | Aiming: path, landing square, outlined pops; first session message | Not on the public record |
| 2 | "Ready for your session?" with Start | Not on the public record |
| 3 | A heart scene made of bubbles with the shot preview | Not on the public record |

The published screenshots and Simulator walkthrough are from the October build and predate the
build 2 Swap accessibility and interrupted-shot recovery changes. The app page labels them that way.

## Data
The current scene, session progress and settings are stored in the app's own container on the
iPhone, saved after each completed shot and on backgrounding. Undo history is not kept after
relaunch. Deleting the app removes its data; iOS backups follow the device's settings. There is no
export, and none is needed.

## Accessibility
- Adjustable Aim element that describes the predicted row and position, pop count and drop count.
- Swap and Shoot are separate controls.
- At accessibility text sizes the board and messages scroll, and the primary action stays reachable.
- With Reduce Motion on, bubbles fade instead of flying and shrinking.
- Color is never the only signal (printed marks).

## Store decisions
- App Privacy answer: not on the public record. The privacy policy says the app collects nothing, which implies Data Not Collected (inferred, not checked against App Store Connect).
- Network calls: none. Support and Privacy links open the browser.
- Sign-in: none
- Payments or links to pay: none
- Content rights: not on the public record.
- Age rating: not on the public record.
- Release: AFTER_APPROVAL (Slipway default; not separately confirmed in public records).
- Category: not on the public record. Bundle ID `com.openbubble.app`.
- Support and privacy URLs: https://openappco.com/open-bubble/support/ and
  https://openappco.com/open-bubble/privacy/
- Orientation: not on the public record.
- Permissions: none.

## Acceptance tests
- [ ] Tapping the icon lands on "Ready for your session?" with no prompt.
- [ ] Aiming shows the path, landing square and outlined pops, and never fires a shot.
- [ ] Shoot fires; three or more matching bubbles pop and hanging bubbles drop.
- [ ] Swap exchanges current and next only when they differ and no shot is moving.
- [ ] Undo restores the previous shot during the session.
- [ ] The dealt bubble is always a color still on the board.
- [ ] With a 10-minute session, three messages appear under the board and the session ends after
      the shot in flight lands. No clock is shown.
- [ ] Bubbles reaching the bottom fade the lowest row; there is no game over.
- [ ] Scene and session progress survive a force-quit after a completed shot.
- [ ] Starting a new scene mid-shot does not land the old shot in the new scene.
- [ ] The core loop works with VoiceOver using the Aim, Swap and Shoot controls.
- [ ] The main screen works at the largest text size.
- [ ] Sound is off at first and follows the silent switch when on.
- [ ] With Reduce Motion on, bubbles fade instead of flying.

## Not in v1
Score, levels, timers on the board, losing, parental lock, accounts, sync, ads, purchases.

## Open questions
- Apple's review decision on version 1.0.0 (build 2), resubmitted December 3, 2026.
- Current-build screenshots and device video to replace the October captures once approved.

## Phone rounds
- Build 1: submitted October 16, 2026.
- Build 2: resubmitted December 3, 2026, with revised review notes, Swap accessibility and
  interrupted-shot recovery. The issue notes that current-build physical testing and recording
  limits were disclosed to Apple.
