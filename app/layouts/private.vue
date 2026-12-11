<script setup>

</script>

<template>
  <div class="grid md:grid-cols-8 grid-cols-1 min-h-screen">
    <SideBar class="col-span-1"/>

    <main class="col-span-7">
      <slot />
    </main>
  </div>
</template>