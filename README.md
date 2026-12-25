# Temuulen Norovpel's portfolio

A one-page portfolio told as a 1930s cartoon, in English and Mongolian. Built with Next.js.

```sh
npm install
npm run dev     # http://localhost:3000
```

## Where things are

| File | What it holds |
| --- | --- |
| `src/content.js` | All text and links, in both languages. Edit this to update the site. |
| `src/components/Site.js` | The page |
| `src/components/Sipu.js` | The animated character |
| `src/components/Posters.js` | The project posters, drawn as SVG |
| `public/art/` | Sprite sheets and scenes |

To add a project, add an entry to `work.posters` in both languages and a drawing with the same `id` in `Posters.js`. Smaller projects go in `work.shorts` and need no drawing.

## Contact form

The form sends through EmailJS and needs these variables in `.env.local` and on Vercel:
`NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`.
Without them it shows the email address instead.

## Credits

- Sipu, the bosses and the campus come from [Crunch Before Christmas](https://github.com/akmet777/devin-christmas).
- Fonts: Chango, Oi and Alegreya Sans, all under the SIL Open Font License.
