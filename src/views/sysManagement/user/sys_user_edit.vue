<template>
  <el-page-header @back="goBack">
    <template #content>
      <span class="text-large font-600 mr-3"> 系统用户信息编辑页 </span>
    </template>
  </el-page-header>
  <br/>
  <el-form :model="form" :rules="rules" label-width="120px" class="userEditForm">
    <div class="left">

      <el-form-item label="编号" prop="id" v-if="false">
        <el-col :span="10">
          <el-input v-model="form.id" placeholder="id"/>
        </el-col>
      </el-form-item>

      <el-form-item label="编号" prop="userId">
        <el-col :span="10">
          <el-input v-model="form.userId" disabled placeholder="userId"/>
        </el-col>
      </el-form-item>

      <el-form-item label="姓名" prop="userName">
        <el-col :span="10">
          <el-input v-model="form.userName" placeholder="请输入姓名"/>
        </el-col>
      </el-form-item>

      <el-form-item label="用户名" prop="loginName">
        <el-col :span="10">
          <el-input v-model="form.loginName" placeholder="请输入用户名用于登录系统"/>
        </el-col>
      </el-form-item>

      <el-form-item label="密码" prop="password">
        <el-col :span="10">
          <el-input v-model="form.password" type="password" placeholder="若无修改则不填写"/>
        </el-col>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" :icon="Edit" @click="onSubmit">确认修改</el-button>
        <el-button type="primary" :icon="Delete" @click="resetForm">清空内容</el-button>
      </el-form-item>
      <company ref="company" @children="parentCompany"></company>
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
import {reactive, ref, getCurrentInstance, onMounted} from 'vue'
import 'dayjs/locale/zh-cn'
import {nextTick} from "vue/dist/vue";
import {ElLoading} from 'element-plus'

export default {
  name: "SysRoleEdit",
  components: {
    ElPageHeader
  },
  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const route = useRoute();
    const router = useRouter();
    const form = ref({
      id: '',
      userName: '',
      loginName: '',
      password: '',
      userId: ''
    })
    //参数初检验
    const rules = reactive({
      loginName: [
        {required: true, message: '请输入用户名', trigger: 'blur'},
        {min: 4, max: 12, message: '长度在 4 到 12 个字符', trigger: 'blur'}
      ],

    })
    //获取需要修改的数据  根据传递的用户名参数查询数据库 (回显数据)
    const getNeedUpData = () => {
      const loading = ElLoading.service({
        lock: true,
        text: '系统核心数据加载ing',
        background: 'rgba(0, 0, 0, 0.7)',
      })

      proxy.$axios({
        url: '/api/api/s/sys/user/findByAccountList',
        method: 'get',
        params: {
          account: route.params.loginName
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          for (let i = 0; i < res.data.data.length; i++) {
            form.value.userId = res.data.data[i].userId
            form.value.id = res.data.data[i].id
            form.value.userName = res.data.data[i].userName
            form.value.loginName = res.data.data[i].loginName
          }

        }
      }).finally(() => {
        setTimeout(() => {
          loading.close()
        }, 500)
      })
    }
    const parentCompany = (obj: any) => {
      console.log(obj)
    }
    //页面打开默认请求数据
    onMounted(() => {
      getNeedUpData()
    })
    //确认修改
    const onSubmit = () => {
      proxy.$axios({
        url: '/api/api/s/sys/user/updateSysUser',
        method: 'post',
        data: {
          id: form.value.id,
          userName: form.value.userName,
          loginName: form.value.loginName,
          password: form.value.password
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: res.data.msg,
            type: 'success'
          })
          router.push({path: '/sysUserInfo'})
        } else {
          ElMessage({
            message: res.data.msg,
            type: 'error'
          })
        }
      })
    }
    //表单数据清空
    const resetForm = () => {
      form.value.id = ''
      form.value.userName = ''
      form.value.loginName = ''
      form.value.password = ''
    }
    return {
      form,
      onSubmit,
      Edit,
      Delete,
      getNeedUpData,
      resetForm,
      router,
      rules,
      goBack() {
        router.go(-1)
      },
      parentCompany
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

.userEditForm {
  border-radius: 30px;
  margin: 0 auto;
  display: flex;
  flex-direction: row;
  background: #f1f1f5;
  position: relative;
  width: 90%;
  height: 62%;
}
</style>
