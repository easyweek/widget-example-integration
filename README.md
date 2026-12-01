# EasyWeek booking widget: integration examples

Add online appointment booking to any website: a floating "Book now" button, your own button or link, a booking form inside a page, or a full booking page. This repository holds a working example of every way to install the [EasyWeek](https://easyweek.io/business) booking widget, each with the code to copy.

- **Live demo:** <https://easyweek-widget-examples.netlify.app>
- **Reference, every option, method and link format:** [Booking widget for developers](https://support.easyweek.io/hc/en-us/articles/19318693889076)
- **Guides:** [any website](https://support.easyweek.io/hc/en-us/articles/4420633577745), [WordPress](https://support.easyweek.io/hc/en-us/articles/4420615068945), [Wix](https://support.easyweek.io/hc/en-us/articles/4420615200017)
- **Your own code:** in your EasyWeek account under [Integrations and Apps › Booking Widget](https://my.easyweek.io/apps/widget)
- **React and Next.js:** [easyweek/booking-widget-react](https://github.com/easyweek/booking-widget-react)
- **Plugins:** [WordPress](https://github.com/easyweek/wordpress-booking-plugin), [Joomla](https://github.com/easyweek/joomla-booking-extension), [Drupal](https://github.com/easyweek/drupal-booking-module), [TYPO3](https://github.com/easyweek/typo3-booking-extension), [PrestaShop](https://github.com/easyweek/prestashop-booking-module), [Shopware 6](https://github.com/easyweek/shopware-booking-plugin), [Magento 2](https://github.com/easyweek/magento-booking-module), [Craft CMS](https://github.com/easyweek/craft-booking-plugin), [OpenCart](https://github.com/easyweek/opencart-booking-extension)
- **In the platform catalogs:** [TYPO3 Extension Repository](https://extensions.typo3.org/extension/easyweek_booking), [drupal.org](https://www.drupal.org/project/easyweek_booking), [OpenCart Marketplace](https://www.opencart.com/index.php?route=marketplace/extension/info&extension_id=50988), Packagist: [TYPO3](https://packagist.org/packages/easyweek/easyweek-booking), [Shopware 6](https://packagist.org/packages/easyweek/shopware-booking-plugin), [Magento 2](https://packagist.org/packages/easyweek/module-booking), [Craft CMS](https://packagist.org/packages/easyweek/craft-booking)
- **For coding agents (Claude Code, Cursor, Codex):** [AGENTS.md](AGENTS.md) and [easyweek/agent-skills](https://github.com/easyweek/agent-skills)

EasyWeek is online booking and business management software for service businesses: beauty salons, barbershops, nail and lash studios, massage and spa, clinics, fitness and yoga studios, schools and tutors, car services and rentals. Online booking is part of every plan, the [free one](https://easyweek.io/business/free) included.

## Quick start

```html
<script src="https://booking.easyweek.io/widget.js"></script>
<script>
  var ewWidget = new EasyWeekWidget({
    url: 'https://booking.easyweek.io/your-company',
    button: { text: 'Book now', showText: true }
  })
</script>
```

Paste it once, right before the closing `</body>` tag, in the layout or footer that all pages share. A round button appears in the corner of every page. A click opens the booking form on top of the page, and the client books without leaving your site.

Replace `your-company` with the name from your own booking link. Use the host that stands in the code from your account: for most companies it is `booking.easyweek.io`.

## Examples

| Example | What it shows | Demo | Source |
| --- | --- | --- | --- |
| Default button | Floating button with a label | [/base](https://easyweek-widget-examples.netlify.app/base/) | [pages/base.vue](pages/base.vue) |
| Icon without text | Floating button, label hidden | [/no-text](https://easyweek-widget-examples.netlify.app/no-text/) | [pages/no-text.vue](pages/no-text.vue) |
| Custom colours | Your colours for the button and for the booking form | [/custom-icon](https://easyweek-widget-examples.netlify.app/custom-icon/) | [pages/custom-icon.vue](pages/custom-icon.vue) |
| Button on the left | Floating button in the left corner | [/left](https://easyweek-widget-examples.netlify.app/left/) | [pages/left.vue](pages/left.vue) |
| Own button and the floating one | A link and a button of the page open the form too | [/trigger](https://easyweek-widget-examples.netlify.app/trigger/) | [pages/trigger.vue](pages/trigger.vue) |
| Own button only | No floating button, the form opens from your button | [/no-button](https://easyweek-widget-examples.netlify.app/no-button/) | [pages/no-button.vue](pages/no-button.vue) |
| A button for every service | Each button opens its own service | [/multi-buttons](https://easyweek-widget-examples.netlify.app/multi-buttons/) | [pages/multi-buttons.vue](pages/multi-buttons.vue) |
| Embed block | The booking form inside a page | [/built-in](https://easyweek-widget-examples.netlify.app/built-in/) | [components/EmbedBlockExample.vue](components/EmbedBlockExample.vue) |
| Full page | A page filled by the booking form | [/fullpage](https://easyweek-widget-examples.netlify.app/fullpage/) | [components/FullPageExample.vue](components/FullPageExample.vue) |

## Three ways to show booking

| Way | What the client sees | Code |
| --- | --- | --- |
| Button | A floating button, or your own button or link. The form opens on top of the page. | The loader script and `new EasyWeekWidget({...})` |
| Embed block | The form stands inside a page, between your other content. | The loader script and an `<iframe>` |
| Full page | A separate page of your site filled by the form. | The loader script and an `<iframe>` of full height |

Embed block:

```html
<script src="https://booking.easyweek.io/widget.js"></script>
<iframe src="https://booking.easyweek.io/your-company" style="border: 0; max-width: 100%;" frameborder="0" referrerpolicy="origin" width="550" height="600"></iframe>
```

Full page:

```html
<script src="https://booking.easyweek.io/widget.js"></script>
<iframe src="https://booking.easyweek.io/your-company" style="border: 0; display: block; width: 100%; height: 100vh; height: -webkit-fill-available; height: 100dvh;" frameborder="0" referrerpolicy="origin"></iframe>
```

Keep the loader script next to the frame: it moves the client to the payment page or to your thank-you page when the form asks for it, and passes analytics events to your page. Keep `referrerpolicy="origin"` too: the form uses it to know which site it stands on.

## Options

Everything you can pass to `new EasyWeekWidget({ ... })`.

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `url` | string, required | | The address the form opens: your company page or a deeper page (see link formats). |
| `button` | object or `false` | no button | The floating button. Pass an object to show it, `false` or nothing to hide it. |
| `button.text` | string | `'Book Now'` | The label. When hidden, screen readers still read it. |
| `button.showText` | boolean | `false` | `true` shows the label next to the round icon. |
| `button.position` | `'left'` or `'right'` | `'right'`, on right-to-left pages `'left'` | The bottom corner the button stands in. |
| `button.background` | CSS colour | `'#58B44B'` | The colour of the round button. |
| `button.color` | CSS colour | `'#fff'` | The colour of the calendar icon. |
| `button.textColor` | CSS colour | `'#000'` | The colour of the label text. |
| `button.textBackground` | CSS colour | `'#fff'` | The background of the label. |
| `colors` | object | your company style | Your palette for the booking form itself, see below. |
| `trigger` | string, a CSS selector | none | Your own elements that open the form on click, for example `'.book-now'`. Use a class of your own: `EWBookingWidgetTrigger` is the class of the floating button itself, and an element with it is pinned to the corner of the screen. |
| `logo` | boolean or string | `true` | The loading screen: `true` shows a spinner, an image address shows your logo, `false` shows nothing. |
| `logoBackground` | CSS colour | the button background | The background behind your logo on the loading screen. |

### Your colours in the booking form

`colors` hands the palette of your site to the booking form, so the form looks like a part of your page:

```js
var ewWidget = new EasyWeekWidget({
  url: 'https://booking.easyweek.io/your-company',
  button: { text: 'Book now', showText: true },
  colors: {
    primary: '#168aad',    // buttons and selected items
    onPrimary: '#ffffff',  // text on those buttons
    surface: '#ffffff',    // cards and panels
    onSurface: '#222222',  // text
    background: '#f1f8dc'  // the page behind the cards
  }
})
```

All five colours are needed, each as `#rrggbb`. When one is missing or written another way, the form keeps your company style and the browser console shows a warning. A `theme` parameter in the link (`light` or `dark`) wins over `colors`. Live example: [/custom-icon](https://easyweek-widget-examples.netlify.app/custom-icon/).

## Methods

Keep the object (`var ewWidget = new EasyWeekWidget({...})`) and call its methods from your own scripts. Every `set...` method opens the form on the page you name.

| Method | What it does |
| --- | --- |
| `show()` | Opens the booking form. |
| `hide()` | Closes it. |
| `setMain()` | Opens the start page of your company. |
| `setBranch(locationId)` | Opens one location. |
| `setProduct(serviceId, locationId, staffId)` | Opens one service. `staffId` is optional. |
| `setUser(staffId, locationId)` | Opens the page of one specialist. |
| `setGiftCard(giftCardId, locationId)` | Opens the page of one gift card. |
| `setMembership(membershipId, locationId)` | Opens the page of one membership. |
| `destroy(removeHTML)` | Switches the widget off. With `true` it also removes the button and the form from the page. |

Every id is the one from the address of your booking page.

## Link formats

They work as the `url` option, as the `src` of the frame and as a plain link in social networks or messengers.

| Opens | Address |
| --- | --- |
| The company | `https://booking.easyweek.io/your-company` |
| A location | `https://booking.easyweek.io/your-company/{locationId}` |
| A service | `https://booking.easyweek.io/your-company/{locationId}/{serviceId}` |
| A specialist | `https://booking.easyweek.io/your-company/team/{locationId}/{staffId}` |
| A specialist with a service | `https://booking.easyweek.io/your-company/team/{locationId}/{staffId}/{serviceId}` |
| A gift card | `https://booking.easyweek.io/your-company/{locationId}/gift-card/{giftCardId}` |
| A membership | `https://booking.easyweek.io/your-company/{locationId}/membership/{membershipId}` |

Link parameters: `ref` (booking source, for example `ref=instagram`), `lang` (form language, for example `lang=de`), `show_lang=false` (hide the language switch), `theme` (`light` or `dark`), `promocode`, `voucher_code`. When the `url` option has no parameters, the widget adds `ref=embed_widget` by itself.

## React, Vue, Next.js and other single-page apps

Load `widget.js` once for the whole app. Create the widget when the page or the layout mounts and destroy it when it unmounts:

```js
useEffect(() => {
  const widget = new window.EasyWeekWidget({
    url: 'https://booking.easyweek.io/your-company',
    button: { text: 'Book now', showText: true }
  })

  return () => widget.destroy(true)
}, [])
```

Ready components for React and an example on Next.js: [easyweek/booking-widget-react](https://github.com/easyweek/booking-widget-react). The examples in this repository do the same in Vue: see [pages/base.vue](pages/base.vue).

## Website builders

On a site builder you paste the same code into its custom code setting. Use the setting for every page (footer, end of `<body>` or head) for the floating button, and an HTML or embed block for a booking form inside one page. The steps below follow each builder's own help center.

| Builder | Button on every page | Booking form inside one page | What to know |
| --- | --- | --- | --- |
| [WordPress](https://support.easyweek.io/hc/en-us/articles/4420615068945) | Your theme footer, a code snippets plugin, or the [EasyWeek plugin](https://github.com/easyweek/wordpress-booking-plugin) | A Custom HTML block, or the `[easyweek]` shortcode of the plugin | |
| [Wix](https://support.wix.com/en/article/embedding-custom-code-on-your-site) | Settings › Custom Code › **+ Add Custom Code**, Add Code to Pages: All pages, Place Code in: **Body - end** | Add Elements › Embed Code › **Embed HTML**, with the frame code | The site must be published with a connected domain. Embed HTML runs inside a frame of its own, so use it for the booking form, not for the button |
| [Squarespace](https://support.squarespace.com/hc/en-us/articles/205815908-Using-code-injection) | Pages › Custom Code › Code Injection › **Footer** (7.1); Website Tools › Code Injection (7.0) | A **Code** block with Mode set to **HTML** | Code with scripts and iframes needs the Core plan or higher |
| [Webflow](https://help.webflow.com/hc/en-us/articles/33961357265299-Custom-code-in-head-and-body-tags) | Site settings › Custom code › **Footer code**, then publish | A **Code Embed** element | Needs a paid site plan or a Core, Growth, Agency or Freelancer workspace; scripts run only on the published site |
| [Shopify](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/edit-code/edit-theme-code) | Online Store › Themes › … › Edit code › `layout/theme.liquid`, right before `</body>` | Edit theme › Add section or block › **Custom Liquid** | Duplicate the theme before you edit its code; Custom Liquid depends on the theme |
| [Framer](https://www.framer.com/help/articles/how-to-add-custom-code/) | Site Settings › Custom Code › Add Script, at the end of `<body>`, then publish | An **Embed** component, code in its HTML field | Custom code does not run in the editor canvas, check the published site |
| [Hostinger Website Builder](https://www.hostinger.com/support/6445594-website-builder-how-to-add-custom-code-to-the-head-head-part-of-a-website-s-code) | More › Integrations › **Custom code**, then update the website. Scripts go to the end of `<body>` by themselves | Add elements › **Embed code** | Custom code shows in preview and on the live site, not in the editor |
| [IONOS MyWebsite Now](https://www.ionos.com/help/websites-stores/editing-mywebsite-now-content/using-html-and-javascript/) | Settings › **Custom Head Code**, then pick the privacy consent option | Elements › **HTML Module** › Code | With "Consent required" the button appears only after the visitor gives consent. The HTML module is not in every package |
| [STRATO Homepage-Baukasten](https://www.strato.de/faq/homepage-baukasten/strato-design-service-einbinden-von-google-tracking-code-facebook-pixel/) | Einstellungen › Allgemein › **Tracking-Code**, Einfügen in: HEAD | **HTML-Modul** (SmartWebsite editor) or the **Embed** element | Code shows only in the preview and on the published site |
| [Webnode](https://www.webnode.com/support/add-html-into-header/) | Settings › Website Settings › **HTML header/footer**, then publish | A section's **+** › **HTML** element | Head code needs the Standard, Profi or Business plan; HTML in the page needs a premium plan. Visible only on the published site |
| [one.com Website Builder](https://help.one.com/hc/en-us/articles/38061913158289-How-do-I-add-the-Termly-consent-banner-to-my-Website-Builder-site) | More › **Code**, Placement of code: Before closing `</head>`, then Placement › **Apply to all pages** | The same **Code** component with Placement: Normal | The code component is in the Premium and Business + Ecommerce plans |
| [GoDaddy Websites + Marketing](https://www.godaddy.com/help/add-html-or-custom-code-to-my-site-27252?lang=en) | Not possible: GoDaddy has no code for every page | Add section › **HTML** › Custom Code | The HTML section is a frame of its own: use it for the booking form inside a page |
| [Square Online](https://squareup.com/help/us/en/article/6957-add-custom-tracking-code-to-your-website) | Settings › **Tracking Tools** › Add new code, placement: End of body, then publish | Edit site › +Add › Section › **Embed code** | The Embed code section is in the Plus and Premium plans |
| [Weebly](https://squareup.com/help/us/en/article/7338-site-settings-settings-tab) | Settings › SEO › **Footer Code** | An **Embed Code** element › Edit Custom HTML | Some code shows nothing in the editor, check the published site |
| [SITE123](https://www.site123.com/support/7168957-add-plugins-or-custom-code) | Settings › Plugins › Add New › **Add New Custom Code**, place: Before the closing body tag | A **Custom Code** page | Plugins and custom code need a premium plan. A Custom Code page runs in a frame: use it for the booking form |
| [Carrd](https://carrd.com/docs/building/embedding-custom-code) | Add Element › **Embed**, Type: Code, Style: Hidden, Location: Body End | The same **Embed** with Style: Inline | Needs Pro Standard or higher; the code runs only on the published site |
| [Google Sites](https://support.google.com/sites/answer/90569) | No field for code on every page | Insert › Embed › **Embed code**, or a new page of the type Full page embed | Use the booking form inside a page or a full page |
| [Jimdo Creator](https://support.jimdo-creator.com/hc/en-us/articles/45493786403217-How-do-I-insert-my-own-code) | Menu › Settings › **Edit Head** | Add Element › More elements and Add-ons › **Widget/HTML Element** | The Jimdo Website Builder (sites on `jimdosite.com`) does not accept custom code at all |

The button code also works from `<head>`, so a builder that only has a head field is fine. For the booking form inside a page use the frame code from [Three ways to show booking](#three-ways-to-show-booking).


## Install it with an AI assistant

Copy this request into ChatGPT, Claude, Cursor or the assistant of your site builder. Put your own booking link in it first.

```text
Add online booking to my website with the EasyWeek widget.

What I want: a "Book now" button in the corner of every page. A click opens my booking form on top of the page.

Put this code right before the closing </body> tag, once, in the layout or footer that all pages share. Use it exactly as it is:

<script src="https://booking.easyweek.io/widget.js"></script>
<script>var ewWidget = new EasyWeekWidget({url: 'https://booking.easyweek.io/your-company', button: { text: 'Book now', showText: true }})</script>

Every option, method and link format of the widget: https://support.easyweek.io/hc/en-us/articles/19318693889076
Working examples: https://github.com/easyweek/widget-example-integration

If you can edit the files of the site, make the change yourself. If you cannot, ask me which site builder I use (WordPress, Wix, Squarespace, Webflow, Shopify or another) and tell me click by click where to paste the code.

When it is done, check with me: the button shows on a phone and on a desktop, a click opens the booking form, nothing else on the page has moved.
```

Coding agents in Claude Code, Cursor, Codex and GitHub Copilot read [AGENTS.md](AGENTS.md) in this repository. For Claude Code there is also a ready skill: `/plugin marketplace add easyweek/agent-skills`, see [easyweek/agent-skills](https://github.com/easyweek/agent-skills).

## What EasyWeek does

The widget is one part of EasyWeek. More than 50,000 users run their bookings, clients and payments in it.

**Available now**

| Feature | What it gives you |
| --- | --- |
| [Online booking](https://easyweek.io/business/features/embed-widget) | Booking widget for your site, a booking page, booking links for Instagram, Facebook and Google |
| [Calendar](https://easyweek.io/business/features/calendar) | Appointments of every specialist and location in one calendar |
| [Client base (CRM)](https://easyweek.io/business/features/customer-management) | Visit history, notes and tags of every client |
| [Reminders](https://easyweek.io/business/features/notifications-and-reminders) | SMS, WhatsApp, email, Telegram and push messages to clients |
| [Online payments](https://easyweek.io/business/features/online-payments) | Prepayment and deposits when the client books |
| [No-show protection](https://easyweek.io/business/features/no-show-protection) | Deposits and cancellation rules against missed visits |
| [Point of sale](https://easyweek.io/business/features/point-of-sale) | Sales of services and products, on every plan including the free one |
| Fiscalisation | Germany (TSE, from December 2026), Czech Republic (EET), Ukraine (PRRO) |
| [Gift cards](https://easyweek.io/business/features/gift-cards) and promo codes | Sell gift cards online and in the salon |
| [Inventory](https://easyweek.io/business/features/inventory-and-consumables) | Products and consumables |
| [Staff payroll](https://easyweek.io/business/features/staff-payroll-management) | Salaries and commissions of the team |
| [Website builder](https://easyweek.io/business/features/website-builder) | A booking website for your business |
| [Mobile app](https://easyweek.io/business/features/business-mobile-app) | The business app for iOS and Android |
| [Marketplace](https://easyweek.io) | Clients find and book you on easyweek.io |
| [Webhooks](https://easyweek.io/business/features/webhooks), API, Zapier, Make, n8n | Connect EasyWeek to your own systems |
| [MCP server](https://easyweek.io/business/mcp) | Manage bookings and clients from Claude, ChatGPT and Cursor: [easyweek/easyweek-mcp](https://github.com/easyweek/easyweek-mcp) |

**Coming soon**

| Feature | What it gives you |
| --- | --- |
| [Loyalty program](https://easyweek.io/business/features/loyalty-programs) | Automatic discounts for regular clients |
| [Memberships](https://easyweek.io/business/features/memberships) | Passes and visit packages |
| [Group booking](https://easyweek.io/business/features/group-events) | Classes and events with a seat limit |
| Waitlist | Clients wait for a day or a full class and hear from you when a place frees up |
| Website builder 2.0 | A new booking website that you can also edit from Claude or ChatGPT through the EasyWeek MCP |

Plans and prices: [easyweek.io/business/pricing](https://easyweek.io/business/pricing).

## Questions

**Does it work with WordPress, Wix, Squarespace, Webflow, Shopify, Hostinger, IONOS, STRATO, Webnode?** Yes, on any site where you can add your own HTML code, see [Website builders](#website-builders). In a builder without access to the code use its block for custom HTML or embed code. For WordPress there is also a [plugin](https://github.com/easyweek/wordpress-booking-plugin).

**Does it slow my site down?** The loader is one small script. The booking form itself loads when a visitor opens it for the first time.

**Can clients pay while they book?** Yes, when online payments are connected in your EasyWeek account.

**Which languages does the form speak?** The ones switched on for your company in EasyWeek. Open it in a given language with `lang`, for example `?lang=de`.

**Where do I see bookings that came from my site?** They get the booking source `embed_widget`. Set your own source with the `ref` parameter.

**Is it free?** Online booking is part of every EasyWeek plan, the free one included. See [pricing](https://easyweek.io/business/pricing).

## Articles

- [How to add appointment booking to a website](https://easyweek.io/business/blog/how-to-add-appointment-booking-to-website/)
- [Booking plugin for WordPress and Wix](https://easyweek.io/business/blog/salon-booking-plugin-for-wordpress-wix-website/)
- [How to take bookings on Instagram](https://easyweek.io/business/blog/how-to-book-appointments-on-instagram/)
- [How to take bookings on Facebook](https://easyweek.io/business/blog/how-to-book-appointments-on-facebook/)
- [Free online booking system for a small business](https://easyweek.io/business/blog/free-online-booking-system-for-small-business/)
- [Why a business needs online booking](https://easyweek.io/business/blog/online-booking-software-for-your-business/)

## Run the examples locally

```bash
yarn install
yarn dev
```

Build the static site:

```bash
yarn generate
yarn start
```

On Node 17 and newer, Nuxt 2 needs `NODE_OPTIONS=--openssl-legacy-provider` for both commands.

## More from EasyWeek on GitHub

- [easyweek/booking-widget-react](https://github.com/easyweek/booking-widget-react): React components and a Next.js example
- [easyweek/wordpress-booking-plugin](https://github.com/easyweek/wordpress-booking-plugin): WordPress plugin with a shortcode and a floating button
- [easyweek/easyweek-mcp](https://github.com/easyweek/easyweek-mcp): connect EasyWeek to Claude, ChatGPT and Cursor
- [easyweek/agent-skills](https://github.com/easyweek/agent-skills): skills for Claude Code, Cursor and Codex
- [EasyWeek for developers](https://developers.easyweek.io): API and webhooks
- [easyweek/api-documentation](https://github.com/easyweek/api-documentation): OpenAPI file and Postman collection of the API, also in the public [Postman workspace](https://www.postman.com/easyweek-api/easyweek-public-api/overview)

## License

[MIT](LICENSE). EasyWeek is a registered trademark of EasyWeek GmbH.
