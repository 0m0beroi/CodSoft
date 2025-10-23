# Portfolio Website

A minimal, responsive personal portfolio website built with plain HTML, CSS, and JavaScript. It's intended as a Level 1 internship project starter template.

Files
- `index.html` — site markup
- `style.css` — styles and responsive layout
- `script.js` — small JS for smooth scrolling, reveal-on-scroll, simple contact form handling
- `assets/avatar.svg` — sample SVG avatar (left from initial demo)
- `assets/resume-jane-doe.pdf` — initial demo PDF (can be removed)

Replaced with user-provided assets
- `assets/Profile.jpg` — user's profile photo (provided)
- `assets/Resume.pdf` — user's resume PDF (provided)

How to open
1. Open `index.html` in your browser (double-click) or run a static server (for example, Live Server in VS Code).
2. Replace placeholder text, images, and resume PDF with your real content.

Sample identity included (demo)
- Name: Jane Doe
- Email: jane.doe@example.com
- Phone: +1 (555) 123-4567
- Location: Springfield, USA
Updated with your provided details
- Name: Om Oberoi
- Email: omoberoi2004@gmail.com
- Phone: +91 8081378585
- Location: Lucknow, India
- GitHub: https://github.com/0m0beroi
- LinkedIn: https://www.linkedin.com/in/0m0beroi/

Notes
- This is intentionally framework-free and lightweight.
The contact form supports a Formspree endpoint by setting the form's `action` attribute in `index.html` to your Formspree URL (for example: `https://formspree.io/f/your-id`).

Quick Formspree setup
1. Sign up at https://formspree.io and create a new form. You'll get an endpoint like `https://formspree.io/f/xyzabc`.
2. Replace the placeholder action in `index.html` (currently `https://formspree.io/f/your-form-id`) with your endpoint.
3. The site already attempts an AJAX POST for JSON responses. No additional code changes are required.

Alternative: Use Netlify Forms or your own backend. The current client-side handler will fallback to a demo message if the Formspree action is not configured.

Dark mode
-- The site includes a theme toggle in the top-right of the header. Click the moon/sun button to switch between light and dark.
-- Your preference is stored in `localStorage` so the site will remember your choice across visits.
-- To change the default behavior programmatically, update or remove the `localStorage` key `theme` in the browser (values: `dark` or `light`) or modify the JS initialization in `script.js`.
-- Keyboard shortcut: press the `T` key to toggle the theme (works when focus is not inside an input, textarea, select, or editable element).
