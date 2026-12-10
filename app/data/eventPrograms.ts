import type { ProjectionWithFilm } from "./projections"
import type { Activity } from "./activities"

export interface EventProgram {
    eventProgramID: string
    projectSlug?: string     // facoltativo: progetto a cui appartiene la proiezione
    eventSlug?: string     // facoltativo: evento a cui appartiene la proiezione
    projection?: string | ProjectionWithFilm
    activity?: string | Activity

    order: number
    date: string
}

export interface EventProgramWithDetails extends Omit<EventProgram, 'projection' | 'activity'> {
    projection: ProjectionWithFilm | null
    activity: Activity | null
    showPoster: boolean
}


export const eventProgramItems: EventProgram[] = [
    {
        eventProgramID: '001',
        eventSlug: 'glab-1213122026',
        projection: 'glab-1213122026-01',
        date: '2026-12-12',
        order: 1
    },
    {
        eventProgramID: '002',
        eventSlug: 'glab-1213122026',
        activity: '001',
        date: '2026-12-12',
        order: 2
    },
    {
        eventProgramID: '003',
        eventSlug: 'glab-1213122026',
        projection: 'glab-1213122026-02',
        date: '2026-12-12',
        order: 3
    },
    {
        eventProgramID: '004',
        eventSlug: 'glab-1213122026',
        projection: 'glab-1213122026-03',
        date: '2026-12-13',
        order: 4
    },
    {
        eventProgramID: '005',
        eventSlug: 'glab-1213122026',
        activity: '002',
        date: '2026-12-13',
        order: 5
    },
    {
        eventProgramID: '006',
        eventSlug: 'glab-1213122026',
        projection: 'glab-1213122026-04',
        date: '2026-12-13',
        order: 6
    },
    {
        eventProgramID: '007',
        eventSlug: 'glab-08012027',
        projection: 'glab-08012027-01',
        date: '2027-01-08',
        order: 1
    },
]