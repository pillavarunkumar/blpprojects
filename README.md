# BLP Luxury Projects

Website, contact form and studio admin. Next.js, shadcn/ui, Tailwind CSS and Motion.

    npm install
    npm run dev      # while editing, http://localhost:4173
    npm run build && npm start
    npm run admin    # set or reset the studio admin password
    npm test

## Structure (model, view, presenter)

| Folder | Job |
| --- | --- |
| `src/models` | Rules and data: requirements, enquiry checks, projects. `src/models/server` holds the database, files and sign-in |
| `src/presenters` | Turn model data into the text and figures a screen shows |
| `src/views` | Components and motion. `src/components/ui` holds shadcn/ui |
| `src/app` | Routes. They fetch from models, pass through presenters and render views |

Colors and motion are in `src/app/globals.css`.

## Hosting

Two ways to keep enquiries, uploads, settings and projects:

- **Vercel with a Postgres database, such as Neon.** Connect the database to the project, which adds `DATABASE_URL`, then add `ADMIN_PASSWORD`. Tables are made on the first visit.
- **A server with its own disk.** Needs Node 22, version 22.13 or newer. Back up the `data` folder.

| Setting | Use |
| --- | --- |
| `SITE_URL` | Public address, such as https://example.com |
| `GOOGLE_SITE_VERIFICATION` | Code from Google Search Console, to prove the site is yours (optional) |
| `DATABASE_URL` | Postgres address. When set, everything is kept there instead of in `data` |
| `ADMIN_PASSWORD` | Admin password, instead of `npm run admin` |
| `DATA_DIR` | Where data is kept. Default `data` |
| `TRUST_PROXY=1` | Only behind your own proxy. Counts sign-in attempts per visitor |

On Vercel without a database, the site shows its built-in projects, the contact form sends details by WhatsApp only, and the admin is off. If a database cannot be reached, the pages still open and enquiries go by WhatsApp.

`npm start` only answers on this computer. On a server, run `npx next start -H 0.0.0.0`.
Client reviews are added in the admin and show on the home page. Only add real ones, with the client’s permission.
Enquiries are saved in the admin. With a WhatsApp number in Studio details, the visitor also gets a ready-written WhatsApp message to send. Nothing is emailed.

## Photo sources

BLP's own work, taken from its public Instagram posts and reels. Files start with `blp-`. They were enlarged to 4K with Real-ESRGAN, so very fine detail is estimated. Swap in the original photos when you have them, using the same file names.

- `blp-arch-4k`, `blp-ceiling-4k`: reel DbyG1mdhZxJ
- `blp-tv-wall-4k`, `blp-kitchen-4k`: reel DaX2ADtBtLF
- `blp-living-4k`, `blp-living-before-4k`: YouTube short hHvfJqyHKTQ (1080p; the Instagram copy is softer)
- `blp-arch-cabinet-4k`: photo post DcxZFmbgeIB
- `blp-indhu-4k`: reel DhPnq7AAUmj
- `blp-pm-palem-4k`, `blp-slab-4k`: reel DgzpGnegoZV
- `blp-anakapalli-4k`: reel DWmIAmBgUO_
- `blp-scaffold-4k`: reel DWYxk3LAUeK


The rest are from Unsplash, under the Unsplash License (free for business use, no credit needed). These are stock photos, not BLP projects.

- `contact-villa-4k.jpg`: Akkash Shah, a resort in Rajkot, https://unsplash.com/photos/INjFL9qAHlo
- `contact-living-4k.jpg`: Rishi Raj Khare, a home interior in Chhattisgarh, https://unsplash.com/photos/-_HcP7vtW70
- `vizag-homes.jpg`: sai pixels, Visakhapatnam, https://unsplash.com/photos/3iAFxfDf0jU
- `vizag-coast-4k.jpg`: John Vimal Velpula, Visakhapatnam, https://unsplash.com/photos/gSZK-gG2iik
- `site.jpg`: Saumya jain, Ahmedabad, https://unsplash.com/photos/2wqCQc9WpIw
- `crew.jpg`: Abhishek Kirloskar, India, https://unsplash.com/photos/ncqwTBV5qCA
- `house.jpg`: Elite prop, Madurai, https://unsplash.com/photos/hmlP-v0vJ5o
- `plan-4k.jpg`: Sven Mieke, place not given, https://unsplash.com/photos/fteR0e2BzKo
- `living.jpg`: Poojan Thanekar, 3D render, https://unsplash.com/photos/-jk2BBoQxSk
- `tv-wall-4k.jpg`: Poojan Thanekar, 3D render, https://unsplash.com/photos/WzJtk0z5BZA
- `kitchen-modular.jpg`: Poojan Thanekar, 3D render, https://unsplash.com/photos/mSw-nC3pQ7k
- `bedroom-ceiling-4k.jpg`: sheela sahani, 3D render, Bangalore, https://unsplash.com/photos/h3wpq7IeMro
- `foyer.jpg`: sheela sahani, 3D render, Bangalore, https://unsplash.com/photos/o6lskGUZefo
- `living-open.jpg`: Poojan Thanekar, 3D render, https://unsplash.com/photos/CBstGVEgTlw
- `office.jpg`: Raj Rana, Mumbai, https://unsplash.com/photos/zCQsBI7ZltQ
- `cafe-india.jpg`: Mustafa Fatemi, Nagpur, https://unsplash.com/photos/P4az-VPxjNg
- `bathroom-tiled-4k.jpg`: Hari's Court Hotel, Gurugram, https://unsplash.com/photos/JU-5rt6aFNI
- `garden-house.jpg`: Hasan Fakhri, Kochi, https://unsplash.com/photos/mMTt4rBFpNs
- `courtyard-swing.jpg`: Vishwanth Pindiboina, place not given, https://unsplash.com/photos/_AiWkZLaysk
