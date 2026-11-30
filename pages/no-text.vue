<template>
    <div>
        <h1 class="uk-heading-small">Icon Without Text</h1>
        <p>
            The same floating button without a label: only the round calendar
            icon stays in the corner of the page. Screen readers still read the
            label, so the button stays accessible.
        </p>
        <BaseCode :code="code" />
    </div>
</template>

<script>
import { DEFAULT_WIDGET_COMPANY, WIDGET_HOST } from '~/assets/js/constants'

export default {
    name: 'NoText',

    head() {
        return {
            meta: [
                {
                    hid: 'description',
                    name: 'description',
                    content:
                        'EasyWeek booking widget with a compact round icon and no label: live demo and the code to copy.'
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
                "        button: { text: 'Book now', showText: false }",
                '    })',
                '</scr' + 'ipt>'
            ].join('\n')
        }
    },

    mounted() {
        const widget = new window.EasyWeekWidget({
            url: `${WIDGET_HOST}/${DEFAULT_WIDGET_COMPANY}`,
            button: { text: 'Book now', showText: false }
        })

        this.$once('hook:beforeDestroy', () => {
            widget.destroy(true)
        })
    }
}
</script>
