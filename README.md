# NovaBio Lab Website — Setup Guide

A free, professional, mobile-friendly website for a biology research lab.
Hosted on GitHub Pages (100% free, HTTPS included).

---

## 📁 File Structure

```
biolab-website/
├── index.html          ← Homepage
├── team.html           ← Team / Members page
├── publications.html   ← Publications page
├── style.css           ← All styles
├── main.js             ← JavaScript (nav, filters, animations)
├── images/             ← Put your photos here
│   └── placeholder.png ← Optional placeholder image
└── README.md           ← This file
```

---

## 🚀 STEP-BY-STEP: Deploy to GitHub Pages (Free)

### Step 1 — Create a GitHub account
Go to https://github.com and sign up for a free account.

### Step 2 — Create a new repository
1. Click the **+** icon → **New repository**
2. Name it: `novabiolab` (or any name you like)
3. Set it to **Public**
4. Click **Create repository**

### Step 3 — Upload your website files
1. On your repository page, click **Add file** → **Upload files**
2. Drag and drop ALL these files:
   - `index.html`
   - `team.html`
   - `publications.html`
   - `style.css`
   - `main.js`
3. Create an `images/` folder by uploading a photo with the path `images/yourphoto.jpg`
4. Click **Commit changes**

### Step 4 — Enable GitHub Pages
1. Go to your repository → **Settings** tab
2. Scroll to **Pages** in the left sidebar
3. Under **Source**, select **Deploy from a branch**
4. Choose branch: **main**, folder: **/ (root)**
5. Click **Save**

### Step 5 — Your site is live! 🎉
After ~2 minutes, your site will be at:
```
https://YOUR-GITHUB-USERNAME.github.io/novabiolab/
```
(Replace `YOUR-GITHUB-USERNAME` with your actual GitHub username)

---

## 🎨 Customizing Your Lab

### Change the lab name
Open `index.html`, `team.html`, and `publications.html` in any text editor.
Search for `NovaBio Lab` and replace with your actual lab name.
Also update the `NB` logo initials accordingly.

### Add your logo
Replace the SVG placeholder in `index.html` with:
```html
<img src="images/logo.png" alt="Lab Logo" style="height:64px;" />
```
Upload your `logo.png` to the `images/` folder on GitHub.

### Add a team member
In `team.html`, find the section you want (Postdocs / PhD Students) and copy
one `<div class="member-card">` block. Update the name, role, bio, email,
and photo path.

To add a photo:
1. Upload the photo to `images/` (e.g. `images/john.jpg`)
2. Change `src="images/placeholder.png"` to `src="images/john.jpg"`

### Add a publication
In `publications.html`, find the correct year group and copy one
`<article class="pub-entry">` block. Update:
- `data-year="2025"` → the actual year
- The journal name in `.pub-journal`
- The paper title in `.pub-title`
- Authors in `.pub-authors` (bold your lab members with `<strong>Name</strong>`)
- Journal, volume, pages, year in `.pub-journal-full`
- The DOI link in `.pub-doi`

### Update the stats on the homepage
In `index.html`, find the `.stats-bar` section and update the numbers.

### Update lab address / contact
Search for `University Name, City 110001` and replace with your actual address.
Replace `contact@novabiolab.org` with your real email.

---

## 📱 QR Code for Your Website (Free)

Once your site is live, generate a QR code:

**Option 1 — QR Code Generator (no signup)**
1. Go to https://www.qr-code-generator.com
2. Paste your URL: `https://yourusername.github.io/novabiolab/`
3. Click **Generate** → Download as PNG or SVG

**Option 2 — GoQR.me**
1. Go to https://goqr.me
2. Enter your URL → Download high-res PNG

**Option 3 — Google Chrome**
1. Open your site in Chrome
2. Click the **Share** icon in the address bar
3. Click **Create QR code** → Download

Print this QR code on posters, business cards, or lab flyers.

---

## 🔄 Updating the Site Later (No Coding Needed)

### Method 1: Edit directly on GitHub (easiest)
1. Go to your repository on github.com
2. Click the file you want to edit (e.g. `publications.html`)
3. Click the **pencil icon** (Edit this file) in the top right
4. Make your changes in the text editor
5. Scroll down → Click **Commit changes**
6. Your site updates in ~1 minute!

### Method 2: GitHub Desktop app (more comfortable)
1. Download GitHub Desktop: https://desktop.github.com
2. Clone your repository to your computer
3. Edit files in Notepad / TextEdit / VS Code
4. In GitHub Desktop: click **Commit to main** → **Push origin**

---

## 🔒 Security & HTTPS

GitHub Pages provides **HTTPS automatically** — no configuration needed.
Your site will always be reachable at `https://...` (not `http://...`).

---

## 🆓 Why This Stack?

| Feature          | Tool Used      | Cost  |
|------------------|----------------|-------|
| Hosting          | GitHub Pages   | Free  |
| Domain           | `.github.io`   | Free  |
| HTTPS/SSL        | Included       | Free  |
| Updates          | GitHub editor  | Free  |
| QR Code          | qr-code-generator.com | Free |

Total cost: **$0**

---

## 💡 Optional Upgrades (Still Free)

- **Custom domain**: Register a `.in` domain (~₹800/yr) and point it to GitHub Pages
- **Contact form**: Use https://formspree.io (free tier: 50 submissions/month)
- **Analytics**: Add Google Analytics (free) to track visitors
- **Google Scholar embed**: Link directly from each author's name to their profile

---

*Built with plain HTML, CSS, and JavaScript — no frameworks, no build tools, no dependencies.*
*Edit any `.html` file to update content. The structure is designed to be readable by non-developers.*
