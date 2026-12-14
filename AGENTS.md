# Project rules
- Use semantic HSL tokens in global CSS and the existing shadcn Button for controls to keep the visual system consistent.
- Keep the concept's bilingual content and sample exercise client-side; do not imply that account persistence or AI tutoring is connected.
- Import generated character media through asset JSON pointers so app imagery remains CDN-backed.
- Keep answer celebrations in a separate dismissible, timed overlay that does not block lesson controls and respects reduced motion.
- Use installed speech-synthesis voices for lesson audio; enable only accents with matching voices and never silently substitute another accent.
- Keep the optional softer voice tone as a pitch adjustment of the selected device voice, not a claimed child recording, so voice availability stays honest.- Lesson moments play real recorded Farida clips via src/lib/faridaVoice.ts (asset pointers), keeping device TTS for other sentences.

- Keep authoring drafts and published lesson snapshots separate in the shared IndexedDB studio store; explicit publication prevents unfinished edits appearing to learners.
- Studio persistence and uploaded audio stay on the current browser, with portable validated JSON backups; do not imply shared accounts or cloud synchronization.
- Route authored audio through the shared event scheduler so manual playback, delays and navigation cancellation use one policy.

- Keep social preview fallbacks and structured site data in the static HTML head; route canonical and indexing directives use Helmet so authoring and draft previews are excluded from search.
- Include only public learner routes in the sitemap; no-index tags are discovery hints, never access controls.
- Use Capacitor for native Android; the preview server is development-only and must be removed before store release.
- Keep Android reminders local and permission-gated with a versioned audio channel; restore the bundled Farida asset during sync because Android sound resources cannot be remote URLs.
- Store reminder times in native Preferences and reconcile pending notifications; do not imply remote push, exact delivery or browser custom notification sounds.
- Android sync copies every asset pointer's file into dist at its same /__l5e path, so the native app plays lessons offline without URL rewriting.
