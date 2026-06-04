# My Portfolio Website

A personal portfolio I built to practice React and put my projects in one place. Built with React and Tailwind CSS.

## Why I Built This

I wanted a place to showcase my projects and get more hands-on experience with React. I'd been using React for a while but mostly on guided projects, so this was my first time building something from scratch on my own — deciding the structure, the design, everything.

## What's In It

- **Hero** — quick intro about who I am
- **Skills** — languages and tools I know
- **Projects** — everything I've worked on, with descriptions and GitHub links where available
- **Contact** — ways to reach me

## Tech Stack

- React
- Tailwind CSS v4
- Vite

## Challenges

A few things that tripped me up along the way:

**1. Tailwind v4 setup**
Getting Tailwind to work with Vite wasn't as straightforward as I expected. The `@tailwindcss/vite` package wasn't installing to the right directory the first time, which threw errors when I tried to run the dev server. Had to make sure I was running the install command from inside the project folder.

**2. React component structure**
Breaking the UI into separate components (`Hero.jsx`, `Skills.jsx`, `Projects.jsx`, etc.) was something I had to think through. It wasn't obvious at first how to split things up and how components fit together, but once it clicked it made everything a lot cleaner and easier to manage.

**3. Getting the design right**
This one took more time than I thought. Figuring out how colors, spacing, and fonts work together to make something look professional — not just functional — was a real challenge. Went through a few iterations before landing on something I was happy with.

## Running It Locally

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

## Author

Chakshu Grover — [LinkedIn](https://www.linkedin.com/in/chakshu-grover) · [GitHub](https://github.com/chakshugr)
