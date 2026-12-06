# rj

A modern landing page for home automation system.

## Files

- `index.html` - Main landing page markup
- `styles.css` - Styling with dark/light theme support
- `script.js` - Interactive functionality

## Features

- Responsive design with mobile support
- Dark/light theme toggle with system preference detection
- Hero section with device mockup visualization
- Feature cards showcasing key capabilities
- Step-by-step "How It Works" section
- Benefits overview with testimonial
- Newsletter signup form with success feedback
- Smooth scroll navigation
- Accessible markup with keyboard navigation support

## Usage

Open `index.html` in a browser, or serve it with any static web server:

```bash
# Using Python's built-in server
python -m http.server

# Using Node.js http-server
npx http-server
```

## Theme Toggle

The page respects system preferences and saves user preferences in localStorage. Users can toggle between light and dark themes using the moon/sun button in the header.