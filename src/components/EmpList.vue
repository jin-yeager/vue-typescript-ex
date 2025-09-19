<script setup lang="ts">
import axios from 'axios';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
const router = useRouter();

interface Vo {
    e_id: string;
    e_name: string;
    gen: string;
    addr: string;
}

const list = ref<Vo[]>([
  { 'm_id': '1', 'm_name': '1', 'tel': '1', 'email': '1' },
  { 'm_id': '2', 'm_name': '2', 'tel': '2', 'email': '2' },
  { 'm_id': '3', 'm_name': '3', 'tel': '3', 'email': '3' }
])

onMounted(() => {
  fn_list()
})
const fn_list = async () => {
  let rnd = Math.random();
  let resp = await axios.get("http://localhost:8080/emp_list.ajax?dummy="+rnd);
  list.value = resp.data.list;
};

const fn_one = async (e:Event) => {
  const obj = e.target as HTMLInputElement;
  let e_id = obj.dataset.e_id;
  console.log(e_id)
  router.push(`/emp_detail.do?e_id=${e_id}`)
};
const fn_add = async (e:Event) => {
  router.push(`/emp_add.do`)
};

</script>

<template>
  EMP LIST 화면
  <table>
    <thead>
      <tr>
        <td>사번</td>
        <td>이름</td>
        <td>성별</td>
        <td>주소</td>
      </tr>
    </thead>
    <tbody>

      <tr v-for="vo in list" :key="vo.e_id">
        <td><a @click="fn_one" v-bind:data-e_id="vo.e_id">{{ vo.e_id }}</a></td>
        <td>{{ vo.e_name }}</td>
        <td>{{ vo.gen }}</td>
        <td>{{ vo.addr }}</td>
      </tr>
    </tbody>
  </table>
  <input type="button" value="추가" @click="fn_add"/>


</template>

<style scoped>
table,
tr,
td {
  border: 1px solid darkolivegreen;
  text-align: center;
}

input[type="text"] {
  width: 50px;
}

a {
  color: blue;
  text-decoration: underline;
}
</style>
