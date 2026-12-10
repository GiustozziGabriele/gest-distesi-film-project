<script setup>

</script>

<template>
  <div class="grid grid-cols-8">
    <SideBar class="col-span-1"/>

    <main class="col-span-7">
      <slot />
    </main>
  </div>
</template>