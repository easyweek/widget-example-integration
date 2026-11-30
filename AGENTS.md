# AGENTS.md: adding EasyWeek online booking to a website

Instructions for coding agents (Claude Code, Cursor, Codex, GitHub Copilot and others) that are asked to add EasyWeek booking to a website, or to work on this repository.

## What EasyWeek is

EasyWeek is online booking and business management software for service businesses (salons, barbershops, clinics, studios, schools, rentals). The booking widget shows the business's own booking form on its website. Reference of every option: https://support.easyweek.io/hc/en-us/articles/19318693889076

## Before you change anything

1. Ask the user for their booking link, for example `https://booking.easyweek.io/their-company`. It is in their EasyWeek account under Integrations and Apps › Booking Widget (https://my.easyweek.io/apps/widget). Never invent a company name.
2. Ask which way they want booking to show, if they did not say:
   - a floating "Book now" button on every page (most common),
   - their own button or menu link that opens the form,
   - the form inside one page (embed block),
   - a separate full booking page.
3. Find where the site keeps code shared by all pages: the root layout, a footer partial, a theme template, or the site builder's custom code setting.

## Floating button on every page

Insert once, right before `</body>`, in the shared layout:

```html
<script src="https://booking.easyweek.io/widget.js"></script>
<script>
  var ewWidget = new EasyWeekWidget({
    url: 'https://booking.easyweek.io/their-company',
    button: { text: 'Book now', showText: true }
  })
</script>
```

Use the host from the user's own code. For most companies it is `booking.easyweek.io`.

## Own button or link

Keep the loader, leave out `button` and point `trigger` at the user's elements:

```html
<a href="#" class="book-now">Book now</a>

<script src="https://booking.easyweek.io/widget.js"></script>
<script>
  var ewWidget = new EasyWeekWidget({
    url: 'https://booking.easyweek.io/their-company',
    trigger: '.book-now'
  })
</script>
```

Always use `trigger` with a class of your own. Never give the user's elements the class `EWBookingWidgetTrigger`: it is the class of the floating button itself, and an element with it is pinned to the corner of the screen.

## Embed block or full page

```html
<script src="https://booking.easyweek.io/widget.js"></script>
<iframe src="https://booking.easyweek.io/their-company" style="border: 0; max-width: 100%;" frameborder="0" referrerpolicy="origin" width="550" height="600"></iframe>
```

For a full page use `style="border: 0; display: block; width: 100%; height: 100vh; height: -webkit-fill-available; height: 100dvh;"` and no width or height attributes.

## Rules

- Load `widget.js` once per page. Never paste the floating button code into several templates of the same page.
- Keep the loader script next to an iframe: it handles the move to the payment page and to the thank-you page.
- Keep `referrerpolicy="origin"` on the iframe.
- Do not copy the widget's files into the project and do not proxy them: always load `https://booking.easyweek.io/widget.js`.
- In React, Vue, Next.js, Nuxt, Svelte and other single-page apps: load the script once, create `new window.EasyWeekWidget({...})` when the layout mounts and call `widget.destroy(true)` when it unmounts. Ready React components: https://github.com/easyweek/booking-widget-react
- WordPress: either the theme's footer, a code snippets plugin, or the plugin https://github.com/easyweek/wordpress-booking-plugin
- Site builders without file access (Wix, Squarespace, Webflow, Shopify, Framer, Hostinger, IONOS, STRATO, Webnode, one.com, GoDaddy, Square Online, SITE123, Carrd, Google Sites, Jimdo): use the builder's custom code or embed setting, see the table "Website builders" in the README of this repository. Where a builder runs embed blocks in a frame of their own (Wix Embed HTML, GoDaddy HTML section, SITE123 Custom Code page), use that block only for the booking form frame and the every-page setting for the button.
- To open one service, location, specialist, gift card or membership, use the deeper link formats or the methods `setProduct`, `setBranch`, `setUser`, `setGiftCard`, `setMembership` from the reference.
- Brand colours: `button` options for the floating button, `colors` (five `#rrggbb` values: `primary`, `onPrimary`, `surface`, `onSurface`, `background`) for the booking form.

## Check before you finish

- The button shows on a phone and on a desktop, and a click opens the booking form.
- The browser console shows no errors from `widget.js`.
- Nothing else on the page moved, and there is only one floating button.

## Working on this repository

Nuxt 2 static site, one page per example in `pages/`, the host and the demo company in `assets/js/constants.js`.

```bash
yarn install
NODE_OPTIONS=--openssl-legacy-provider yarn generate
```

Keep page addresses and H1 headings as they are: the demo pages are linked from outside.
