<template>
  <keep-alive include="user_role_list">
    <router-view/>
  </keep-alive>

  <!--  <router-view/>  -->
</template>

<script lang="ts">
export default {
  name: "UserRoleManagement"
}
</script>

<style scoped>

</style>
