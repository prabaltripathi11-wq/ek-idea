# Ek Idea (working name)

A phone-friendly web app: a swipe-up feed of short idea cards for students and working people
(calm, Stoic tools, ideas from books, study and work, people, money, motivation), plus an
"Ask" tab where people pick or type their situation and get fitting ideas, and a
"Need help now?" screen with Indian helplines (112 and Tele-MANAS 14416 / 1-800-891-4416,
checked on official government pages on Dec 19, 2026).

## Files
- index.html: the app itself
- cards.js: all idea cards. Add a card by copying a block.
- situations.js: the situations in the Ask tab, their search words, and the crisis words
  that open the help screen.
- manifest.webmanifest, sw.js, icons/: let people add the app to their home screen and open it offline.

## Adding cards
1. Open cards.js, copy one { ... } block, give it a new id, pick a theme, change the text.
2. Open sw.js and change VERSION (for example ekidea-v2) so phones fetch the new cards.

## Putting it online (free)
Upload this folder to a GitHub repository and turn on GitHub Pages. The app then gets a
public link that can be added to the home screen. A Play Store version needs a Google Play
developer account (one-time fee) and is a later step.

## Live AI answers (later, optional)
The Ask tab checks for window.askAI. A small server holding an AI API key can answer free text
and return { idea, cards }. That costs per question, so the first version uses the free library.

Not therapy or medical advice.
