<template>
    <div class="uk-section uk-padding-remove-top">
        <div class="uk-container">
            © {{ year }} EasyWeek GmbH -
            <a
                href="https://easyweek.io/business/solutions/beauty-salon?utm_source=github&utm_medium=footer&utm_campaign=widget-example"
                >Beauty Salon Software</a
            >
            by EasyWeek
        </div>
    </div>
</template>

<script>
export default {
    name: 'BaseFooter',

    computed: {
        year() {
            return new Date().getFullYear()
        }
    }
}
</script>
