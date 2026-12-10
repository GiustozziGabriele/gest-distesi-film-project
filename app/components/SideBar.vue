<script setup lang="ts">
    interface PageLinks {
        label: string
        to: string
    }

    const pageLinks: PageLinks[] = [{label: 'Eventi', to: 'events'}, {label: 'Progeti', to: 'projects'}]
</script>

<template>
    <div class="flex flex-col gap-4 bg-white m-3 p-2 rounded-lg h-full text-center">
        <NuxtLink to="/" class="text-center">
            <img src="/logo/distesi-rosso.png" alt="Logo Distesi Film Project">
            <span class="text-rosso headline text-xs">Gestionale · Distesi Film Porject</span>
        </NuxtLink>

        <hr class="text-rosso">

        <div class="flex flex-col gap-4">
            <NuxtLink 
                v-for="link in pageLinks" 
                :to="`/${link.to}`" 
                class="label"
                active-class="text-rosso font-bold"
            >
                {{ link.label }}
            </NuxtLink>
        </div>

        <hr class="text-rosso">

        <div class="">
            <NuxtLink 
                to="information" 
                class="label"
                active-class="text-rosso font-bold"
            >
                Informazioni
            </NuxtLink>
        </div>
    </div>
</template>