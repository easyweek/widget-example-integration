<template>
    <FullPageExample title="On-page Full Page (New booking widget)" />
</template>

<script>
export default {
    name: 'FullpageBooking',

    layout: 'empty',

    head() {
        return {
            meta: [
                {
                    hid: 'description',
                    name: 'description',
                    content:
                        'A full booking page on your website with the EasyWeek booking form: live demo and the code to copy.'
                }
            ]
        }
    }
}
</script>
