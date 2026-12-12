# EverAfter visual refresh

## Visual system
- Warm ivory paper: `#F4F1E7`
- Soft butter yellow: `#D8C77F`
- Pale yellow: `#E9DFB4`
- Sage: `#899477`
- Leaf green: `#687858`
- Deep olive: `#3E4B38`
- Display type: Cormorant Garamond
- Body type: DM Sans
- Script accent: Allura

The refresh is implemented as responsive overrides in `app/globals.css` so the existing section structure and client configuration remain intact. Image crops are biased toward the upper part of portraits to keep faces visible. Reveal motion remains viewport-triggered and respects reduced-motion preferences.

## Before publishing
1. Update the names, date, event details, venue, and image paths in `config/wedding.ts`.
2. Set `rsvp.email` in `config/wedding.ts` to the couple's actual RSVP inbox. The current value is a placeholder.
3. Add a licensed or royalty-free MP3 as `public/audio/wedding-music.mp3`. The invitation is wired to begin playback when **Open Invitation** is clicked; guests can pause/resume it using the floating music control. No music recording was included because the project archive did not contain an audio file or a licensed track.
4. Replace the remote venue image URL if you prefer a locally hosted image.

## Run locally
```bash
npm install
npm run dev
```
