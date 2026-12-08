# GCBI Blantyre website (Next.js + Tailwind CSS)

Next.js 14 (App Router, TypeScript) and Tailwind CSS 3. Seven real pages:
`/`, `/about`, `/volunteers`, `/academics`, `/alumni`, `/apply`, `/contact`.

## Run it

    npm install
    npm run dev       # http://localhost:3000
    npm run build     # production build check

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com choose Add New > Project and import it.
3. Vercel detects Next.js automatically. Click Deploy. No settings needed.

## Where to edit things

| What | File |
| --- | --- |
| Email, WhatsApp, Facebook, address, menu links | `lib/site.ts` |
| Volunteers (names, roles, bios, photos) | `lib/data.ts` > `volunteers` |
| Graduation and campus slider photos and captions | `lib/data.ts` > `graduationSlides`, `campusSlides` |
| Alumni cohorts, group photo and names | `lib/data.ts` > `cohorts` (add one object per cohort) |
| Statement of Faith cards | `lib/data.ts` > `faith` |
| Page text (About, Academics, Apply, Home) | `app/<page>/page.tsx` |
| Colours (light and dark) | `app/globals.css` (CSS variables at the top) |
| Photos | `public/images/...` |

To give a volunteer a photo: save a square JPG in `public/images/volunteers/` and add
`photo: "/images/volunteers/<file>.jpg"` to their entry in `lib/data.ts`.

## Still to do

- Phone number: none was supplied, so there is no Phone card or footer icon.
- About page: add the history of GCBI Blantyre (start date, founders).
- Academics page: add any application fee and deadline.
- Photos for Mr Dalitso Numeri, Mr Happy Chirwa, Mrs Jacqueline Kapanga and Miss Alpha Bekelesi.
- Contact form: it opens the visitor's email app with the message ready to send. To send from
  the server instead, add `app/api/contact/route.ts` using an email service (for example Resend)
  and call it from `components/ContactForm.tsx`.
- Google Map (optional): add this inside `app/contact/page.tsx`:

      <iframe
        title="Map of GCBI Blantyre"
        src="https://www.google.com/maps?q=Mpemba+Chadzunda+Blantyre+Malawi&output=embed"
        className="my-4 aspect-video w-full rounded-xl border border-line"
        loading="lazy"
      />
