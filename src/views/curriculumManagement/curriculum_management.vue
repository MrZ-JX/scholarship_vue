<template>
  <keep-alive include="class_curriculum_list">
    <router-view/>
  </keep-alive>

  <!--  <router-view/>  -->
</template>
<script lang="ts">
import {defineComponent} from 'vue'

export default defineComponent({
  name: "notice_management"
})
</script>
<style scoped>

</style>
