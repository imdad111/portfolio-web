# Portfolio: project guide

Open `index.html` in a browser. No build step, no server needed.

## Structure
```
index.html          page skeleton (sections + mount points)
css/
  tokens.css        colours, fonts, spacing: change the look here
  base.css          reset, typography, reveal animation
  components.css    buttons, tape, burst, ticker, form fields, pop-up
  sections.css      header, hero, about, work, skills, contact, footer
  responsive.css    tablet + desktop overrides (base styles are mobile first)
js/
  config.js         email, form endpoint, behaviour settings
  data.js           ALL content: projects, skills, stats, chips, links
  core.js           helpers + module registry (App.register)
  render.js         turns data.js into HTML
  ui.js             header, mobile menu, scroll-spy, reveal, tilt, pop-ups
  forms.js          reusable validation + AJAX sending
  main.js           starts everything
assets/art/         project images (SVG, PNG or JPG, ratio 5:3)
```

## Everyday changes
- **Add a project:** copy an object in `projects` (js/data.js), drop its image in `assets/art/`.
- **Add a skill / chip / stat / link:** edit the matching list in `js/data.js`.
- **Change colours or fonts:** edit `css/tokens.css`.
- **Contact form:** set `form.email` in `js/config.js`. Messages are sent with fetch (no page refresh).
  First message triggers a one-time FormSubmit activation email: click the link once.
  To use Formspree or Web3Forms instead, paste their URL into `form.endpoint`.
- **Another form:** add `data-ajax-form novalidate` to any `<form>`, give each field `data-rule="required|min:2|email|max:80"`
  and an error element referenced by `aria-describedby`. Validation and sending work automatically.

## Adding new features safely
- **New content block:** add a template in `render.js`, a list in `data.js`, and `<div data-mount="name">` in `index.html`.
- **New behaviour:** create a file in `js/`, wrap it in `App.register('name', function (App) { ... })`, add one `<script defer>` line
  before `main.js`. Modules are isolated: if one throws, the others keep running.
- **New section styling:** add rules to `sections.css`; put anything used in more than one place in `components.css`.
- Use the design tokens (`var(--red)` etc.) instead of hard-coded colours so a theme change stays one-file.
- Keep classic `<script>` tags (not ES modules) so the site also works when opened from a folder (file://).
