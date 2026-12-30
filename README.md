# Abhishek Gupta - Android Developer Portfolio 🚀

A high-performance, modern web portfolio tailored specifically for **Abhishek Gupta** (Android Developer | Kotlin & Jetpack Compose Specialist). Designed with Google's **Material Design 3** Dark aesthetic, vibrant Kotlin Purple and Android Green accents, and an **interactive Android Phone Simulator** highlighting your top apps.

---

## 🌟 Key Features

1. **📱 Interactive Android Phone Simulator (Hero Section)**:
   - Pixel-styled smartphone mockup with a working punch-hole camera and live digital clock.
   - Interactive switcher tabs allowing recruiters to test-drive simulated Android screens for:
     - **🎪 Fete Finder (Carnival & Festival Hub)**: Live carnival feeds, VIP ticket checkout, party lineup.
     - **So-fetch Delivery**: Live order tracking, Alipay via Stripe.
     - **Handy Golf**: Swing speed, angle, 60fps analysis.
     - **Device-to-Device Camera Stream**: Sub-50ms socket video feed.

2. **⚡ Complete Showcase of 12+ Production & Client Apps**:
   - Filterable categories: **All**, **Play Store**, **FinTech & Payments**, **Realtime & Sockets**, **Social & Utilities**.
   - Interactive **Project Architecture Modal** displaying key technical highlights, architectural patterns (MVVM / Clean Architecture), libraries used, and direct Play Store & Medium links.

3. **💻 Reactive Kotlin & Compose Code Showcase**:
   - Tabbed snippet viewer demonstrating clean architectural patterns:
     - `ViewModel + StateFlow`
     - `Material 3 Jetpack Compose UI`
     - `Raw Wi-Fi Socket Broadcast Pipeline`

4. **📚 Published Medium Guides Section**:
   - Direct cards for your 4 technical articles:
     - *Alipay Integration Using Stripe in Android*
     - *Transitioning from Firebase Dynamic Links to AppsFlyer*
     - *Android Device-to-Device Camera Streaming Through Wi-Fi Network*
     - *Paypal Integration in Android Using Web Payments*

5. **💼 Comprehensive Experience Timeline**:
   - **Technozer Solutions** (Android Developer • Product-Based Company | 16 Sep 2026 – Present)
   - **iRoid Software Solution** (Android Developer | Jul 2023 – Sep 2026)
   - **Pistalix Software Solutions** (Android Developer Intern | Dec 2022 – Jun 2023)
   - **Smarty Pants Technologies** (Android Developer Intern | May 2022 – Aug 2022)
   - **CSUCCESS Technologies** (Android Developer Intern | May 2019 – Jun 2019)

6. **📄 Instant Resume Download**:
   - Integrated with your latest resume located at `assets/Abhishek_Gupta_Resume.pdf`.

7. **📬 One-Click Copy & Interactive Contact Section**:
   - Copy email (`abhishekgupta8432@gmail.com`) and phone (`+91 8469255682`) to clipboard with animated toasts.
   - Direct message form pre-wired to open your email client with prepopulated subject and message.

---

## 📂 Project Directory Structure

```text
Portfolio/
├── index.html                   # Main semantic HTML5 webpage
├── css/
│   └── style.css                # Material 3 dark styles, glows, animations, phone frame
├── js/
│   └── main.js                  # Project data store, phone simulator, modal, filters
├── assets/
│   ├── Abhishek_Gupta_Resume.pdf # Your downloaded resume PDF
│   └── images/                  # App screenshots and brand assets
└── README.md                    # Setup and deployment guide
```

---

## 🚀 How to View Locally

Simply double-click `index.html` in Windows File Explorer to open it in **Google Chrome**, **Microsoft Edge**, or **Brave**.

Or if you have Python or VS Code:
```powershell
# In PowerShell:
Start-Process "index.html"
```

---

## 🌐 Deploy to GitHub Pages for FREE (Recommended)

To get a public link like `https://abhishekgupta8432.github.io/portfolio` to put on your resume and LinkedIn:

1. **Initialize Git & Commit**:
   ```powershell
   git init
   git add .
   git commit -m "Initial commit of Android developer portfolio"
   ```

2. **Create a GitHub Repository**:
   - Go to [github.com/new](https://github.com/new)
   - Name it `portfolio` (or `<your-username>.github.io`)
   - Click **Create repository**

3. **Push Code to GitHub**:
   ```powershell
   git remote add origin https://github.com/<your-github-username>/portfolio.git
   git branch -M main
   git push -u origin main
   ```

4. **Enable GitHub Pages**:
   - In your GitHub repo, go to **Settings** > **Pages**
   - Under **Build and deployment** > **Branch**, select `main` and `/ (root)`
   - Click **Save**
   - Your portfolio will be live at: `https://<your-github-username>.github.io/portfolio/`!

---

## ☁️ 1-Minute Alternative: Vercel or Netlify

1. Go to [vercel.com](https://vercel.com) or [netlify.com](https://netlify.com).
2. Drag and drop the `Portfolio` folder directly into their dashboard.
3. Your portfolio goes live instantly with SSL, global CDN, and a custom shareable link.

---

## 🛠️ How to Customize

- **Add or edit projects**: Open `js/main.js` and add an entry to the `projects` array.
- **Add new articles**: Add an object to the `articles` array in `js/main.js`.
- **Update contact or social links**: Search for `abhishekgupta8432` or `linkedin.com` in `index.html` and update the URLs.
- **Update resume**: Replace `assets/Abhishek_Gupta_Resume.pdf` with any new PDF version keeping the same filename.
