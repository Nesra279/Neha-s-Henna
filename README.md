# Neha's Mendhi Party on GitHub Pages

This is the approved invitation, with all the website files at the repository root. No server, Netlify, build process, package manager, or GitHub secret is needed.

## 1. Set up RSVP

Use the separate mendhi-google-apps-script.txt file provided with this download. Do not upload that file to GitHub.

1. Go to https://script.google.com/ and create a new project titled Neha Mendhi RSVP. Do not overwrite the Nikkah Apps Script project.
2. Paste the contents of mendhi-google-apps-script.txt into Code.gs, then save.
3. Select the setupMendhiTab function, click Run, and authorize access. The script uses the existing Nikkah spreadsheet and creates a separate Mendhi RSVPs tab. It never overwrites the Nikkah tab.
4. Select Deploy > New deployment > Web app. Set Execute as Me and Who has access to Anyone (including visitors without Google accounts, if available). Deploy and copy the URL ending in /exec. Do not use the /dev URL. This permits submissions without Google login; the spreadsheet itself stays private.
5. Your provided deployment URL has already been added to rsvp-config.js. No edit is needed unless the deployment URL changes.

## 2. Host with GitHub Pages

1. Extract the ZIP. Create a new GitHub repository, such as nehas-mendhi.
2. Upload the extracted files and assets folder at the repository root, not the ZIP itself or an enclosing folder. Keep index.html, style.css, app.js, rsvp-config.js and assets/ together.
3. Go to repository Settings > Pages. Under Build and deployment, choose Deploy from a branch, select main and / (root), and click Save.
4. Wait for Pages to finish deploying. The URL will be https://YOUR-GITHUB-USERNAME.github.io/nehas-mendhi/ (using your actual username and repo name).
5. If you change the Apps Script code later, edit the deployment to use a new version. If you change rsvp-config.js or invitation content, commit those changes to main for GitHub Pages to rebuild.

GitHub Pages is public web hosting. Anyone who has the site URL can view the invitation. Keep your spreadsheet private and don't publish any passwords or Google credentials.

## 3. Test before sending to guests

Tap the henna cone, scroll to RSVP, select Yes and enter a test name with two additional family names. Submit and check the sheet: three separate Yes rows should appear, sharing one RSVP ID. Try No: only the main name should appear. Delete the test rows in the Mendhi RSVPs tab.

The invitation only displays a success message after checking a random receipt ID in your Google Sheet. If a connection fails, it retains the input and permits a retry without duplicate rows. The endpoint only accepts names and attendance, and the read-only receipt check does not expose guest details. The public submission endpoint can receive unsolicited entries; review submissions before relying on the list.

The time and location still read "To be announced". When ready, update the text directly in index.html.

Official instructions:
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://developers.google.com/apps-script/guides/web
