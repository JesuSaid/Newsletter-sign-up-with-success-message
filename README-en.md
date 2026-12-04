# Newsletter sign-up with success message

[Versión en español](./README.md)

A solution to the [Newsletter sign-up form with success message challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv), built with HTML, CSS, and JavaScript.

The form validates an email address, displays a thank-you view with that address, and lets the user start again. **This is a UI simulation: it does not create subscriptions or send emails**, even though the reference copy mentions a confirmation email.

## Links

- [Live site](https://jesusaid.github.io/Newsletter-sign-up-with-success-message/)
- [Repository](https://github.com/JesuSaid/Newsletter-sign-up-with-success-message)
- [Challenge style guide](./style-guide.md)
- [Penpot · References](https://design.penpot.app/?screen=workspace&team-id=2f1be954-9d1b-812a-8008-e7176a4d30b3&file-id=e7ca6b81-c0d3-8029-8009-05ea125f0959&page-id=e7ca6b81-c0d3-8029-8009-05ea125f095a)
- [Penpot · Style guide](https://design.penpot.app/?screen=workspace&team-id=2f1be954-9d1b-812a-8008-e7176a4d30b3&file-id=e7ca6b81-c0d3-8029-8009-05ea125f0959&page-id=aa5d57a0-c754-804d-8009-05ee9b528fbc)

## Built with

- Semantic HTML and native form controls.
- CSS custom properties, BEM, Flexbox, and logical properties.
- Mobile-first responsive design with media queries and `rem` dimensions.
- Responsive images through `picture` and SVG assets.
- Local Roboto 400/700 fonts loaded with `@font-face`.
- Vanilla JavaScript: DOM APIs, events, and `ValidityState` validation.
- ARIA attributes and focus management for states and view changes.

## Features

- Submission through the button or Enter without reloading the page.
- Different messages for an empty field and an invalid email format.
- Error feedback while typing, starting after the first submission attempt.
- Confirmation only after a valid submission, with the address inserted as text.
- A “Dismiss message” button that resets the form and allows another attempt.
- Responsive illustrations and layouts for mobile, tablet, and desktop.
- Hover, focus, and error states, with focus management between views.

## Screenshots

The nine screenshots show the implementation's signup, error, and thank-you states. Select an image to open it at its original size.

| Device | Signup | Error | Thank-you |
| --- | --- | --- | --- |
| Desktop | [![Desktop signup form](./assets/images/Desktop.png)](./assets/images/Desktop.png) | [![Desktop email error](./assets/images/Desktop-error.png)](./assets/images/Desktop-error.png) | [![Desktop thank-you view](./assets/images/Desktop-gratitude.png)](./assets/images/Desktop-gratitude.png) |
| Tablet | [![Tablet signup form](./assets/images/Tablet.png)](./assets/images/Tablet.png) | [![Tablet email error](./assets/images/Tablet-error.png)](./assets/images/Tablet-error.png) | [![Tablet thank-you view](./assets/images/Tablet-gratitude.png)](./assets/images/Tablet-gratitude.png) |
| Mobile | [![Mobile signup form](./assets/images/Mobile.png)](./assets/images/Mobile.png) | [![Mobile email error](./assets/images/Mobile-error.png)](./assets/images/Mobile-error.png) | [![Mobile thank-you view](./assets/images/Mobile-gratitude.png)](./assets/images/Mobile-gratitude.png) |

## Run locally

Clone the repository and open `index.html` in a modern browser. A local static server also works. No package installation or build step is required. JavaScript must be enabled for validation and view changes.

| File | Responsibility |
| --- | --- |
| `index.html` | Structure, form, responsive images, and confirmation |
| `fonts.css` | Local Roboto 400 and 700 font loading |
| `styles.css` | Tokens, components, states, and media queries |
| `script.js` | Validation, view changes, reset, and focus |
| `assets/fonts/` | Fonts and license |
| `assets/images/` | SVG illustrations, icons, favicon, and screenshots |

## Process and implementation

Development followed milestones and English commits: semantic markup and BEM, fonts and base styles, mobile signup, error styling, mobile confirmation, tablet, desktop, consistent units, validation, feedback while correcting, and the confirmation and return flow.

### HTML and accessibility

A native form sits inside `main`, benefits use a list, and a visible label is associated with the field through `for` and `id`. The input includes `type="email"`, `required`, `name`, and `autocomplete="email"`.

The error message has a unique ID referenced by the field's `aria-describedby`. `aria-invalid` changes with the visual state. The inactive view uses `hidden`; `:not([hidden])` selectors prevent `display: flex` from revealing hidden content. Decorative images use `alt=""`, and buttons retain their native behavior.

The thank-you heading receives focus through `focus()` and `tabindex="-1"`. Dismissing the message returns focus to the input. The native outline is preserved, and styles include `:focus-visible`.

### CSS and responsive design

The implementation uses BEM, `box-sizing: border-box`, Flexbox, and logical margin and padding properties. Colors are centralized by role in `:root`. Roboto is loaded locally at weights 400/700 with `font-display: swap`; fields and buttons inherit the typography.

| View | Layout |
| --- | --- |
| Mobile base | Full-width illustration above content with `1.5rem` side padding |
| From `40rem` | Centered vertical card up to `38rem` wide with the tablet illustration |
| From `64rem` | Two-column signup using `row-reverse`, content on the left and illustration on the right; card up to `58rem` wide |
| Thank-you from `40rem` | Card up to `31.5rem` wide, with `4rem` side padding, `3rem` top padding, and `4rem` bottom padding |

`picture` offers the desktop source first, then tablet, with the mobile illustration on the fallback `img`. Its conditions match the CSS media queries. CSS controls the displayed size while preserving the image's proportions.

Dimensions and breakpoints use `rem`; percentages and viewport units remain for proportions and minimum height, with unitless line heights where proportional. `main:has(.gratitude:not([hidden]))` adjusts the outer card for the active view without changing the signup dimensions.

The base palette comes from `style-guide.md`. Hover uses a horizontal `#FF527B` → `#FF6A3A` gradient adopted as a visual approximation; these tones were not part of the basic palette. The invalid field's background uses the HSL accent at 15% opacity without making the text or border transparent.

### JavaScript and validation

The script loads with `defer`. The `submit` listener cancels navigation with `preventDefault()`. `novalidate` allows custom feedback while `input.validity.valueMissing` and `input.validity.typeMismatch` check the field's constraints.

`validateEmail()` shares the decision between submission and editing, delegates presentation to small functions, and returns `true` or `false`. The `sendEmail` variable records whether submission has been attempted; it does not indicate that a real email was sent.

| Moment | Result |
| --- | --- |
| Typing before the first attempt | No early error feedback |
| Empty submission | “Email address is required” and invalid state |
| Incorrect format | “Valid email required” and invalid state |
| Editing after a submission attempt | Error feedback updates or clears while typing |
| Valid submission | `textContent` inserts the address, views switch, and the heading receives focus |
| Dismissing confirmation | `form.reset()`, error cleanup, state reset, and input focus |

Validation checks the format accepted by `type="email"`; it does not verify that an address exists or can receive messages.

## Lessons learned

- Distinguishing a collection of elements from an individual DOM reference when choosing selectors.
- Understanding `click` versus `submit` and canceling submission in the appropriate event.
- Using `getAttribute()` to read and `setAttribute()` to change attributes; setting an error explicitly instead of toggling it on each attempt.
- Choosing `let` for changing state and returning booleans to coordinate functions.
- Separating validation from navigation: correcting an address clears feedback, while submitting it opens confirmation.
- Understanding that `tabindex` permits focus and `focus()` actually moves it.
- Recognizing that `height: auto` does not cancel `min-height` and that a minimum height can override a maximum.
- Keeping card padding at a single level and scoping `:has()` to the intended container.
- Comparing proportions with the reference as well as checking for clipping; consistent units made dimension reviews easier.
- Reusing the cascade and functions without unnecessary duplicated rules or logic, and closing each milestone with a reviewable commit.

## Testing

The author completed the final manual review on **December 3, 2026**, reporting correct behavior and no anomalies across repeated cycles.

| Area | Reported checks |
| --- | --- |
| Flow | Empty and invalid input, correction, valid submission, dismissal, and a different second address |
| Keyboard | Tab, Shift+Tab, Enter, and focus on confirmation and return |
| Responsive layout | Signup, error, and thank-you at 320, 375, 768, 1024, and 1440px, plus checks around the breakpoints |
| Zoom | Content and controls checked at 200% and 400% |
| Resources and console | Fonts and images load; no console errors were reported |

Flow checks were manual; the project does not include an automated test suite. `git diff --check` was also used during reviews to detect whitespace issues.

## Continued development

Continue practicing automated DOM tests, screen reader checks, and contrast measurement across states. Explore form validation further and a future server integration as a separate project.

## Reference resources

- [MDN · picture](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/picture): selecting image variants.
- [MDN · ValidityState](https://developer.mozilla.org/en-US/docs/Web/API/ValidityState): native validity states.
- [MDN · submit event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/submit_event): handling submission.
- [MDN · :has()](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:has): selecting a container based on its descendants.

## AI collaboration and author

Built by [JesuSaid](https://github.com/JesuSaid). Frontend Mentor supplied the challenge and visual assets; the Penpot pages helped compare the layout.

ChatGPT/Codex assisted with milestone planning, progress reviews, explanations of HTML/CSS/JavaScript issues, commit suggestions, and documentation. The author developed the implementation progressively with guided reviews; Codex also performed the requested conversion to `rem` and prepared the READMEs and their final commit. The author performed the manual flow checks and supplied the screenshots.
