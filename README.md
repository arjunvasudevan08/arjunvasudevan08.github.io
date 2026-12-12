# Arjun Vasudevan — Portfolio

A responsive personal portfolio for an Electronics and Communication Engineering student exploring embedded systems, CubeSat electronics, and secure drone telemetry.

## Run locally

Install Node.js 18 or newer, then run:

```sh
npm install
npm run dev
```

Create a production build with `npm run build`; preview it with `npm run preview`.

## Personalize the portfolio

- Arjun's supplied portrait is at `public/assets/profile.jpg`; replace it there to use a different image.
- Add a resume PDF at `public/assets/resume.pdf`, then set the resume path in `src/data/portfolioData.js`.
- Add the real GitHub, LinkedIn, and email details to the `profile.links` object in `src/data/portfolioData.js`. These links are intentionally unconfigured rather than pointing to invented accounts.
- The contact form currently validates in the browser only. It does not send or store messages; connect a delivery service before using it for real inquiries.
- Projects, skills, and certifications are maintained in `src/data/portfolioData.js`. The drone project notes distinguish proposed features from implemented work and current test status.

## Stack

React, Vite, Tailwind CSS, and Lucide React.
