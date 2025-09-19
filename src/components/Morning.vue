<script setup lang="ts">
import {ref} from 'vue'


const msg = ref("Good Morning")

const myclick = () => {
  msg.value = "Good Evening"
}

</script>

<template>
  <input type="text" v-bind:value="msg"/>
  <button @click="myclick">CLICK</button>

</template>

<style scoped>

</style>
