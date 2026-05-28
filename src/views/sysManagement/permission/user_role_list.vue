<template>
  <el-tooltip content="点击查看已授权用户信息" effect="customized">
    <el-button @click="queryUserInfo">已授权用户</el-button>
  </el-tooltip>
  <br/>
  <br/>
  <el-table style="width: 100%" :show-overflow-tooltip="true" :data="unAuthUserData" label="未授权用户信息"
            height="400px">
    <el-table-column label="序号" type="index" width="60" align="center"/>
    <el-table-column label="用户编号" prop="id" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.user_id || '- -') }}
          </span>
      </template>
    </el-table-column>
    <el-table-column label="姓名" prop="name" align="center">
      <template v-slot="scope">
        <span>{{ scope.row.user_name || '- -' }}</span>
      </template>
    </el-table-column>
    <el-table-column label="用户名" prop="loginname" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.login_name || '- -') }}
          </span>
      </template>
    </el-table-column>
    <el-table-column fixed="right" width="140px" align="center">
      <template #header>
        <el-input v-model="search" size="small" placeholder="输入姓名以查询"/>
      </template>
      <template v-slot="scope">
        <el-button
            size="small"
            @click="handleEdit(scope.row.user_id,scope.row.id)"
            :icon="Edit"
        >授权
        </el-button>


      </template>
    </el-table-column>
  </el-table>
</template>
<script lang="ts">
import {useRouter} from "vue-router";
import {Delete, Edit, Search, Share, Upload} from '@element-plus/icons-vue'
import {ref, getCurrentInstance, onMounted, computed} from 'vue'
import {useCookies} from "vue3-cookies";
import {ElMessage} from "element-plus";
import {ElLoading} from 'element-plus'
export default {
  components: {
    Delete,
    Edit,
    Search,
    Share,
    Upload

  }, data() {

    return {}
  },
  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const {cookies} = useCookies();
    const router = useRouter()
    const search = ref('')
    const tableData = ref([])
    const unAuthUserData = computed(() =>
        tableData.value.filter((item: any) => !search.value ||
            item.user_name.toLowerCase().includes(search.value.toLowerCase())
        ))
    //获取未授权用户列表数据
    const getUnAuthUserData = () => {
      const loading = ElLoading.service({
        lock: true,
        text: '系统核心数据加载ing',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      proxy.$axios({
        url: '/api/api/s/sys/userRole/queryUndistributedUser',
        method: 'get',
        data: {}
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: "成功获取未授权用户列表数据",
            type: 'success'
          })
          tableData.value = res.data.data
        } else {
          ElMessage({
            message: res.data.msg,
            type: 'error'
          })
        }
      }).finally(() => {
        setTimeout(() => {
          loading.close()
        }, 500)
      })
    }
    //跳转置系统已授权的用户信息页
    const queryUserInfo = () => {
      router.push('/sysAssignedInfo')
    }
    //跳转置系统角色授权页 携带参数为 角色编号
    const handleEdit = (userId: string, id: string) => {
      router.push({
        name: 'userRoleAuth',
        params: {
          id: id,
          userId: userId,

        }
      })
    }
    //页面打开默认获取未授权用户列表数据
    onMounted(() => {
      getUnAuthUserData()
    })
    return {
      search,
      getUnAuthUserData,
      unAuthUserData,
      queryUserInfo,
      handleEdit, Edit
      // handleDelete

    }
  }
}
</script>
<style scoped>
.el-popper.is-customized {
  /* Set padding to ensure the height is 32px */
  padding: 6px 12px;
  background: linear-gradient(90deg, rgb(159, 229, 151), rgb(204, 229, 129));
}

.el-popper.is-customized .el-popper__arrow::before {
  background: linear-gradient(45deg, #b2e68d, #bce689);
  right: 0;
}
</style>
