<template>
    <div>
        <h1 class="uk-heading-small">On-page built in (New booking widget)</h1>
        <EmbedBlockExample />
    </div>
</template>

<script>
export default {
    name: 'BuiltInBooking',

    head() {
        return {
            meta: [
                {
                    hid: 'description',
                    name: 'description',
                    content:
                        'Embed the EasyWeek booking form inside a page of your website: live demo and the code to copy.'
                }
            ]
        }
    }
}
</script>
