# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## Contact form email

Copy `.env.example` to `.env` in the project root, then replace the sample values
with your Resend API key and destination email. The sample values are placeholders,
not working credentials. The fallback `onboarding@resend.dev` sender is only for
testing and can deliver only to the email address associated with your Resend
account. To send to another address, verify a domain in Resend and set
`RESEND_FROM_EMAIL` to an address on that domain.

For Vercel deployments, add `RESEND_API_KEY` and `CONTACT_TO_EMAIL` under the
project's Environment Variables. Also add `RESEND_FROM_EMAIL` if sending from a
verified domain, then redeploy. Never commit `.env` or share your API key.

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
