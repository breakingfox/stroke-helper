---
name: adding-rehab-activities
description: "Use when adding or extending a bilingual rehabilitation activity, exercise module, task data, hub card, or accessible activity flow in this offline app."
---

# Adding Rehabilitation Activities

Use this workflow to add an activity without bypassing the app's offline data model, calm interaction design, or accessibility requirements.

## Before changing files

1. Read `AGENTS.md`, `DESIGN.md`, `tasks/README.md`, and the closest existing activity implementation in `app.js`.
2. Confirm the activity's language keys, data contract, round counts, correct-answer rules, screen flow, feedback states, and audio behavior from the task request. Every new activity must include difficulty levels and a way to select them. Match the app's existing level names, count, and selection pattern; inspect existing activities rather than inventing a separate convention. If the requested content does not specify level details, create clearly differentiated levels that progress from easier to harder while preserving the same activity goal and accessible interaction.
3. Keep task content in its own `tasks/<activity>.js` file. Reuse the practical-activity screen and feedback overlay unless the request requires a distinct interaction model.
4. Preserve existing local changes. Do not replace shared files wholesale when integrating the activity.

## Implement the activity

1. Define the activity data as a separate `window.REHAB_<NAME>` object with a stable ID, icon, bilingual title and description, and `ru`/`en` round data.
2. Use familiar, culturally natural content. Keep corresponding language rounds equivalent, choice counts consistent, and exactly one correct response per question. Add brief explanations where categorization or reasoning needs clarification.
3. Register the data script in `index.html` before `app.js`. Extend the `TASK_DATA` mapping in `app.js` without changing existing task data contracts.
4. Add a hub card in the appropriate existing category, include it in localized hub rendering, and register its click handler.
5. Add level-aware round data and rendering to the practical-activity controller. Track progression for the selected level, wire the level selector, and ensure changing levels starts or resumes that level predictably without stale question content.
6. Shuffle the activity's exercise order once when a new session begins. Keep the order stable during progression and re-rendering; a new visit starts a new shuffled order. Apply this to task banks as well as practical activities.
7. Reuse `speak`, `showFeedback`, and `activityComplete` for speech, synthesized feedback, and completion. Keep incorrect answers non-punitive: no strikes, score pressure, timers, or locked-out retries.
8. Prioritize people with low vision: use scalable text with a minimum of 20 px for ordinary activity text, 24 px for prompts, and 20 px for button labels. Make every interactive choice a native button with a clear accessible name, visible focus, and a touch target of at least 88 × 88 px. Do not communicate meaning by color or icons alone; maintain strong contrast and avoid clipping when text is enlarged. For tactile cards use a 2 px border, a 3D bottom shadow, and a pressed `translateY(4px)` state. Respect reduced-motion preferences and provide live text for explanations or state changes.
9. Add a working hint at every difficulty level, adapting its specificity to the level when appropriate. Never hide or disable hints on easier levels. Localize level names, selectors, hints, prompts, and labels; do not hard-code interface text.
10. Update `tasks/README.md` with the data contract and checks, and update the app overview when the activity catalog changes.

## Validate before finishing

From the project root:

1. Run `node --check app.js` and `node --check tasks/<activity>.js` for each changed JavaScript file.
2. Check every language and every difficulty level for the expected round count, option count, valid correct-answer count, and clearly increasing challenge, using a small Node validation or the repository's existing validation.
3. Run `git diff --check`.
4. Open `index.html` directly and manually verify both languages and every difficulty level, hint availability and behavior at every level, wrong and correct choices, retry after guidance, speech, activity completion, keyboard use, narrow layouts, and enlarged text without clipping. Confirm level selection and progression work and the app still works offline.
5. Report checks that could not be performed; do not describe a feature as browser-verified unless it was actually exercised.
