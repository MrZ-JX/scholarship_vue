<template>
  <el-page-header @back="goBack">
    <template #content>
      <span class="text-large font-600 mr-3"> 系统用户授权页 </span>
    </template>
  </el-page-header>
  <br/>

  <el-form :model="form" label-width="120px" class="roleAuthForm">
    <div class="left">
      <el-form-item label="用户编号">
        <el-col :span="10">
          <el-input v-model="form.userId" disabled placeholder="编号"/>
        </el-col>
      </el-form-item>


      <el-form-item label="请选择权限" prop="roleId">
        <el-col :span="10">
          <el-select v-model="form.roleId" placeholder="权限" class="form-control">
            <el-option v-for="option in options" :value="option.roleId" :key="option.roleName">
              {{ option.roleName }}
            </el-option>
          </el-select>
        </el-col>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" :icon="Edit" @click="onSubmit">确认授权</el-button>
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
import {defineComponent} from "vue";
import {ElMessage, ElPageHeader} from "element-plus";
import {Edit, Delete} from '@element-plus/icons-vue'
import {reactive, ref, getCurrentInstance, onMounted} from 'vue'
import 'dayjs/locale/zh-cn'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import {useCookies} from "vue3-cookies";

const {cookies} = useCookies();

export default defineComponent({
  components: {ElPageHeader},


  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const route = useRoute();
    const router = useRouter();

    const form = ref({
      userId: route.params.userId,
      roleId: ''
    });
    //获取下拉框角色信息
    const options = ref([])
    const getSelectList = () => {
      proxy.$axios({
        url: '/api/api/s/sys/sysRole/querySysRole',
        method: 'get',
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: "成功获取系统配置的角色信息",
            type: 'success'
          })
          options.value = res.data.data
        }
      })
    }
    //确认授权
    const onSubmit = () => {
      proxy.$axios({
        url: '/api/api/s/sys/userRole/insertUserRole',
        method: 'post',
        data: {
          userId: route.params.userId,
          roleId: form.value.roleId,
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: "授权成功！",
            type: 'success'
          })
          router.push({path: '/sysPermissionInfo'})
        } else {
          ElMessage({
            message: "授权失败！",
            type: 'error'
          })
        }
      })
    }
    //页面打开默认请求下拉框角色信息
    onMounted(() => {
      getSelectList()
    })

    return {
      form,
      getSelectList,
      options,
      onSubmit,
      Edit,
      Delete,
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

.roleAuthForm {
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
