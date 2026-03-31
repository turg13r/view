<script setup>
  import {ref} from 'vue'//import ref
                         // define variables from here
  const name = ref("another variable!!")

  import Header_v1 from './components/Header_v1.vue'
</script>

<template>

  <Header_v1/>


<main>
  <p>
    hii!
  </p>
</main>


<footer>
  <p> Foot </p>
</footer>

</template>


<style>
  main p {
  color:  'beige';
  }
</style>
