<template>
  <el-page-header @back="goBack">
    <template #content>
      <span class="text-large font-600 mr-3"> 系统用户信息添加页 </span>
    </template>
  </el-page-header>
  <br/>

  <el-form :model="form" :rules="rules" label-width="120px" class="userAddForm">
    <div class="left">
      <el-form-item label="姓名" prop="userName">
        <el-col :span="10">
          <el-input v-model="form.userName" placeholder="请输入姓名"/>
        </el-col>
      </el-form-item>
      <el-form-item label="用户名" prop="loginName">
        <el-col :span="10">
          <el-input v-model="form.loginName" placeholder="请输入用户名"/>
        </el-col>
      </el-form-item>
      <el-form-item label="密码" prop="oldpassword">
        <el-col :span="10">
          <el-input v-model="form.oldpassword" type="password" placeholder="请输入密码"/>
        </el-col>
      </el-form-item>
      <el-form-item label="确认密码" prop="password">
        <el-col :span="10">
          <el-input v-model="form.password" type="password" placeholder="请再次输入密码"/>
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
import {useRouter} from "vue-router";
import {defineComponent} from "vue";
import {ElMessage, ElPageHeader} from "element-plus";
import {Edit, Delete} from '@element-plus/icons-vue'
import {reactive, ref, getCurrentInstance, onMounted} from 'vue'
import 'dayjs/locale/zh-cn'
import zhCn from 'element-plus/es/locale/lang/zh-cn'


export default defineComponent({
  name: "SysUserInsert",
  components: {
    ElPageHeader
  },
  data() {
    return {
      locale: zhCn
    }
  },
  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const router = useRouter();

    const form = reactive({
      userName: '',
      loginName: '',
      oldpassword: '',
      password: ''
    })
    //信息初检验
    const rules = reactive({
      loginName: [
        {required: true, message: '请输入用户名', trigger: 'blur'},
        {min: 4, max: 12, message: '长度在 4 到 12 个字符', trigger: 'blur'}
      ],
      password: [
        {required: true, message: '请输入密码', trigger: 'blur'},
        {min: 6, max: 20, message: '长度在 6 到 20 个字符', trigger: 'blur'},
      ],
      oldpassword: [
        {required: true, message: '请输入密码', trigger: 'blur'},
        {min: 6, max: 20, message: '长度在 6 到 20 个字符', trigger: 'blur'}
      ]
    })
    //提交添加
    const onSubmit = () => {
      if (form.password !== form.oldpassword) {//判断密码一致性
        alert('两次输入的密码不一致')
        return false
      }
      proxy.$axios({
        url: '/api/api/s/sys/user/insertSysUser',
        method: 'post',
        data: {
          userName: form.userName,
          loginName: form.loginName,
          password: form.password
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: res.data.msg,
            type: 'success'
          })
          router.push({path: '/sysUserInfo'})//添加成功跳转置用户信息列表页
        } else {
          ElMessage({
            message: res.data.msg,
            type: 'error'
          })
        }
      })

    }
    const resetForm = () => {//表单数据清空
      form.userName = ''
      form.loginName = ''
      form.oldpassword = ''
      form.password = ''
    }


    return {
      form,
      onSubmit,
      Edit,
      Delete,
      router,
      rules,
      resetForm,
      goBack() {
        router.go(-1)
      }
    };
  }
})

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

.userAddForm {
  border-radius: 30px;
  margin: 0 auto;
  display: flex;
  flex-direction: row;
  align-items: center;
  background: #f1f1f5;
  position: relative;
  width: 90%;
  height: 62%;
}
</style>
