import { WIDGET_HOST } from './assets/js/constants'

export default {
    ssr: true,

    target: 'static',

    server: {
        host: '0.0.0.0'
    },

    telemetry: false,

    components: true,

    head: {
        title: 'Integration examples',
        titleTemplate: '%s - EasyWeek Widget',
        htmlAttrs: {
            lang: 'en',
            translate: 'no'
        },
        meta: [
            { charset: 'utf-8' },
            {
                hid: 'viewport',
                name: 'viewport',
                content:
                    'width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover, user-scalable=no, shrink-to-fit=no'
            },
            {
                hid: 'description',
                name: 'description',
                content:
                    'Working examples of the EasyWeek online booking widget: a floating Book now button, your own buttons, a booking form inside a page and a full booking page, each with the code to copy.'
            },
            {
                hid: 'robots',
                name: 'robots',
                content: 'max-image-preview:large'
            },
            { name: 'og:type', property: 'og:type', content: 'website' },
            {
                hid: 'twitter:card',
                name: 'twitter:card',
                content: 'summary_large_image'
            },
            {
                hid: 'twitter:image',
                name: 'twitter:image',
                content: '/easyweek-widget.png'
            },
            {
                hid: 'og:image',
                name: 'og:image',
                content: '/easyweek-widget.png'
            }
        ],
        link: [
            {
                hid: 'uikit',
                href: 'https://cdn.jsdelivr.net/npm/uikit@3.6.22/dist/css/uikit.min.css',
                rel: 'stylesheet'
            }
        ],
        __dangerouslyDisableSanitizers: ['script'],
        script: [
            {
                hid: 'uikit',
                src: 'https://cdn.jsdelivr.net/npm/uikit@3.6.22/dist/js/uikit.min.js',
                async: true
            },
            {
                hid: 'widget',
                src: `${WIDGET_HOST}/widget.js`
            }
        ]
    }
}
