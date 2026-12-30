# Saqib Saud's portfolio

![Screenshot of the portfolio](resume-screenshot.png)

Live site: https://saqib-saud.netlify.app/

Built with React and Vite.

## Run it locally

You need [Node.js](https://nodejs.org/) 22.12 or newer.

```bash
npm install
npm start
```

`npm test` runs the tests, and `npm run build` creates the production site in `build/`.

## Make it your own

- Edit `src/data/resumeData.json` with your details, work, skills and projects.
- Put project screenshots in `public/images/portfolio/`. Each project's `tech` and `url` are optional.
- Replace your photo in `public/images/` and your resume PDF in `public/`.
- Update the title, description and links in `index.html`.

## Deploy to Netlify

`netlify.toml` holds the build settings. The contact form uses [Netlify Forms](https://docs.netlify.com/manage/forms/setup/):

1. In your Netlify project, open **Forms** and enable form detection.
2. Deploy the site again.
3. Add an email notification for form submissions, so that you hear about new messages.

If a message can't be sent, the form offers the visitor an email link instead.

## Credits

- Based on [react-resume-template](https://github.com/tbakerx/react-resume-template) by Tim Baker
- [Ceevee design](https://www.styleshout.com/free-templates/ceevee/) by Styleshout
- Header photo by [Casey Horner](https://unsplash.com/@mischievous_penguins)
- Icons from [Font Awesome Free](https://fontawesome.com/license/free)
