<script setup lang="ts">


</script>

<template>
  <RouterLink to="/emp_list.do">사원 목록</RouterLink>
  <RouterLink to="/emp_detail.do">사원 상세</RouterLink>
  <RouterLink to="/emp_add.do">사원 추가</RouterLink>
  <RouterLink to="/emp_mod.do">사원 수정</RouterLink>
  <br />

  <!-- Route Content -->
  <RouterView />

</template>

<style scoped></style>
