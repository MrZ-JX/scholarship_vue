<template>
  <keep-alive include="evaluate_type_list">
    <router-view/>
  </keep-alive>

  <!--  <router-view/>  -->
</template>
<script lang="ts">
import {defineComponent} from 'vue'

export default defineComponent({
  name: "scholarship_management"
})
</script>
<style scoped>

</style>
