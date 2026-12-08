# Bijaya Sharma - Professional Portfolio

Static portfolio website (HTML5, CSS3, vanilla JavaScript). No build step, Node.js or paid services needed. Compatible with GitHub Pages.

## Folder structure
```
bijaya-portfolio/
  index.html about.html skills.html projects.html
  experience.html education.html certificates.html contact.html
  CNAME            (bijayasharma147.com.np)
  README.md
  resume.pdf       (your resume - edit facts if needed)
  style.css
  script.js
  assets/
    profile.jpg  project-1.png  project-2.png  internship.jpg   (internship.jpg is a PLACEHOLDER)
    certificates/ google-data-analytics.jpg professional-data-analytics.jpg
                  data-science.jpg digital-marketing.jpg professional-accounting.jpg   (all PLACEHOLDERS)
```

## Replace images
Keep the same filename and format, overwrite the file in `assets/`. Square images work best for `profile.jpg` (shown as a circle).

## Add certificates
Overwrite each placeholder in `assets/` with your real certificate image (JPG, same filename). To add a new one, copy an `<article class="card">` block in `certificates.html` and change the image path, title, issuer and description.

## Update resume.pdf
Overwrite `resume.pdf` with a newer version (same filename). The Download Resume button on the homepage is already enabled.

## Edit contact information
Edit `contact.html` and the footer in each HTML page (email, LinkedIn, GitHub, portfolio URL).

## Contact form
The form is a frontend demo only. It does not send messages. To make it work, connect a service such as Formspree or Netlify Forms.

## Upload to GitHub
Repository: https://github.com/bijayasharma147/bijayasharma147.github.io
1. Unzip the package.
2. Open the repository, click Add file > Upload files.
3. Drag in the CONTENTS of `bijaya-portfolio/` (so `index.html` is at the repository root), then Commit changes.

## Publish with GitHub Pages
Repository Settings > Pages > Deploy from a branch > `main` / root. Under Custom domain, enter `bijayasharma147.com.np`. Your DNS must be set up with your domain provider; this project does not change DNS.

## Maintain
Edit files, commit, and GitHub Pages republishes automatically. Fonts load from Google Fonts; the site still works with fallback fonts offline. Not included: real certificate images and internship photo.


## Flat layout
This version keeps style.css and script.js at the top level (no css/ or js/ folders). Certificate images are in assets/ (not assets/certificates/).
