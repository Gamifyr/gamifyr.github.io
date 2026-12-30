🎮 Gamifyr Website

A static website for Gamifyr and a shared privacy policy for all Gamifyr games and apps that link to it. No build step is required. 🚀

👀 Preview and publish

- 🖥️ Run python3 -m http.server 8000 in this folder and open http://localhost:8000 (http://localhost:8000?utm_source=chatgpt.com).
- 📤 Upload this folder’s contents to the root of your GitHub Pages repository.
- 🔗 Keep privacy-policy.html at its existing URL so links in apps and store listings continue to work.

🕹️ Changes

- 🎮 Added releases in games.js. Only Zig Rush was listed in the supplied catalog; no unverified games or store links were added.
- 🛠️ Added the missing HTML doctype and corrected privacy-page navigation.
- 🔒 Replaced game-specific policy cards with a shared Gamifyr policy and linked contents.
- 📋 Added data-use, advertising, retention, deletion request, website, and privacy contact information.
- 🚫 Removed duplicate Google Tag Manager scripts and incomplete tracking initialization. The website now loads no advertising or analytics scripts.
- 🏠 Added a homepage footer privacy link and removed the unverified registered trademark symbol.
- 📱 Improved intermediate tablet layouts, small-screen toolbar wrapping, footer wrapping, readable policy typography, and button touch targets.
- 🧭 Made navigation visible without JavaScript; shared the menu code between pages and reset menu state when switching to desktop.
- ✨ Added brief entrance and floating animations. Reduced-motion preferences disable animations; floating animations end after one cycle.

⚠️ Before publishing the policy or applying for monetization

The supplied files contain the website, not the game source code or SDK configurations. The policy is a shared draft based on the existing policy’s reference to AdMob.

Confirm these details against every app before publishing:

1. 🔍 Identify every advertising, analytics, crash, account, payment, and cloud-save SDK. List actual providers and data practices; conditional language must not hide actual collection.
2. 📧 Verify the stated support retention/deletion process, local storage behavior, children’s practices, contact email and developer identity match your operations and store listing.
3. 🏪 Ensure each app’s Google Play Data safety answers and in-app disclosures accurately match its SDK behavior. Link this policy in each app and its Play listing.
4. ✅ Implement required consent and privacy controls in the apps. This static website does not implement an app consent system.
5. 🗑️ If an app supports account creation, implement the required in-app and external account deletion paths and disclose them here.
6. 👨‍👩‍👧 Confirm target audiences and child-directed ad configurations separately for each game. A shared policy does not configure SDKs or satisfy all Families requirements.
7. 💰 Check AdMob account requirements, app review and app-ads.txt separately. No publisher ID was provided, so no app-ads.txt was fabricated.
8. 📅 Verify the revision date when publishing. Add exact retention periods and any applicable regional rights details once confirmed.

📚 Official guidance

- Google Play – User Data policy (https://support.google.com/googleplay/android-developer/answer/10144311?utm_source=chatgpt.com)
- Google Play – Families policy (https://support.google.com/googleplay/android-developer/answer/10787469?utm_source=chatgpt.com)

🧪 Validation

Passed JavaScript syntax checks and functional checks of catalog rendering, search, empty results, mobile menu state, and use of the shared script on the privacy page.

HTML structure, duplicate IDs, local assets and anchor targets were checked.

📱 Manual testing still required

A local headless Chrome launch failed in this environment.

Check both pages at:

- 📏 320, 375, 768, 1024 and 1440 pixels.
- ⌨️ Keyboard navigation.
- 🧭 Menu dismissal.
- 🖼️ Image loading.
- ♿ Reduced-motion settings.

Note: External Play links and the remote screenshot were preserved from the source and were not independently verified.
