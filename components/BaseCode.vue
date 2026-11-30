<template>
    <div>
        <slot>
            <h4>Widget Code</h4>
            <p>
                Paste this code once, right before the closing &lt;/body&gt;
                tag, in the layout or footer that all pages of your site share.
            </p>
        </slot>

        <pre><code v-html="highlighted" :class="`language-${language}`"></code></pre>

        <slot name="notice">
            <small>
                Replace <b>your-company</b> with the name from your own booking
                link. Your ready code is in your EasyWeek account under
                <a href="https://my.easyweek.io/apps/widget" target="_blank"
                    >Integrations and Apps › Booking Widget</a
                >. Every option and method:
                <a
                    href="https://support.easyweek.io/hc/en-us/articles/19318693889076"
                    target="_blank"
                    >Booking widget for developers</a
                >.
            </small>
        </slot>
    </div>
</template>

<script>
import Prism from 'prismjs'

export default {
    name: 'BaseCode',

    props: {
        title: {
            type: String,
            default: ''
        },

        code: {
            type: String,
            default: ''
        },

        language: {
            type: String,
            default: 'markup'
        }
    },

    computed: {
        highlighted() {
            try {
                return Prism.highlight(
                    this.code,
                    Prism.languages[this.language],
                    this.language
                )
            } catch (e) {
                console.log(e)
                return ''
            }
        }
    }
}
</script>

<style>
@import 'prismjs/themes/prism.css';
</style>
