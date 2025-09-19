import { createRouter, createWebHistory } from 'vue-router'

import EmpList from './components/EmpList.vue'
import EmpDetail from './components/EmpDetail.vue'
import EmpAdd from './components/EmpAdd.vue'
import EmpMod from './components/EmpMod.vue'

const routes = [
  { path: '/emp_list.do', name: 'emplist', component: EmpList},
  { path: '/emp_detail.do', name: 'empdetail', component: EmpDetail},
  { path: '/emp_add.do', name: 'empadd', component: EmpAdd},
  { path: '/emp_mod.do', name: 'empmod', component: EmpMod},

]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router