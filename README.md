# Vishal Singh's portfolio

A Next.js portfolio showcasing services, experience, skills, and selected projects.

## Development

Install dependencies with `npm install`, then run `npm run dev` and open http://localhost:3000. Use `npm run lint` to check the code and `npm run build` to create a production build.

## Updating content

- Home page and CV link: `app/page.jsx`; PDF files are in `public/assets/cv`.
- Experience, education and skills: `app/resume/page.jsx`.
- Projects and their links: `app/work/page.jsx`.
- Services: `app/services/page.jsx`; keep the contact form choices in `app/contact/page.jsx` in sync.
- The contact form sends its fields through the configured EmailJS service and template. Verify the template and delivery after changing either configuration or form fields.

Review the résumé, current role, project links and portfolio figures periodically to keep them accurate.
