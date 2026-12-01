# 🫐 Blueberry Boss

Run a tiny blueberry stand and learn how money and markets work.

Each day you buy berries from the farmer, pick a price, open the stand, and watch customers decide whether to buy. At the end of the day you count your profit (or loss). Every day brings a new event (a heat wave, a rival stand, berries going squishy) and teaches a new economics idea through short principle cards and a quiz. The game lasts 21 days, and you can put your final score on the high-score board.

## What you learn

There are 63 principles in total, three per day. Examples include profit, the law of demand, willingness to pay, supply, scarcity and inventory. Each card has a short explanation, an example from your stand, a real-world example, a key word, and a quiz question. Each correct answer is worth +$5.

The full game design is in [PLAN.html](PLAN.html).

## Getting started

You need [Node.js](https://nodejs.org/) 18 or newer.

```bash
npm install
npm run dev
```

Then open <http://localhost:5199>.

`npm run dev` starts two things together:

- **Server** (Express) on port 3199. It restarts automatically when files in `server/` or `shared/` change.
- **Game** (React + Vite) on port 5199. It sends `/api` requests to the server.

## Running a production build

```bash
npm run build   # builds the game into client/dist
npm start       # serves the game and the API on http://localhost:3199
```

Set the `PORT` environment variable to use a different port.

## Deploying

The game page is hosted on Vercel and the Express server on Render. Vercel can't host the server because it keeps games in memory and in files.

1. **Render (server):** in Render, choose **New → Blueprint** and pick this repo. It reads [render.yaml](render.yaml) and creates a free web service called `blueberry-boss`.
2. **Vercel (game):** import this repo in Vercel. [vercel.json](vercel.json) builds the game into `client/dist` and passes every `/api/...` request on to Render.

If Render gives your service a URL other than `https://blueberry-boss.onrender.com`, update the `destination` in `vercel.json` to match.

On Render's free plan, the server sleeps after about 15 minutes with no visitors, so the first request after that takes up to a minute. The free plan also has no permanent disk, so saved games and high scores are wiped whenever the server restarts or redeploys.

## Project layout

```
client/            React game (Vite)
  src/components/  Screens: start, shop, live day, results, lessons, game over
  src/art/         Drawn scene, people and icons
  src/music.js     Background music
  src/sound.js     Sound effects
server/            Express API
  index.js         Routes, saving games and high scores
  game.js          Game rules: days, customers, sales, scoring
  lessons.js       The economics principles and quiz questions
shared/
  market.js        Market maths used by both the server and the game
saves/             Saved games and high scores (created on first run, not committed)
```

## API

| Method | Route            | What it does                          |
| ------ | ---------------- | ------------------------------------- |
| POST   | `/api/new-game`  | Start a new game                      |
| GET    | `/api/game/:id`  | Load a saved game                     |
| POST   | `/api/start-day` | Buy stock, set a price, open the stand |
| POST   | `/api/end-day`   | Close the stand and get the day's result |
| POST   | `/api/quiz`      | Answer the day's quiz question        |
| GET    | `/api/scores`    | Get the high-score board              |
| POST   | `/api/scores`    | Save a finished game's score (top 10 kept) |

## Saved data

Games and scores are written to `saves/games.json` and `saves/scores.json`, so nothing is lost when the server restarts. Games nobody has played for 30 days are removed automatically. The `saves/` folder is in `.gitignore`.
