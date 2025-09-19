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

const vo = ref<Vo>({ 'e_id': '.', 'e_name': '..', 'gen': '...', 'addr': '....' })


const fn_add = async () => {

  let resp = await axios.post('http://localhost:8080/emp_add.ajax', vo.value);
  let cnt : number  = resp.data.cnt
  if (cnt == 1) {
    alert("정상적으로 추가되었습니다.");
    router.push(`/emp_list.do`)
  } else {
    alert("수정도중 문제가 생겼습니다.");
  }

};

</script>

<template>
  EMP ADD 화면
  <table>
    <tbody>
      <tr>
        <td>사번</td>
        <td>
          자동추가
        </td>
      </tr>
      <tr>
        <td>이름</td>
        <td>
          <input type="text" v-model="vo.e_name" />
        </td>
      </tr>
      <tr>
        <td>성별</td>
        <td>
          <input type="text" v-model="vo.gen" />
        </td>
      </tr>
      <tr>
        <td>주소</td>
        <td>
          <input type="text" v-model="vo.addr" />
        </td>
      </tr>
      <tr>
        <td colspan="2">
          <input type="button" value="저장" @click="fn_add" />
        </td>
      </tr>
    </tbody>
  </table>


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
