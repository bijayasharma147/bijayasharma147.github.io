# Bijaya Sharma: Professional Portfolio

Static HTML/CSS/JS website for GitHub Pages. No build step, no dependencies.

## Folder structure
```
index.html about.html skills.html projects.html
experience.html education.html certificates.html contact.html
CNAME            (bijayasharma147.com.np)
css/style.css    js/script.js
assets/          profile.jpg project-1.png project-2.png internship.jpg
assets/certificates/  google-data-analytics.jpg professional-data-analytics.jpg
                      data-science.jpg digital-marketing.jpg professional-accounting.jpg
```

## Replace images
Every image in `assets/` is a labelled placeholder. Replace it with your real file using the **same filename** (keep `.jpg` / `.png`). Use web-size images (about 1200px wide).

## Add certificates
Replace the five files in `assets/certificates/` with your certificate images. To add a sixth, copy one `<article class="card cert">` block in `certificates.html`.

## Add resume.pdf
Put your PDF in the main folder named exactly `resume.pdf`. The "Resume (coming soon)" button turns into "Download Resume" automatically once the file exists on the live site.

## Edit contact information
Search for `bijayasharma144@gmail.com` and the LinkedIn/GitHub URLs in `contact.html` and the footer (every page). The contact form is a frontend demo: it opens the visitor's email app with the message prefilled and sends nothing by itself.

## Upload to GitHub
1. Open https://github.com/bijayasharma147/bijayasharma147.github.io
2. Unzip the package on your computer. Upload the **contents** of `bijaya-portfolio` (not the folder itself) with **Add file → Upload files**. Drag the `css`, `js` and `assets` folders so the structure is kept.
3. Commit changes.

## Publish with GitHub Pages
Settings → Pages → Deploy from a branch → `main` / root. Keep the `CNAME` file. DNS is not changed by this project.

## Maintain
Edit files on GitHub (pencil icon) or locally, commit, and wait 1-2 minutes. Hard refresh if you see old content. Page titles and descriptions are in each file's `<head>`.
