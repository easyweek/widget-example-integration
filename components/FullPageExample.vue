<template>
    <div>
        <div class="uk-margin-medium-top uk-section uk-padding-remove-top">
            <div class="uk-container">
                <h1 class="uk-heading-small">{{ title }}</h1>
                <p>
                    A separate page of your site filled by the booking form, for
                    example yoursite.com/booking. Below is how the client sees it.
                </p>
            </div>
        </div>

        <iframe
            :src="src"
            class="widget-full"
            frameborder="0"
            referrerpolicy="origin"
            title="EasyWeek online booking"
        ></iframe>

        <div class="uk-margin-medium-top uk-section uk-padding-remove-top">
            <div class="uk-container">
                <BaseCode :code="code">
                    <template #default>
                        <h4>Widget Code</h4>
                        <p>
                            Paste this code into an empty page of your site. The
                            frame takes the full height of the screen.
                        </p>
                    </template>
                </BaseCode>
            </div>
        </div>
    </div>
</template>

<script>
import { DEFAULT_WIDGET_COMPANY, WIDGET_HOST } from '~/assets/js/constants'

export default {
    name: 'FullPageExample',

    props: {
        title: {
            type: String,
            required: true
        }
    },

    computed: {
        src() {
            return `${WIDGET_HOST}/${DEFAULT_WIDGET_COMPANY}`
        },

        code() {
            return [
                `<script src="${WIDGET_HOST}/widget.js"></scr` + 'ipt>',
                `<iframe src="${WIDGET_HOST}/your-company" style="border: 0; display: block; width: 100%; height: 100vh; height: -webkit-fill-available; height: 100dvh;" frameborder="0" referrerpolicy="origin"></iframe>`
            ].join('\n')
        }
    }
}
</script>

<style>
.widget-full {
    border: 0;
    display: block;
    width: 100%;
    height: 100vh;
    height: -webkit-fill-available;
    height: 100dvh;
}
</style>
