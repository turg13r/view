<script setup>
  import {ref} from 'vue'
  const emo = ref('🦟')
</script>


<template>
  <header>
    <span>{{emo}}</span>
  </header>
</template>

<style scoped>
  header span {
    font-size: 3rem;
  }
</style>

