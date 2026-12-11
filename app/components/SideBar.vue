<script setup lang="ts">
import { CalendarDays, Component, Icon, Info, LayoutDashboard, Lightbulb, Menu, UserGroup, X, type LucideIcon } from '@lucide/vue'

    interface PageLinks {
        label: string
        to: string
        icon: LucideIcon
    }

    const pageLinks: PageLinks[] = [
        {label: 'Dasboard', to: '', icon: LayoutDashboard}, 
        {label: 'Eventi', to: 'events', icon: CalendarDays}, 
        {label: 'Progeti', to: 'projects', icon: Lightbulb},
        {label: 'Tesseramenti', to: 'membership-reg', icon: UserGroup},
        {label: 'Informazioni', to: 'information', icon: Info}, 
    ]

    const route = useRoute()
    const isOpen = ref(false)

    watch(() => route.fullPath, () => {
        isOpen.value = false
    })
</script>

<template>
    <div>
        <!-- Sidebar desktop -->
        <aside class="hidden lg:flex fixed inset-y-0 left-0 w-64 bg-black text-white flex-col p-6">
            <h1 class="text-xl font-bold mb-10">Gestionale · Distesi Film Porject</h1>

            <nav class="flex flex-col gap-2">
                <NuxtLink 
                    v-for="link in pageLinks" 
                    :to="`/${link.to}`" 
                    :key="link.to"
                    class="label flex items-center gap-3 px-4 py-3 rounded-lg transition"
                    active-class="text-rosso font-bold"
                >
                    <Component :is="link.icon" />
                    {{ link.label }}
                </NuxtLink>
            </nav>
        </aside>

        <!-- Header mobile -->
         <header class="lg:hidden flex items-center justify-between p-4 bg-nero text-white">
            <h1 class="font-bold">DISTESI</h1>

            <button
                type="button"
                @click="isOpen = !isOpen"
                aria-label="Apri menu"
            >
                <Component :is="isOpen ? X : Menu" size="24"/>
            </button>
        </header>

        <!-- Drawer mobile -->
        <div v-if="isOpen" class="lg:hidden fixed inset-0 z-50">
            <button
                class="absolute inset-0 bg-black/50"
                @click="isOpen = false"
                aria-label="Chiudi menu"
            />

            <aside class="absolute inset-y-0 left-0 w-72 max-w-[85vw] bg-nero text-white p-6">
                <h2 class="text-xl font-bold mb-10">DISTESI</h2>

                <nav class="flex flex-col gap-2">
                    <NuxtLink
                        v-for="link in pageLinks"
                        :key="link.to"
                        :to="`/${link.to}`"
                        class="flex items-center gap-3 px-4 py-3 rounded-lg"
                        active-class="bg-rosso text-white"
                    >
                        <Component :is="link.icon" />
                        {{ link.label }}
                    </NuxtLink>
                </nav>
            </aside>
        </div>

    </div>
</template>

 class="flex flex-col gap-4 bg-white m-3 p-2 rounded-lg h-full text-center"