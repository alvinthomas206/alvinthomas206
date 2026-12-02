# Hi, I’m Alvin Thomas

I’m a computer science engineering student and full-stack developer from Kerala, India. I study at the College of Engineering Chengannur and build web apps around everyday problems, from checking what’s in stock nearby to planning a trip by bus or train.

I’m also an NCC Naval Cadet with 3(K) Naval Unit, Kollam. Away from the keyboard, I enjoy photography and sailing.

## Selected projects

| Project | What it does | Links |
| --- | --- | --- |
| **NearStock** | Helps customers check local stock and gives merchants tools to manage inventory, billing, and customer interactions. | [Live site](https://nearstockapp.vercel.app) · [Source code](https://github.com/alvinthomas206/NearStock) |
| **Edathara Kudumbayogam** | A website for a family community to preserve its history and share events and announcements. | [Live site](https://www.edatharakudumbayogam.com/) |
| **GoLocal** | A public transport planner for discovering train and bus routes. Fare comparison and multimodal routing are planned. **In development.** | [Preview](https://golocalbustrainnew.vercel.app/) |

## Highlights

- **All India Nau Sainik Camp 2026** · Won an individual bronze medal in Service Subject while representing the Kerala & Lakshadweep Directorate.
- **ODYSSEY Hackathon** · Placed first runner-up with Team Cypher in a 32-hour hackathon.

I’m open to internships and software development opportunities. [Email me](mailto:alvinhomas206@gmail.com) · [Instagram and photography](https://www.instagram.com/alvinthomas206/)

<details>
<summary>About the portfolio and local setup</summary>

This repository contains my terminal-themed portfolio, built with Next.js, React, TypeScript, and Tailwind CSS. The site includes an animated desktop cursor, project previews, and a keyboard-accessible photography gallery.

### Run locally

Use Node.js 22 or newer and run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run build` to check the production build.

### Update the portfolio

- Edit [`lib/portfolio.ts`](lib/portfolio.ts) to change projects, links, achievements, and gallery entries. Edit [`app/page.tsx`](app/page.tsx) for page copy and [`app/layout.tsx`](app/layout.tsx) for metadata.
- Place portraits, project screenshots, and gallery photos in [`public/media`](public/media). Update their paths and alt text wherever they’re referenced. Gallery entries can link back to the original Instagram posts.
- To enable the résumé download, add a PDF under `public/media` and set `profile.resume` to its public URL path.

### Contact form and Vercel

Copy [`.env.example`](.env.example) to `.env.local`. Set `RESEND_API_KEY` to your Resend API key and `CONTACT_FROM_EMAIL` to a sender address on a verified domain. Set `CONTACT_TO_EMAIL` to override the default recipient. The site runs without these settings and offers a direct email link if the form is unavailable. [Resend setup guide](https://resend.com/nextjs)

To deploy, import the repository into Vercel, select the Next.js preset, and add the contact form variables in the project settings. After deployment, submit a test message to verify delivery.

</details>
