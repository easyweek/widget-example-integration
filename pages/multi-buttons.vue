<template>
    <div>
        <h1 class="uk-heading-small">Use multiple buttons for each service</h1>
        <p>
            A booking button next to every service in your price list. Each
            button opens the booking form straight on its service, so the client
            skips the service choice. Try the buttons below.
        </p>
        <ul
            class="
                uk-list
                uk-list-divider
                uk-list-large
                uk-margin-auto
                uk-margin-large-top
                uk-margin-large-bottom
                uk-width-1-2@l
            "
        >
            <li
                v-for="{
                    id,
                    locationId,
                    name,
                    price
                } in $options.DEFAULT_WIDGET_SERVICES"
                :key="id"
            >
                <div class="uk-flex">
                    <div class="uk-width-expand" uk-leader>{{ name }}</div>
                    <div class="uk-margin-small-left uk-margin-small-right">
                        {{ price }}
                    </div>
                    <button
                        type="button"
                        :data-ew-location="locationId"
                        :data-ew-service="id"
                        class="uk-button uk-button-secondary uk-button-small"
                    >
                        Book
                    </button>
                </div>
            </li>
        </ul>

        <BaseCode :code="buttonCode">
            <template #default>
                <h4>Button markup</h4>
                <p>
                    Add the <code>data-ew-location</code> and
                    <code>data-ew-service</code> attributes to the booking
                    buttons on your page.
                </p>
            </template>

            <template #notice>
                <small>
                    Replace <b>{location_id}</b> and <b>{service_id}</b> with your
                    own. Both stand in the address of the service page of your
                    booking form:
                    <code
                        >{{ host }}/your-company/{location_id}/{service_id}</code
                    >.
                </small>
            </template>
        </BaseCode>

        <BaseCode :code="code" class="uk-margin-large-top" />
    </div>
</template>

<script>
import {
    DEFAULT_WIDGET_COMPANY,
    DEFAULT_WIDGET_SERVICES,
    WIDGET_HOST
} from '~/assets/js/constants'

export default {
    name: 'MultiButtons',

    head() {
        return {
            meta: [
                {
                    hid: 'description',
                    name: 'description',
                    content:
                        'A booking button next to every service on your website: each opens the EasyWeek booking form on its own service. Live demo and code.'
                }
            ]
        }
    },

    computed: {
        host() {
            return WIDGET_HOST
        },

        buttonCode() {
            return [
                '<button data-ew-location="{location_id}" data-ew-service="{service_id}">',
                '    Book',
                '</button>'
            ].join('\n')
        },

        code() {
            return [
                `<script src="${WIDGET_HOST}/widget.js"></scr` + 'ipt>',
                '<script>',
                "    document.addEventListener('DOMContentLoaded', function () {",
                '        var ewWidget = new EasyWeekWidget({',
                `            url: '${WIDGET_HOST}/your-company',`,
                '            button: false',
                '        })',
                '',
                "        document.addEventListener('click', function (event) {",
                "            var button = event.target.closest('[data-ew-service]')",
                '',
                '            if (!button) return',
                '',
                '            ewWidget.setProduct(',
                "                button.getAttribute('data-ew-service'),",
                "                button.getAttribute('data-ew-location')",
                '            )',
                '        })',
                '    })',
                '</scr' + 'ipt>'
            ].join('\n')
        }
    },

    mounted() {
        const widget = new window.EasyWeekWidget({
            url: `${WIDGET_HOST}/${DEFAULT_WIDGET_COMPANY}`,
            button: false
        })

        function onServiceClick(event) {
            const button = event.target.closest('[data-ew-service]')

            if (!button) return

            widget.setProduct(
                button.getAttribute('data-ew-service'),
                button.getAttribute('data-ew-location')
            )
        }

        document.addEventListener('click', onServiceClick)

        this.$once('hook:beforeDestroy', () => {
            widget.destroy(true)

            document.removeEventListener('click', onServiceClick)
        })
    },

    DEFAULT_WIDGET_SERVICES
}
</script>
