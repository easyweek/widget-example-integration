<template>
    <div>
        <p>
            The booking form inside a page, between your other content. Keep the
            loader script next to the frame: it takes the client to the payment
            page or to your thank-you page when the form asks for it, and passes
            analytics events to your page.
        </p>

        <div class="uk-flex uk-flex-center uk-margin-medium">
            <iframe
                :src="src"
                style="border: 0; max-width: 100%"
                frameborder="0"
                referrerpolicy="origin"
                width="550"
                height="600"
                title="EasyWeek online booking"
            ></iframe>
        </div>

        <BaseCode :code="code">
            <template #default>
                <h4>Widget Code</h4>
                <p>Paste this code where the booking form should stand.</p>
            </template>
        </BaseCode>
    </div>
</template>

<script>
import { DEFAULT_WIDGET_COMPANY, WIDGET_HOST } from '~/assets/js/constants'

export default {
    name: 'EmbedBlockExample',

    computed: {
        src() {
            return `${WIDGET_HOST}/${DEFAULT_WIDGET_COMPANY}`
        },

        code() {
            return [
                `<script src="${WIDGET_HOST}/widget.js"></scr` + 'ipt>',
                `<iframe src="${WIDGET_HOST}/your-company" style="border: 0; max-width: 100%;" frameborder="0" referrerpolicy="origin" width="550" height="600"></iframe>`
            ].join('\n')
        }
    }
}
</script>
