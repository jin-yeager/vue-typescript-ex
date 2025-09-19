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

onMounted(async () => {
  const urlParams : URLSearchParams = new URLSearchParams(window.location.search);
  const pe_id : string = urlParams.get("e_id");

  let resp = await axios.get("http://localhost:8080/emp_detail.ajax", {
    params: {
      e_id: pe_id,
    },
  });
  console.log(resp);
  vo.value = resp.data.vo;
})

const fn_mod = async () => {

  let resp = await axios.post('http://localhost:8080/emp_mod.ajax', vo.value);
  let cnt : number = resp.data.cnt
  if (cnt == 1) {
    alert("정상적으로 수정되었습니다.");
    router.push(`/emp_list.do`)
  } else {
    alert("수정도중 문제가 생겼습니다.");
  }

};


</script>

<template>
  EMP MOD 화면
  <table>
    <tbody>
      <tr>
        <td>사번</td>
        <td>
          <input type="text" v-model="vo.e_id" />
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
          <input type="button" value="저장" @click="fn_mod" />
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