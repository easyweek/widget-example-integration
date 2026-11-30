<template>
    <div>
        <h1 class="uk-heading-small">Default View</h1>
        <p>
            The standard way to add online booking to a website: a round button
            with a label in the bottom corner of every page. A click opens the
            EasyWeek booking form on top of the page, and the client books
            without leaving your site. Try the button in the corner of this
            page.
        </p>
        <BaseCode :code="code" />
    </div>
</template>

<script>
import { DEFAULT_WIDGET_COMPANY, WIDGET_HOST } from '~/assets/js/constants'

export default {
    name: 'DefaultIntegration',

    head() {
        return {
            meta: [
                {
                    hid: 'description',
                    name: 'description',
                    content:
                        'Add a floating Book now button to your website with the EasyWeek booking widget: live demo and the code to paste before the closing body tag.'
                }
            ]
        }
    },

    computed: {
        code() {
            return [
                `<script src="${WIDGET_HOST}/widget.js"></scr` + 'ipt>',
                '<script>',
                '    var ewWidget = new EasyWeekWidget({',
                `        url: '${WIDGET_HOST}/your-company',`,
                "        button: { text: 'Book now', showText: true }",
                '    })',
                '</scr' + 'ipt>'
            ].join('\n')
        }
    },

    mounted() {
        const widget = new window.EasyWeekWidget({
            url: `${WIDGET_HOST}/${DEFAULT_WIDGET_COMPANY}`,
            button: { text: 'Book now', showText: true }
        })

        this.$once('hook:beforeDestroy', () => {
            widget.destroy(true)
        })
    }
}
</script>
