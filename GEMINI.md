# Project Overview: The Castle of Blue Spires

A whimsical, cinematic fairytale web application for the fantasy story 'The Castle of Blue Spires'. The project features an immersive storytelling experience with smooth animations, custom cursors, and background music.

## Technologies
- **Frontend:** HTML5, [Tailwind CSS](https://tailwindcss.com/) (via CDN), [GSAP](https://greensock.com/gsap/) for animations, [Lucide Icons](https://lucide.dev/).
- **Backend:** [Node.js](https://nodejs.org/) (native `http` and `fs` modules).
- **Styling:** Custom CSS in `styles.css` and utility-first styling with Tailwind.
- **Interactivity:** `script.js` handles GSAP animations, custom cursor logic, and particle effects.

## Project Structure
- `index.html`: The main entry point containing the story structure and character profiles.
- `server.js`: A simple Node.js server to serve static files and handle range requests for audio.
- `script.js`: Client-side logic for animations, particles, and UI interactions.
- `styles.css`: Custom styles and animations.
- `swap.js`: A utility script used to reorder sections (Characters and Story) within `index.html`.
- `assets/`: Various images and audio files (directly in the root directory).

## Building and Running
The project does not require a build step as it uses CDNs for major libraries.

### Running the Server
To start the local development server:
```bash
node server.js
```
The application will be available at `http://localhost:8080/`.

### Reordering Sections
To swap the Characters and Story sections in `index.html`:
```bash
node swap.js
```

## Development Conventions
- **Animations:** Use GSAP and ScrollTrigger for any scroll-based reveals or cinematic effects.
- **Styling:** Prefer Tailwind CSS utility classes for layout and spacing. Custom ornamental styles should go into `styles.css`.
- **Assets:** Images are currently stored in the root directory.
- **Icons:** Use Lucide icons; ensure `lucide.createIcons()` is called after DOM updates if icons are added dynamically.
