<template>
  <keep-alive include="allocation_situation_list">
    <router-view/>
  </keep-alive>

  <!--  <router-view/>  -->
</template>
<script lang="ts">
import {defineComponent} from 'vue'

export default defineComponent({
  name: "allocation_situation_management"
})
</script>
<style scoped>

</style>
