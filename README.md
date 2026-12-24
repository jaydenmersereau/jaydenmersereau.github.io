# How to update this website

Your information is in **content.js**. Your pictures are in **images**. You don't need to touch the other files.

## Change words (jobs, classes, projects, story)
1. Click **content.js**, then the pencil icon (Edit).
2. Change the words between the "double quotes". Keep the comma at the end of each line.
3. Click **Commit changes**. The site updates within about 10 minutes.

## Add a job or project
Copy one whole block, from `{` to `},`. Paste it above the first one and change the words.

## Change a rendering or photo
1. Open the **images** folder. Click **Add file**, then **Upload files**.
2. Upload a JPG or PNG. iPhone HEIC photos won't show in most browsers, so convert them first.
3. In **content.js**, change the image name to match. Capital letters matter.

If you upload a picture with the same name as an old one, it replaces it and you can skip step 3.

## Add your headshot or resume
- Headshot: upload it to **images**, then set `photo: "images/headshot.jpg"`.
- Resume: upload the PDF beside content.js, then set `resume: "resume.pdf"`. Use a copy without your phone number and home city, because anyone can see it.

## If the page says "This page is being updated"
There is a typo in content.js, usually a missing quote or comma. Open content.js, click **History**, and compare your last change with the version before it.
