<script setup lang="ts">
    import type { Event } from '~/data/events';
    defineProps<{ event: Event }>()

</script>

<template>
    <NuxtLink class="group flex h-full flex-col" :to="`events/${event.id}`">
        <!-- foto + stato -->
        <div class="relative aspect-4/3 overflow-hidden">
        <img
            :src="event.image" :alt="event?.id"
            class="size-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
        >
        </div>

        <!-- testo -->
        <h3 class="headline mt-1 text-2xl leading-none group-hover:text-rosso">{{ event?.title }}</h3>

        <span class="mt-auto pt-4 text-sm font-semibold underline decoration-rosso decoration-2 underline-offset-4">
            Gestisci evento&nbsp;→
        </span>
    </NuxtLink>
</template>