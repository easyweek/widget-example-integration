<template>
    <div>
        <h1 class="uk-heading-small">Custom Style</h1>
        <p>
            Match the widget to your brand. The <code>button</code> options
            colour the round button, its icon, the label and the label
            background. The <code>colors</code> option hands your palette to the
            booking form itself: buttons, text, cards and the page behind them.
            Open the form from the button in the corner to see both.
        </p>
        <BaseCode :code="code" />
    </div>
</template>

<script>
import { DEFAULT_WIDGET_COMPANY, WIDGET_HOST } from '~/assets/js/constants'

const BUTTON = {
    text: 'Make appointment',
    showText: true,
    color: '#d9ed92',
    background: '#168aad',
    textColor: '#222',
    textBackground: '#d9ed92'
}

const COLORS = {
    primary: '#168aad',
    onPrimary: '#ffffff',
    surface: '#ffffff',
    onSurface: '#222222',
    background: '#f1f8dc'
}

export default {
    name: 'CustomIcon',

    head() {
        return {
            meta: [
                {
                    hid: 'description',
                    name: 'description',
                    content:
                        'Brand colours for the EasyWeek booking widget: style the floating button and pass your palette to the booking form with the colors option.'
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
                '        button: {',
                `            text: '${BUTTON.text}',`,
                '            showText: true,',
                `            color: '${BUTTON.color}',`,
                `            background: '${BUTTON.background}',`,
                `            textColor: '${BUTTON.textColor}',`,
                `            textBackground: '${BUTTON.textBackground}'`,
                '        },',
                '        colors: {',
                `            primary: '${COLORS.primary}',`,
                `            onPrimary: '${COLORS.onPrimary}',`,
                `            surface: '${COLORS.surface}',`,
                `            onSurface: '${COLORS.onSurface}',`,
                `            background: '${COLORS.background}'`,
                '        }',
                '    })',
                '</scr' + 'ipt>'
            ].join('\n')
        }
    },

    mounted() {
        const widget = new window.EasyWeekWidget({
            url: `${WIDGET_HOST}/${DEFAULT_WIDGET_COMPANY}`,
            button: BUTTON,
            colors: COLORS
        })

        this.$once('hook:beforeDestroy', () => {
            widget.destroy(true)
        })
    }
}
</script>
