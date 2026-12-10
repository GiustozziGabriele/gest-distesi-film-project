<script setup lang="ts">
    import type { ProjectionWithFilm } from '~/data/projections';
    defineProps<{ projection: ProjectionWithFilm }>()

    const route = useRoute()

</script>

<template>
    <NuxtLink class="group flex h-full flex-col" :to="`${route.path}/${projection.id}`">
        <!-- foto + stato -->
        <div class="flex flex-row items-start gap-5" v-if="projection.film?.image">
            <img
                :src="projection.film?.image" alt="Locandina Film"
                class="size-full object-contain object-center transition-transform duration-500 group-hover:scale-105 w-30"
                loading="lazy"
            >

            <dl class="space-y-3 text-sm">
                <div>
                    <dt class="text-xs uppercase tracking-wider opacity-60">Film</dt>
                    <dd>{{ projection.film.title }}</dd>
                </div>

                <div>
                    <dt class="text-xs uppercase tracking-wider opacity-60">Data</dt>
                    <dd>{{ projection.date }}</dd>
                </div>

                <div>
                    <dt class="text-xs uppercase tracking-wider opacity-60">Orario inizio</dt>
                    <dd>{{ projection.startTime }}</dd>
                </div>
            </dl>
        </div>

        <!-- testo -->
        

        <span class="mt-auto pt-4 text-sm font-semibold underline decoration-rosso decoration-2 underline-offset-4">
            Gestisci proiezione&nbsp;→
        </span>
    </NuxtLink>
</template>