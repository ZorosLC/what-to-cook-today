# What to cook today

A single-page meal planner for a high-protein, fat-loss diet with Indian and Western home cooking. It suggests dishes for each meal so they don't repeat, fits them to a daily protein and calorie target, plans the whole week, and builds a shopping list from that week's plan.

## Features

- **Today:** one suggestion per meal, with buttons for *Cooked it*, *Another idea* and *Never suggest*. It also shows a running total of protein and calories against the day's target.
- **Week plan:** seven days of meals with no dish repeated in the week. You can swap any slot, or tap *Never suggest* to hide a dish for good and have another take its place.
- **Shopping list:** the total quantity of every ingredient needed for the whole week's plan (for example "chicken 1.2 kg, eggs 18, onion 9"), scaled by the number of portions per meal and grouped by aisle. Items can be ticked off, and *Copy list* copies the list to paste into WhatsApp or a notes app.
- **Saving meals:** *Cooked it* opens a save step showing the recipe's ingredients, which you can edit to match what was actually made (amounts, swaps, extras), along with protein, calories, fiber and a note.
- **Live nutrition:** protein, carbs, calories and fiber update as ingredients are changed, using the food table in `foods.js`. Dish figures are calculated from their own recipes with the same table.
- **Automatic sync:** optional, through your own free Firebase database. See [SYNC.md](SYNC.md). The database address and key stay in the sync code on your phones, not in this repository.
- **Send a copy or back up:** Settings can send a copy of everything as a small text file and merge it in on another device. It also works as a backup. This is a copy, not a live sync.
- **History:** every logged meal is kept with no time limit. It has totals, search across dishes, ingredients and notes, the ingredients actually used, and Edit and Remove on each entry.
- **No repeats:** a dish cooked in the last *N* days isn't suggested (14 by default). The same protein isn't suggested two days running for a meal.
- **Portions sized to your target:** the protein part of a meal (chicken, fish, egg whites, paneer, tofu, soya) grows until the day reaches the protein target, and roti, rice or bread is halved when needed. Portions never grow past the calorie or carb limit. Recipes and the shopping list use the adjusted amounts.
- **Top-up snacks:** when the day's meals fall short of the protein or fiber target, Today suggests up to two snacks to close the gap, and the week plan includes them (and the shopping list buys for them).
- **Settings:**
  - daily protein and fiber targets, plus calorie and carb limits
  - supplements you take every day (whey, psyllium, etc.), counted toward the targets
  - meals per day (2 to 5)
  - which meals are packed as a tiffin (only dishes that travel well), with an option to apply this on weekdays only
  - foods to exclude, matched against ingredients
  - allowed protein types and cuisines
  - vegetarian weekdays
  - your own dishes
- Nearly 400 built-in dishes, half of them quick recipes with at most four steps, each with a full recipe (ingredients with quantities that scale by portions, and step-by-step method) plus rough protein and calorie estimates.

## Install the app

Open **https://zoroslc.github.io/what-to-cook-today/** on your phone:

- **Android (Chrome):** menu ⋮ → *Install app* or *Add to Home screen*.
- **iPhone (Safari):** Share → *Add to Home Screen*.

It then opens full-screen like a normal app and works offline. Data is saved on that phone.

## Running it

The app is `index.html`, with recipes in `recipes.js` and ingredient nutrition in `foods.js`, and most of the newer dishes in `dishes.js`. There is no build step. Open it in a browser or host it anywhere static, such as GitHub Pages.

- **Hosted as a Claude artifact:** history, the week plan and settings are shared live between everyone who opens the page.
- **Anywhere else:** everything is saved in the browser's local storage on that device, and shared with other devices if automatic sync is on.

Nutrition figures are rough estimates for one adult portion. They are not medical advice.
