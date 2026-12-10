<script setup lang="ts">
    import { projections } from '~/data/projections'
definePageMeta({ layout: 'private' })

    import { jsPDF } from 'jspdf'
    import { FileDown, Trash } from '@lucide/vue'
    import autoTable from 'jspdf-autotable'

    import type { Database } from '~/types/database.types'
    type Booking = Database['public']['Tables']['bookings']['Row']

    const route = useRoute()
    const supabase = useSupabaseClient()
    const projectionSlug = route.params.projectionSlug

    const bookings = ref<Booking[]>([])
    const loading = ref(true)
    const errorMessage = ref<string | null>(null)

    function findProjection() {
        return projections.find(p => p.id === projectionSlug)
    }

    async function loadBookings() {
        try {
            const {data, error} = await supabase
                .from('bookings')
                .select('*')
                .eq('projection_id', String(projectionSlug))

        
            if(error) throw error

            bookings.value = data ?? []

        } catch (error) {
            console.error(error)
            errorMessage.value = 'Impossibile caricare le prenotazioni.'

        }finally {
            loading.value = false
        }
    }

    async function deleteBooking(id: string) {
        const confirmed = window.confirm(
            'Vuoi davvero eliminare questa prenotazione?'
        )

        if (!confirmed) return

        const { error } = await supabase
            .from('bookings')
            .delete()
            .eq('id', id)

        if (error) {
            console.error(error)
            alert('Errore durante l’eliminazione.')
            return
        }

        // Aggiorna la lista
        await loadBookings()
    }

    function generateBookingsPDF() {
        if (!bookings.value?.length) return

        const doc = new jsPDF()
        const proj = findProjection()

        doc.setFontSize(18)
        doc.text('Lista prenotati', 14, 20)

        doc.setFontSize(11)
        doc.text(`Proiezione del ${proj?.date} - ore ${proj?.startTime}`, 14, 30)

        autoTable(doc, {
            startY: 40,
            head: [
                ['N.', 'Nome e cognome', 'Email', 'Numero tessera']
            ],
            body: bookings.value.map((booking, index) => [
                index + 1,
                booking.name,
                booking.email,
                booking.membership_number || '-'
            ]),
            theme: 'grid',
            styles: {
                fontSize: 9,
                cellPadding: 3
            },
            headStyles: {
                fillColor: [204, 21, 21]
            }
        })

        doc.save(`prenotazioni-${projectionSlug}-${proj?.startTime}.pdf`)
    }

    onMounted(loadBookings)

</script>

<template>
    <div class="mt-10">
        <Container>
            <div class="flex flex-row justify-between">
                <h1 class="headline text-4xl">Prenotazioni</h1>

                <button
                    type="button"
                    @click="generateBookingsPDF"
                    :disabled="!bookings?.length"
                    class="bg-rosso text-white px-5 py-3 disabled:opacity-40 shrink-0 flex gap-2 transition hover:-translate-y-0.5 hover:bg-rosso-700"
                >
                    <FileDown />
                    Esporta PDF
                </button>

            </div>

            <p v-if="loading">
                Caricamento prenotazioni...
            </p>

            <p v-else-if="errorMessage">
                {{ errorMessage }}
            </p>

            <p v-else-if="bookings.length === 0">
                Nessuna prenotazione presente.
            </p>

            <ol v-else>
                <li v-for="b in bookings" :key="b.id" class="flex items-center justify-between gap-4 py-3 border-b">
                    <div>
                        <span class="label font-bold text-[13px]">{{ b.name }}</span>
                        <p class="text-muted">{{ b.email }}</p>
                    </div>

                    <button
                        type="button"
                        @click="deleteBooking(b.id)"
                        class="cursor-pointer"
                        aria-label="Elimina prenotazione"
                    >
                        <Trash class="text-rosso hover:text-rosso-800"/>
                    </button>
                </li>
            </ol>
        </Container>
    </div>
</template>

