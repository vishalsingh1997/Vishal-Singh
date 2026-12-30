# Vishal Singh's portfolio

A Next.js portfolio showcasing services, experience, skills, and selected projects.

## Development

Install dependencies with `npm install`, then run `npm run dev` and open http://localhost:3000. Use `npm run lint` to check the code and `npm run build` to create a production build.

## Updating content

- Home page and CV link: `app/page.jsx`; PDF files are in `public/assets/cv`.
- Experience, education and skills: `components/sections/Resume.jsx`.
- Projects and their links: `lib/work-data.js`.
- Service categories and project links: `components/sections/Services.jsx`; individual contact form choices: `lib/services-data.js`.
- The contact form sends its fields through the configured EmailJS service and template. Verify the template and delivery after changing either configuration or form fields.

Review the résumé, current role, project links and portfolio figures periodically to keep them accurate.

## Release versions and rollback

- `v0.1.0` marks the portfolio immediately before the single-page redesign.
- `v1.0.0` marks the single-page redesign.
- `v1.0.1` centers the ID card details and adds experience.
- `v1.1.0` adds services, grouped skills, mobile service cards, and WhatsApp contact.
- `v1.2.0` redesigns the services showcase with animated visuals and links to related work.

To inspect the earlier version locally, run `git switch --detach v0.1.0`; return to the current branch with `git switch main`. To undo the redesign in a new commit, use `git revert v1.0.0` on the current branch and resolve any conflicts before pushing. Reverting preserves the existing history; review the result and deployment before publishing.
