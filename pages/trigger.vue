<template>
    <div>
        <h1 class="uk-heading-small">Button & Icon</h1>
        <p>
            Open the booking form from your own elements as well. This
            <a href="#" class="js-booking-trigger">book now link</a> and the
            button below open it, and the floating button stays in the corner.
            Pass a CSS selector of your elements in <code>trigger</code>. Use
            a class of your own, not <code>EWBookingWidgetTrigger</code>: that
            one belongs to the floating button and pins an element to the
            corner of the screen.
        </p>
        <p>
            <button class="uk-button uk-button-primary js-booking-trigger">
                Book now button
            </button>
        </p>
        <BaseCode :code="code" />
    </div>
</template>

<script>
import { DEFAULT_WIDGET_COMPANY, WIDGET_HOST } from '~/assets/js/constants'

export default {
    name: 'CustomTrigger',

    head() {
        return {
            meta: [
                {
                    hid: 'description',
                    name: 'description',
                    content:
                        'Open the EasyWeek booking form from your own buttons and links while keeping the floating button: live demo and code.'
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
                "        button: { text: 'Book now icon', showText: true },",
                "        trigger: '.js-booking-trigger'",
                '    })',
                '</scr' + 'ipt>'
            ].join('\n')
        }
    },

    mounted() {
        const widget = new window.EasyWeekWidget({
            url: `${WIDGET_HOST}/${DEFAULT_WIDGET_COMPANY}`,
            button: { text: 'Book now icon', showText: true },
            trigger: '.js-booking-trigger'
        })

        this.$once('hook:beforeDestroy', () => {
            widget.destroy(true)
        })
    }
}
</script>
