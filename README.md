# Alvin Thomas · Portfolio

A terminal-themed Next.js portfolio with a desktop firefly cursor, responsive navigation, and a keyboard-accessible photography viewer.

## Run locally

Use Node.js 22 or newer. Install with `npm ci` and start with `npm run dev`. Open [localhost:3000](http://localhost:3000). Run `npm run build` to verify a production build.

## Update content and media

- Edit `lib/portfolio.ts` to update contact links, skills, achievements, projects, and gallery entries. The hero, about, and leadership copy live in `app/page.tsx`. Page metadata lives in `app/layout.tsx`.
- Replace `public/media/alvin-thomas.png` or update `profile.portrait`. Update the portrait’s alt text in `app/page.tsx` if needed.
- Add a local screenshot to `public/media` and set the project's `image.src` and `image.alt`. Add optional `live` and `code` links when available. The NearStock image comes from the [public NearStock repository](https://github.com/alvinthomas206/NearStock/tree/main/screenshots). Edathara and GoLocal use captures of their linked homepages.
- Add photographs to `public/media` and update each entry in `photographs` with its path, title, alt text, and Instagram post URL. The lightbox links to the source post while the image loads from the local portfolio.
- To enable the résumé link, copy your PDF into `public/media` and set `profile.resume` to its public path, such as `/media/alvin-thomas-resume.pdf`. Update `profile.instagram` for Instagram and add other social links to `profile.socials`.

## Enable the contact form

Copy `.env.example` to `.env.local`. Set `RESEND_API_KEY` to a Resend API key and `CONTACT_FROM_EMAIL` to an address on a domain you have verified with Resend. Set `CONTACT_TO_EMAIL` if you want messages delivered to a different inbox than the email in the portfolio. Restart the development server after editing environment variables.

The form confirms a send after Resend accepts it. If email delivery is unavailable, the page shows an error and offers a direct email link. [Resend setup guide](https://resend.com/nextjs)

## Deploy to Vercel

1. Push the project to a Git repository and import it into Vercel.
2. Choose the Next.js preset and the project root as the root directory.
3. Add the contact environment variables in the Vercel project settings before deploying.
4. Deploy, open the site, and submit a test message to verify delivery from your configured sender domain.
