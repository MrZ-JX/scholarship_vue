<template>
  <el-page-header @back="goBack">
    <template #content>
      <span class="text-large font-600 mr-3"> 系统角色信息添加页 </span>
    </template>
  </el-page-header>
  <br/>
  <el-form :model="form" label-width="120px" class="roleAddForm" >
    <div class="left">
    <el-form-item label="角色编号" prop="roleId">
      <el-col :span="10">
        <el-input v-model="form.roleId" placeholder="请输入角色编号"/>
      </el-col>
    </el-form-item>
    <el-form-item label="角色名称" prop="roleName">
      <el-col :span="10">
        <el-input v-model="form.roleName" placeholder="请输入角色名称"/>
      </el-col>
    </el-form-item>
    <el-form-item>
      <el-button type="primary" :icon="Edit" @click="onSubmit">确认添加</el-button>
      <el-button type="primary" :icon="Delete" @click="resetForm">清空内容</el-button>
    </el-form-item>
    </div>
    <div class="right">
      <img src="@/image/welcome.png"/>
    </div>
  </el-form>


</template>
<script lang="ts">
import {useRoute} from "vue-router";
import {useRouter} from "vue-router";
import {ElMessage, ElPageHeader} from "element-plus";
import {Edit, Delete} from '@element-plus/icons-vue'
import {ref, getCurrentInstance} from 'vue'
import 'dayjs/locale/zh-cn'


export default {
  name: "SysRoleInsert",
  components: {
    ElPageHeader
  },
  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const route = useRoute();
    const router = useRouter();
    const form = ref({
      roleId: '',
      roleName: ''
    })
    const onSubmit = () => {
      proxy.$axios({
        url: '/api/api/s/sys/sysRole/insertSysRole',
        method: 'post',
        data: {
          roleId: form.value.roleId,
          roleName: form.value.roleName
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: res.data.msg,
            type: 'success'
          })
          router.push({path: '/sysRoleInfo'})//添加成功跳转置角色列表
        } else {
          ElMessage({
            message: res.data.msg,
            type: 'error'
          })
        }
      })
    }
    const resetForm = () => {//表单数据清空
      form.value.roleId = ''
      form.value.roleName = ''
    }

    return {
      form,
      onSubmit,
      Edit,
      Delete,
      router,
      resetForm,
      goBack() {
        router.go(-1)
      }
    };
  }
}

</script>


<style scoped>
.left {
  margin: 30px auto;
  float: left;
  width: 100%;
  height: 100%;
}

.right {
  float: right;
  width: 100%;
  height: 100%;
  img {
    width: 100%;
    height: 130%;
  }
}

.roleAddForm {
  margin: 0 auto;
  border-radius: 30px;
  display: flex;
  flex-direction: row;
  //align-items: center;
  background: #f1f1f5;
  position: relative;
  width: 90%;
  height: 62%;
}
</style>
