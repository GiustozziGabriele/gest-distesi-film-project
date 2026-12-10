<script setup lang="ts">
    definePageMeta({ layout: 'private' })
    useHead({ title: 'Eventi' })

    import { events } from '~/data/events';
    import type { Event } from '~/data/events';

</script>

<template>
    <div>
        <Container>
            <div class="grid gap-x-6 gap-y-14 pb-20 sm:grid-cols-2 lg:grid-cols-4 md:pb-28 mt-5">
                <EventsCard
                    v-for="e in events"
                    :event="e"
                />
            </div>
        </Container>
    </div>
</template>