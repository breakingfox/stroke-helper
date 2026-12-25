# Design Description

## Purpose

The interface is a quiet, practical workspace for short rehabilitation-practice activities. It should feel familiar and steady rather than competitive or clinical. The experience makes one activity easy to find, gives each instruction room to breathe, and uses supportive feedback without scores, timers, or penalties.

## Visual Language

The direction is a **warm tactile practice tool**: ivory canvas (`#FAF7F2`), white and light beige surfaces, warm charcoal text (`#23272A`), sage success (`#3B7A57`), and amber guidance (`#D97706`). Avoid neon gradients and cold blue tones. The interface is calm and clinical in its clarity, but familiar in its physical controls.

## Component Rules

- Keep page sections open and full-width. Use individual activity modules, not nested cards.
- Activity modules are at least 160px high, left-aligned, and use a 56px tinted icon well, title, and description.
- Answer cards have at least 84px touch targets, a light beige surface, a 2px warm border, and a 6px lower edge. Pressing moves the card down 4px and leaves a 2px edge.
- Use a visible 4px focus outline. Selected choices use sage; correct and guidance states also include text so color is never the only signal.
- The centered success panel uses 20px corners and a soft sage halo. Guidance uses amber, never red. Each state has one clear action.
- Use short transitions without bounce. Honor `prefers-reduced-motion`.
- The Clock Match screen shows a 320px analog clock when space allows, a slow speech button, and three 112px time cards. On narrow screens the clock stays at least 240px and choices fit without horizontal scrolling.

## Navigation and Structure

The home screen groups activities into two sections: Speech & Words and Everyday Life. Each activity has a direct, large target. An activity header keeps the return-to-menu control, title, difficulty selector, and audio mute control together. The app changes screens in place and remains usable offline. Layout shifts to one column on narrow screens.

## Interaction and Feedback

The three-star control changes the number or complexity of answer choices and includes a visible localized level name. Level one reduces choices and speaks the prompt; level two uses a standard set; level three offers more choices and optional visual hints. Image cues in the syllable and letter activities remain visible at every level.

Correct answers open a centered sage success dialog with a clear continue action. An incorrect selection opens an amber guidance dialog; it never uses red, penalties, strike counts, or failure sounds. Speech and short synthesized tones can be muted. A user can answer by touch, pointer, keyboard, or click where the task supports that input.

The success dialog repeats the completed word or correct answer in large type beside the continue action, including the last round. Listening controls appear before the reading material or prompt, keeping questions next to their choices. Seasons asks for three matching months from 6, 9 or 12 options. Longer texts offers a story, information and a letter with instructions at lengths of 100, 200 or 400 words, with a separate comprehension question for each length.

## Accessibility

Buttons and tiles use large targets, labels describe their purpose, and focus is visible. The feedback dialog keeps keyboard focus and returns it to the current screen when closed. Layouts adapt to narrow screens without horizontal scrolling. The application respects the operating system's reduced-motion preference. Real-device and assistive-technology testing remains necessary before relying on these behaviors in care settings.

## Scope

This design describes a practice aid, not a medical device. Activity text, difficulty, body illustrations, sounds, and interaction tolerance must be reviewed with intended users and rehabilitation professionals before clinical use.
