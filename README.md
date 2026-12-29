# Python Quest

A game for learning Python, on the web and Android. Players work through 39 levels across 10 worlds. They write and run real Python code right in the browser, and they earn XP, stars, streaks and trophies along the way.

The whole game is one HTML file with no server or sign-up. This project also wraps it as an Android app.

---

## Features

- **Real Python in the browser.** Code runs with [Skulpt](https://skulpt.org), so there's nothing to install.
- **39 levels in 10 worlds.** Each level has a short lesson, an example you can run, a "predict the output" question and a coding challenge.
- **Boss fights** at the end of seven worlds. Each one combines everything taught so far.
- **Three difficulty levels:** Beginner, Intermediate and Expert.
- **Practice Arena.** Questions are generated fresh every round and weighted toward the levels you've missed most.
- **Game systems:** hearts, 1–3 stars per level, XP and ranks, day streaks with streak freezes, combos and 25 trophies.
- **Daily challenge.** Five new questions every day for bonus XP, with its own streak.
- **Leaderboard.** Weekly and all-time XP rankings for signed-in players, showing only a display name they choose.
- **Code playground.** Write and run any Python, including programs that ask questions with `input()`, and save up to 30 programs.
- **Certificates.** A certificate image for each finished section, with the player's name, date, stars and difficulty.
- **Classroom mode.** Teachers create a class code, students join it, and the teacher follows everyone's progress.
- **Install and play offline.** The website installs like an app and keeps working without internet after the first visit.
- **Turtle graphics.** The playground draws pictures with `import turtle`.
- **Sound and celebrations.** Sounds, vibration and confetti, with a mute switch.
- **Game-stats dashboard** for the owner: anonymous counts of players and of how each level goes.
- **Email accounts with cloud saves.** Players can continue on any device, or play as a guest.
- **Four course sections** (Foundations, Core Skills, Advanced, Pro Skills) that group the worlds and unlock in order.
- **A lesson timer.** Finishing faster than the target time earns bonus XP.
- **Built for phones.** It has a symbol-key bar (`( ) : " = [ ]` and Tab) and auto-indentation, so writing code on an Android keyboard is practical.
- **Light and dark themes.** It follows the device setting.

---

## How to play

1. Create an account or play as a guest, then choose a difficulty. The map appears once you've picked one.
2. Tap the first level on the map.
3. Read the lesson and press **Run this example** to see the code in action.
4. Answer the **predict the output** question.
5. Solve the **code challenge**:
   - **Run** is free. Use it to experiment as often as you like.
   - **Check** submits your code. A wrong check costs a heart.
6. Finish with hearts left to earn stars and unlock the next level.

If you run out of hearts, the level restarts. Progress on other levels is never lost.

### Difficulty

| | Hearts | Hints | Answer shown | Quiz style | XP |
|---|---|---|---|---|---|
| **Beginner** | 5 | Free | After 1 failed check | Multiple choice | 1× |
| **Intermediate** | 3 | Cost 5 XP | After 2 failed checks | Multiple choice | 1.5× |
| **Expert** | 2 | None | Never | Type the exact output | 2× |

On Expert, the starter code also has its helper comments removed.

Players choose a difficulty before the map appears. They can change it any time from the map or their profile. Each cleared level shows a tag for the hardest difficulty it was beaten on. Replaying a level on a harder difficulty earns its full XP again. Replaying on the same difficulty only earns XP for new stars.

### Lesson timer and speed bonus

A timer runs while a lesson is open, and pauses when the app or tab is in the background. Each lesson has a target time:

| Difficulty | Normal lesson | Boss |
|---|---|---|
| Beginner | 6:00 | 9:00 |
| Intermediate | 4:00 | 6:00 |
| Expert | 3:00 | 4:30 |

| Finished within | Rating | Bonus on a first clear |
|---|---|---|
| Half the target | Lightning | +50% of the level's XP |
| The target | Quick | +25% |
| Twice the target | Steady | none |
| Longer | Unhurried | none |

Slow players are never penalised.

On replays, beating your best time with a Lightning or Quick pace earns +10 XP before the difficulty multiplier. Best times show on the map under each level.

### Stars

Stars depend on how many hearts you lose in a level:

| Hearts lost | Stars |
|---|---|
| 0 | 3 |
| 1 | 2 |
| 2 or more | 1 |

### Practice Arena

Practice unlocks after you clear your first level.

- **Round size:** each round has 8 questions taken from the levels you've cleared.
- **Mix of questions:**
  - Most quiz questions are generated with new values every time.
  - The correct answer is worked out by running the code in Python.
  - The wrong options come from common mistakes, like going one step too far with `range` or mixing up `//` and `%`.
  - Each round also includes 1 code challenge on Beginner, or 2 on the higher difficulties.
- **Weak spots:**
  - A wrong answer anywhere in the game marks that level as a weak spot.
  - Weak-spot levels come up more often in practice.
  - Getting their questions right in practice clears the mark.
- **Combos:**
  - Each answer that's right on the first try raises your combo.
  - Quiz XP is 5 × your combo, up to 5×.
  - A wrong answer resets the combo to zero.
- **No hearts:** practice never ends early.

### Daily challenge

The daily challenge unlocks after you clear your first level.

- **Questions:** 5 new questions each day, generated from the levels you've cleared.
- **Resuming:** leave part way through and you come back to the same questions where you stopped.
- **XP:** 10 for each correct answer, plus 25 for a perfect score. Both are multiplied by your difficulty.
- **Challenge streak:** finishing on consecutive days builds a separate challenge streak. Seven in a row earns the **Seven Sunrises** trophy.
- **New challenge:** a new one arrives at midnight, your time.

### Streak freezes

Playing anything (a level, practice or the daily challenge) keeps your day streak going.

- **Earning:** every 7 days in a row earns a **streak freeze**, up to 2 at a time.
- **Using:** if you miss a day, a freeze is used automatically and the streak carries on. Missing two days uses two freezes.
- **On the map:** the flame on the streak chip is dim until you've played today. Your freezes show next to it.

### Leaderboard

Signed-in players appear on two boards: **This week** and **All time**. Each lists the top 50.

- **What's shown:** only a display name and XP. The name defaults to the player's first name and can be changed or hidden in the profile.
- **Weekly reset:** weeks start on Monday at 00:00 UTC.
- **Guests:** they see an invitation to create an account. Everything they've earned comes with them.
- **Setup:** the leaderboard needs the updated `firestore.rules` (see "Setting up accounts"). Until those rules are published, the screen says the leaderboard isn't switched on yet.
- **Honesty:** scores are reported by each player's own device, and the rules only check that they're sensible numbers. Treat the leaderboard as friendly competition, not proof of skill.

### Code playground

The playground is a free editor for any Python the game's engine supports.

- **Running code:** **Run** shows output as it's printed, and `input()` asks for an answer in the output area.
- **Limits:** programs stop after 15 seconds, and **Stop** ends one early.
- **Saving:** save up to 30 programs of up to 10,000 characters each. Signed-in players get them on every device.
- **Examples:** Hello, Guess the number, Times table, Turtle spiral, Turtle star and Shopping list.
- **Turtle graphics:** code that starts with `import turtle` gets a drawing area below the editor. Drawings can take up to 60 seconds, and `turtle.done()` is fine to use.

### Certificates

Finishing every level in a section earns a certificate.

- **Where:** find it in that section on the map, on the level result screen, and in the profile.
- **What it shows:** the player's name (editable), the section and its worlds, the date it was finished, levels, stars and the lowest difficulty used across the section.
- **Saving it:** on the website, **Download image** saves a PNG. In the Android app, take a screenshot or use the website.

### Classroom

Classroom mode lets a teacher follow a group of students. Everyone needs an account.

- **Teachers:** open **Classroom** on the map (or from the profile) and create a class. Each class gets a 6-character code, like `K7PQ2M`. A teacher can run up to 20 classes.
- **Students:** open **Classroom**, enter the code and the name the teacher should see, and tap **Join class**. Before joining they're told exactly what the teacher will see.
- **What the teacher sees:**
  - each student's name, XP, levels finished, stars, streak and the day they last played;
  - the level they're on, and up to three levels where they keep getting answers wrong;
  - totals for the class, including how many played this week and how many may need help.
- **What the teacher can do:** sort the table, download it as a spreadsheet (CSV, on the website), remove a student, or delete the class.
- **What the teacher never sees:** students' emails or their answers.
- **Updates:** a student's row updates whenever they play while signed in. Leaving a class stops the sharing straight away.

### Sound and celebrations

- **Sounds:** right and wrong answers, level complete, new trophies and new ranks each have their own sound. They're made in the browser, so there are no sound files.
- **Vibration:** phones that support it buzz briefly on a wrong answer.
- **Confetti:** for finished levels, perfect rounds, new ranks and certificates.
- **Settings:** **Profile → Sound and effects** turns sound and vibration off. Confetti is skipped when the device asks for reduced motion.

### Install and play offline (website)

- **Installing:** in Chrome or Edge, the map shows **Install Python Quest** when the browser allows it. On an iPhone, use **Share → Add to Home Screen**.
- **Offline:** after one visit with internet, the game works offline, including lessons, practice, the daily challenge and the playground. A banner shows while offline, and progress syncs when the connection returns.
- **How it works:** a service worker (`sw.js`, written by `npm run build`) keeps the page, the Python engine, Firebase and the fonts. Each build gives it a new version, so players get updates on their next visit with internet.
- **Android app:** it already has everything built in, so it doesn't use this.

### Game-stats dashboard (owner only)

The account in `ADMIN_EMAILS` (in `src/index.html`) sees **Profile → Game stats**. The same email must also be in `isAdmin()` in `firestore.rules`, and the account's email must be verified.

- **Daily numbers:** active devices, new devices, levels finished, daily challenges and practice rounds, with a 14-day chart.
- **Every level:** how often it was started, finished and lost (out of hearts), and its finish rate. Levels finished less than half the time (after at least 5 starts) are marked **Hard**.
- **Privacy:** counts are anonymous. No names, emails or account IDs are sent, and the database rules only let each write raise a counter by 1.
- **Accuracy:** a person on two devices counts twice, and counts start from the day this was published.

### Ranks

| XP | Rank |
|---|---|
| 0 | Hatchling |
| 80 | Coiler |
| 200 | Scripter |
| 380 | Pythonista |
| 600 | Serpent Sage |
| 880 | Code Wizard |
| 1200 | Python Legend |
| 1650 | Python Master |
| 2200 | Grandmaster Coder |

---

## Curriculum

| World | Levels | Topics |
|---|---|---|
| 1. The Hatchery | Say Hello · Name Your Boxes · Number Crunch · String Theory | `print`, variables, `+ - * / // % **`, `len`, `.upper()`, f-strings |
| 2. Fork in the Path | True or False · Choose Your Path · Many Roads | comparisons, `and`/`or`, `if`/`else`, `elif` |
| 3. Loop Caves | Loop the Loop · Loot Bag · Treasure Count | `for`, `range`, lists, `append`, running totals, `while` |
| 4. Function Forge | Spell Crafting · The Inventory · **Boss: The Vowel Serpent** | `def`, `return`, dictionaries |
| 5. Slice Market | Slice It Up · Split the Bill · Clean-Up Crew · **Boss: The Mirror Merchant** | slicing, negative indexes, `split`/`join`, `strip`/`lower`/`replace` |
| 6. Error Swamp | Shape Shifters · Catch the Bug · **Boss: The Swamp Gremlin** | `int`/`str`/`float`, `try`/`except ValueError` |
| 7. Class Citadel | List Magic · Blueprints · Spellbook Methods · **Boss: The Python King** | list comprehensions, classes, `__init__`, `self`, methods |
| 8. Data Docks | Packed Crates · No Duplicates · Line Them Up · Pairing Up · **Boss: The Harbour Master** | tuples and unpacking, sets, `sorted` with `reverse` and `key`, `enumerate`, `zip` |
| 9. Module Mountain | Borrowed Tools · Ready-Made Settings · Tiny Spells · Bottomless Bag · **Boss: The Mountain Oracle** | `import math`, default and keyword arguments, `lambda`, `*args`, returning tuples |
| 10. Legacy Keep | Name Tags · Family Traits · Calling the Elders · Echo Chamber · **Final Boss: The Grand Archmage** | `__str__`, inheritance and overriding, `super()`, recursion |

---

## How answers are checked

A code challenge can be checked in up to three ways:

1. **Output.** What your code prints must match the expected output. Trailing spaces are ignored.
2. **Hidden tests.** For functions and classes, extra `assert` lines run after your code with different inputs. This means hard-coding the answer doesn't pass.
3. **Required features.** Some challenges check that you used the concept being taught. For example, a loop challenge needs a `for` loop rather than five `print` lines.

Error messages are rewritten in plain language. For example, a `NameError` becomes:

> Python doesn't know the name "scroe". Check the spelling, or put text in quotes.

Programs that run longer than 3 seconds are stopped, so an infinite loop can't freeze the game.

---

## Putting the website online

The website is hosted on Netlify, connected to this repository. Every change to the `main` branch rebuilds and publishes it automatically, using the settings in `netlify.toml`: build command `npm run build`, publish folder `site`. Pull requests get their own preview link, so changes can be tried before they go live.

To test on your own computer, run `npm run build`, then open `site/index.html`, or run:

```bash
npx serve site
```

The website loads the Python engine from the jsDelivr CDN, so players need internet the first time. The Android app has everything bundled and works offline.

---

## Project layout

```
python-quest-app/
├── src/index.html              ← the game (edit this one)
├── scripts/build.mjs           ← makes site/ and www/ from src/index.html
├── scripts/make-icons.py       ← redraws the app icon and splash screens
├── assets/icon-512.png         ← app icon (also used as the website icon)
├── android/                    ← the Android project (Capacitor)
├── .github/workflows/android.yml  ← builds the APK on GitHub for free
├── netlify.toml                ← settings if Netlify deploys from GitHub
├── capacitor.config.json
└── package.json
```

`npm run build` creates two folders. Both are generated, so don't edit them by hand:

| Folder | What it is | Python engine and fonts |
|---|---|---|
| `site/` | The website you put on Netlify | Loaded from the internet |
| `www/` | The game inside the Android app | Bundled, so the app works **offline** |

Inside the app, the "Download APK" card is hidden automatically.

---

## Building the Android app (free, using GitHub)

The APK is built on GitHub's servers, so you don't need Android Studio.

### 1. Put the project on GitHub

1. Create a free account at github.com.
2. Click **New repository**, name it `python-quest` and click **Create**.
3. On the empty repository page, click **uploading an existing file**.
4. Drag in **everything inside** the `python-quest-app` folder, including the `.github` folder.
   - On Windows, hidden folders may not show up. Turn on **View → Hidden items**.
   - On a Mac, press `Cmd + Shift + .` in Finder to show the `.github` folder.
5. Click **Commit changes**.

If the `.github` folder didn't upload, create the workflow by hand:
1. Go to **Actions → set up a workflow yourself**.
2. Name the file `android.yml`.
3. Paste in the contents of `.github/workflows/android.yml` and commit.

### 2. Add the signing key (once)

The signing key proves that each new version of the app comes from you. Without it, phones refuse to install updates over an older version.

1. In your repository, go to **Settings → Secrets and variables → Actions → New repository secret**.
2. Add two secrets, using the files in the separate `python-quest-signing-key` folder:

| Secret name | Value |
|---|---|
| `ANDROID_KEYSTORE_BASE64` | The whole contents of `ANDROID_KEYSTORE_BASE64.txt` |
| `ANDROID_KEYSTORE_PASSWORD` | The contents of `ANDROID_KEYSTORE_PASSWORD.txt` |

> **Keep the signing key folder private and backed up.** Never upload it to GitHub or your website. If you lose it, you can't publish updates to the same app.

### 3. Build

1. Go to the **Actions** tab, open **Build Android app**, and click **Run workflow**.
2. The build takes about 5–10 minutes.
3. From then on, it also runs automatically every time you change files on the `main` branch.

### 4. Get the APK

When the run finishes with a green tick, open the **Releases** section on the right of your repository page and download `python-quest.apk`.

The newest version is always at this link:

```
https://github.com/YOUR-NAME/python-quest/releases/latest/download/python-quest.apk
```

### Installing on a phone

1. Open the APK on the phone.
2. When Android asks, allow your browser or file manager to **install unknown apps**.
3. Tap **Install**.

Apps installed this way update by installing a newer APK over the old one. Progress is kept, as long as the same signing key is used.

---

## Download link on the website

The game page has a **Python Quest for Android** card with a **Download APK** button. It links to whatever `APK_URL` is set to, near the top of the main script in `src/index.html`:

```js
const APK_URL = "python-quest.apk";
```

**Option A: host the APK next to the game on Netlify (works with drag and drop).**
1. Download `python-quest.apk` from your GitHub release.
2. Put it in the website folder next to `index.html`.
3. Drag the folder onto Netlify.

The card checks whether the file is there. If it is, the button shows the file size. If not, the card says "Coming soon" until you add it.

**Option B: link straight to GitHub (updates itself).**
1. Change the line to your release link:
   ```js
   const APK_URL = "https://github.com/YOUR-NAME/python-quest/releases/latest/download/python-quest.apk";
   ```
2. Upload the site once more.

After that, every new GitHub build is offered automatically, with no need to re-upload the website.

---

## Setting up accounts (Firebase)

Players can create an account with their email and password, and their progress saves online. They can then carry on from any phone or computer.

Accounts use [Firebase](https://firebase.google.com), Google's free service for logins and data. Until you add your Firebase settings, the game runs in **guest mode**, saving on each device only.

1. Go to [console.firebase.google.com](https://console.firebase.google.com) and click **Add project**. Name it `python-quest` and follow the steps. Google Analytics is optional; you can switch it off.
2. **Turn on email sign-in:** open **Security → Authentication → Get started → Sign-in method**, turn on **Email/password**, and click **Save**.
3. **Create the database:**
   1. Open **Databases & Storage → Firestore → Create database**.
   2. Pick a location near your players, e.g. `europe-west`, and start in **production mode**.
   3. Open the **Rules** tab, replace everything with the contents of `firestore.rules` from this project, and click **Publish**. Do this again whenever `firestore.rules` changes. The leaderboard, classrooms and game stats each need the latest version.
4. **Get your settings:**
   1. Click the gear icon, then **Project settings → General → Your apps**, and click the web icon `</>`.
   2. Name the app `Python Quest` and click **Register app**. Leave "Firebase Hosting" unticked.
   3. Firebase shows a `firebaseConfig` block. Copy the values of `apiKey`, `authDomain`, `projectId` and `appId`.
5. **Paste them into the game:** in `src/index.html`, search for `FIREBASE_CONFIG` and fill in the four values:

   ```js
   const FIREBASE_CONFIG = {
     apiKey: "AIza...",
     authDomain: "python-quest-xxxx.firebaseapp.com",
     projectId: "python-quest-xxxx",
     appId: "1:1234:web:abcd"
   };
   ```

   These values are meant to be public, so it's safe for them to be in the page. The `firestore.rules` file is what keeps each player's data private.
6. **Allow your web addresses:** in **Authentication → Settings → Authorized domains**, add `pythonquest-game.netlify.app` and your own domain.
7. Commit the change on GitHub. That rebuilds the app, and Netlify rebuilds the website.

### Google and Facebook sign-in (website)

The sign-in screen also offers **Continue with Google** and **Continue with Facebook**. Each must be switched on in Firebase (below). Until it is, clicking its button tells the player that option isn't switched on yet. To hide a button, remove it from `SOCIAL_SIGN_IN` in `src/index.html`.

These buttons appear on the website only. Google and Facebook block sign-in inside an app's built-in browser, so the Android app offers email sign-in. Players who sign up with Google on the website can't yet sign in to the app; supporting that needs a native sign-in plugin.

**Google:**
1. In Firebase, open **Authentication → Sign-in method → Add new provider → Google**.
2. Turn it on, choose a support email, and click **Save**.

**Facebook:**
1. Go to [developers.facebook.com/apps](https://developers.facebook.com/apps) and click **Create app**.
2. Choose the use case **Authenticate and request data from users with Facebook Login**.
3. Under **Use cases → Facebook Login → Customize**, add the **email** permission.
4. In **App settings → Basic**, copy the **App ID** and **App secret**.
5. In Firebase, open **Authentication → Sign-in method → Add new provider → Facebook**, paste both values, and copy the **OAuth redirect URI** it shows. Then click **Save**.
6. Back in Meta, paste that URI into **Facebook Login → Settings → Valid OAuth Redirect URIs**, and save.
7. In **App settings → Basic**, fill in:
   - **Privacy policy URL:** `https://pythonquest-game.netlify.app/privacy.html`
   - **User data deletion:** choose "Data deletion instructions URL" and use `https://pythonquest-game.netlify.app/privacy.html#delete`
   - An app icon and a category, e.g. Education.
8. Switch the app from **Development** to **Live**. Until then, only people you add under **App roles** can sign in with Facebook.

**Before going live:** open `src/privacy.html` and replace `CONTACT_EMAIL` with the email address players should write to.

**What players see:**

- On first open, they get a sign-up screen with a **Play as guest** option.
- New accounts get a verification email. Players can still play before verifying.
- **Forgot password?** sends a reset link.
- Creating an account keeps everything earned as a guest.
- **Delete my account** on the profile screen removes the sign-in and all online progress.
- The profile screen (tap the round avatar) shows the player's name, email, whether progress is saved, their stats and difficulty, and **Sign out**.
- Progress made offline is kept on the device and syncs the next time the player is online.

---

## App Check (website)

App Check makes Firebase accept requests only from your real website, not from scripts that copy your Firebase settings. On the website it uses reCAPTCHA Enterprise, which runs invisibly with no puzzles for players.

**The Android app can't use it yet.** reCAPTCHA doesn't run inside the app's built-in browser. The Android method, Play Integrity, needs a native plugin and the app published on Google Play. So turn App Check on and **monitor**, but don't **enforce** it while players use the APK. Enforcing would lock app players out of sign-in and saving.

1. **Create a reCAPTCHA key:**
   1. In the [Google Cloud console](https://console.cloud.google.com), select **python-quest-1aafa**.
   2. Search for **reCAPTCHA** and open it. Enable the API if asked.
   3. Click **Create key**. Choose type **Website**, and add the domains `pythonquest-game.netlify.app` plus your own domain. Never add `localhost`.
   4. Leave **Use checkbox challenge** off, then create the key and copy its ID (the site key).
2. **Register the website in App Check:** in Firebase, open **Security → App Check → Apps**, click your web app, choose **reCAPTCHA Enterprise**, paste the site key, and **Save**. Keep the default token time (1 hour) and score threshold (0.5).
3. **Paste the site key into the game:** in `src/index.html`, set `const APP_CHECK_SITE_KEY = "your key";` and commit.
4. **Watch the numbers:** after a day or two, open **App Check → APIs → Cloud Firestore** and **Authentication**. Website traffic should show as **Verified**. App traffic shows as **Outdated client**, which is expected.
5. **Enforce later**, only once the Android app also sends App Check tokens, or if you stop offering the APK. Enforcement is set separately for each service on the **APIs** tab.

---

## Building on your own computer (optional)

This needs Node.js 22+, Java 21 and Android Studio.

```bash
npm install
npm run build          # makes site/ and www/
npm run android        # copies www/ into the app and opens Android Studio
```

In Android Studio, click **Run** to install the app on a connected phone or emulator.

To change the icon, edit and run `python3 scripts/make-icons.py .` (needs Pillow).

---

## Publishing on Google Play (later)

Play Store uploads need an **AAB** file instead of an APK. To make one:

1. In the workflow, change `assembleRelease` to `bundleRelease`.
2. Change the copied file to `app/build/outputs/bundle/release/app-release.aab`.

You'll also need a Google Play developer account. Use the same signing key.

---

## Saved progress

Progress includes XP (all-time and this week), stars, best difficulty and best time per level, weak spots, trophies, streaks and streak freezes, the daily challenge, saved programs, certificate dates and name, leaderboard settings and the chosen difficulty.

- **Guests:** saved in the browser's `localStorage` under `pyquest.v1`, on that device only.
- **Signed-in players:** saved on the device under `pyquest.v1.u.<account id>`, and in Firestore at `players/<account id>`.
  - Both copies are merged when a player signs in, so nothing earned on either is lost.
  - A reset from the profile screen wins over older copies on other devices.

**Reset progress** is on the profile screen.

---

## Adding levels

All content lives in the `<script id="levels">` block near the top of `src/index.html`. Run `npm run build` after editing.

To add a world, add an entry to `WORLDS`:

```js
{ name: "World Name", desc: "One-line summary" }
```

To add a level, append an object to `LEVELS`:

```js
{
  id: "unique-id",
  world: 7,                 // index into WORLDS
  title: "Level Title",
  blurb: "Short subtitle",
  boss: false,              // optional: boss styling
  badge: "trophy-id",       // optional: trophy awarded on clear
  lesson: `<p>HTML lesson text…</p>`,
  example: `print("runnable example")`,
  steps: [
    { type: "quiz",
      code: `print(1 + 1)`,
      q: "What is printed?",
      options: ["11", "2", "1 + 1", "An error"],
      answer: 1,                         // index of the correct option
      why: "Explanation shown after answering." },
    { type: "code",
      prompt: "What the player must do (HTML allowed)",
      starter: `# starting code\n`,
      expect: "exact expected output",   // optional
      test: `assert f(2) == 4, "f(2) should be 4"`,  // optional hidden tests
      requires: ["\\bfor\\b"],           // optional regexes the code must match
      requiresMsg: "Use a for loop.",
      hint: "Hint text",
      solution: `the reference solution` }
  ]
}
```

To add practice questions for a level, add a generator to `GEN` with the same key as the level `id`. It returns:

- `code`: the question code
- `wrong`: code that models common mistakes
- `lit`: literal wrong answers
- `why`: the explanation shown after answering

The game runs all of the code to get the correct answer and the wrong options.

A level needs a matching generator before practice can generate questions for it. Levels without one still appear in practice using their own quiz and code challenge.

Before shipping new content, check two things for every challenge:

- the `solution` passes every check;
- the `starter` code does **not** pass.

---

## Known limitations

- **Python coverage.** Skulpt implements most of core Python 3, which covers everything in the curriculum. It does not support third-party libraries (NumPy, pandas), file access or `input()`. Some advanced standard-library modules are missing too.
- **No leaderboard or teacher dashboard yet.** Accounts save each player's own progress only.
- **The website needs internet on first load** to fetch the Python engine (about 1 MB). The Android app works offline.

---

## Tech

- **App:** one self-contained HTML file with vanilla JavaScript and CSS, and no framework.
- **Python engine:** [Skulpt 1.2.0](https://github.com/skulpt/skulpt), loaded from jsDelivr.
- **Accounts:** Firebase Authentication (email/password, Google, Facebook) and Cloud Firestore, loaded from jsDelivr on the web and bundled in the app.
- **Fonts:** Bungee, Nunito and JetBrains Mono. The website gets them from Google Fonts, and the app bundles them from Fontsource.
- **Android:** [Capacitor 8](https://capacitorjs.com) wraps the game in a native app. GitHub Actions builds and signs the APK.
