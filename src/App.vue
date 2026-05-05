<script setup>
import BottomBar from './components/BottomBar.vue';
import NavBar from './components/NavBar.vue';
</script>
<template>
  <Toast />
  <main class="flex flex-col">
    <NavBar />
    <div class="p-2">
      <RouterView />
    </div>
    <BottomBar />
  </main>
</template>