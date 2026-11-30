<template>
    <div>
        <h1 class="uk-heading-small">Hide Icon & Use Button</h1>
        <p>
            No floating button: the booking form opens only from your own
            elements, like this
            <a href="#" class="js-booking-trigger">book now link</a> and the
            button below. Leave out <code>button</code> and pass a CSS selector
            of your elements in <code>trigger</code>.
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
    name: 'NoButton',

    head() {
        return {
            meta: [
                {
                    hid: 'description',
                    name: 'description',
                    content:
                        'Open the EasyWeek booking form only from your own menu link or button, without the floating button: live demo and code.'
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
                "        trigger: '.js-booking-trigger'",
                '    })',
                '</scr' + 'ipt>'
            ].join('\n')
        }
    },

    mounted() {
        const widget = new window.EasyWeekWidget({
            url: `${WIDGET_HOST}/${DEFAULT_WIDGET_COMPANY}`,
            trigger: '.js-booking-trigger'
        })

        this.$once('hook:beforeDestroy', () => {
            widget.destroy(true)
        })
    }
}
</script>
