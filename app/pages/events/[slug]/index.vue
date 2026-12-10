<script setup lang="ts">
    definePageMeta({ layout: 'private' })

    import { events } from '~/data/events';
    import { projections } from '~/data/projections';
    import { films } from '~/data/projections';
    import type { Event } from '~/data/events';
    import type { Film, ProjectionWithFilm } from '~/data/projections';

    function findEvent(slug: string):Event | null {
        return events.find(e => e.id === slug) ?? null
    }

    function findFilm(slug: string):Film | null {
        return films.find(f => f.id === slug) ?? null
    }
    
    function findProjections(slug: string): ProjectionWithFilm[] | null {
        return projections
            .filter(item => item.eventSlug === slug)
            .map(item => {
                const film = 
                    typeof item.film === 'string'
                    ? findFilm(item.film)
                    : item.film ?? null

                return {
                    ...item,
                    film
                }
            })
    }

    const route = useRoute()
    const eventSlug = route.params.slug
    const event = findEvent(String(eventSlug))
    const projectionsFound = findProjections(String(eventSlug))

</script>

<template>
    <div>
        <Container>
            <div class="flex flex-col gap-6">
                <section>
                    <h1 class="headline text-2xl">{{ event?.title }}</h1>
                    <img :src="event?.image" alt="" class="w-60">
                </section>

                <section>
                    <h4 class="headline text-2xl">Proiezioni dell'evento</h4>

                    <div class="grid gap-x-6 gap-y-14 pb-20 sm:grid-cols-2 lg:grid-cols-5 md:pb-28 mt-5">
                        <EventsProjectionCard 
                            v-for="pjc in projectionsFound"
                            :projection="pjc"
                        />

                    </div>
                </section>
            </div>
        </Container>
    </div>
</template>