<template>
  <el-page-header @back="goBack">
    <template #content>
      <span class="text-large font-600 mr-3"> 系统已授权用户信息页 </span>
    </template>
  </el-page-header>
  <br/>

  <el-table style="width: 100%" :show-overflow-tooltip="true" :data="assignedUserData" label="未授权用户信息"
            height="400px">
    <el-table-column label="序号" type="index" width="60" align="center"/>
    <el-table-column label="编号" prop="" v-if="false" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.id || '- -') }}
          </span>
      </template>
    </el-table-column>
    <el-table-column label="用户编号" prop="user_id" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.user_id || '- -') }}
          </span>
      </template>
    </el-table-column>
    <el-table-column label="角色编号" prop="role_id" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.role_id || '- -') }}
          </span>
      </template>
    </el-table-column>
    <el-table-column label="用户名称" prop="user_name" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.user_name || '- -') }}
          </span>
      </template>
    </el-table-column>
    <el-table-column label="角色名称" prop="user_name" align="center">
      <template v-slot="scope">
        <span>{{ scope.row.role_name || '- -' }}</span>
      </template>
    </el-table-column>


    <el-table-column fixed="right" width="200px" align="center">
      <template #header>
        <el-input v-model="search" size="small" placeholder="输入姓名以查询"/>
      </template>
      <template v-slot="scope">
        <el-button
            size="small"
            @click="handleEdit(scope.row.user_id, scope.row.id)"
            :icon="Edit"
        >编辑
        </el-button>

        <el-button
            size="small"
            type="danger"
            @click="handleDelete(scope.row.id)"
            :icon="Delete"

        >删除
        </el-button>


      </template>
    </el-table-column>
  </el-table>


</template>
<script lang="ts">
import {useRouter} from "vue-router";
import {computed, defineComponent} from "vue";
import {ElPageHeader} from "element-plus";
import {Edit, Delete} from '@element-plus/icons-vue'
import {ref, getCurrentInstance, onMounted} from 'vue'
import 'dayjs/locale/zh-cn'
import {useCookies} from "vue3-cookies";
import {ElMessage, ElMessageBox} from 'element-plus'
import {ElLoading} from 'element-plus'
export default {
  name: "SysUserAuthList",
  components: {
    ElPageHeader
  },
  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const {cookies} = useCookies();
    const router = useRouter()
    const search = ref('')

    const tableData = ref([])
    const assignedUserData = computed(() =>
        tableData.value.filter((item: any) => !search.value ||
            item.user_name.toLowerCase().includes(search.value.toLowerCase())
        ))
    //获取系统已授权的用户信息
    const getAssignedUserData = () => {
      const loading = ElLoading.service({
        lock: true,
        text: '系统核心数据加载ing',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      proxy.$axios({
        url: '/api/api/s/sys/userRole/queryAllAssignedUser',
        method: 'get',
        data: {}
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: "成功获取系统已授权的用户信息",
            type: 'success'
          })
          tableData.value = res.data.data
        } else {
          ElMessage({
            message: "获取系统已授权的用户信息失败",
            type: 'error'
          })
        }
      }).finally(() => {
        setTimeout(() => {
          loading.close()
        }, 500)
      })
    }
    //跳转置已授权的用户信息编辑页 传递参数为 用户编号 记录编号
    const handleEdit = (userId: string, id: string) => {
      router.push({
        name: 'userRoleEdit',
        params: {
          userId: userId,
          id: id
        }
      })
    }
    //删除系统已授权的用户信息
    const handleDelete = (id: string) => {


      ElMessageBox.confirm(
          '该操作会删除系统已授权的用户信息. 确认是否删除?',
          '平台提示：',
          {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
          }
      )
          .then(() => {
            proxy.$axios({
              url: '/api/api/s/sys/userRole/deleteUserRole',
              method: 'post',
              data: {
                id: id
              }
            }).then((res: any) => {
              if (res.data.code == 1000) {
                ElMessage({
                  message: "成功删除系统已授权的用户信息",
                  type: 'success'
                })
                getAssignedUserData()//刷新页面
              } else {
                ElMessage({
                  message: "删除系统已授权的用户信息失败",
                  type: 'error'
                })
              }
            })
                .catch(() => {
                  ElMessage({
                    type: 'info',
                    message: '取消删除',
                  })
                })
          })

    }
    onMounted(() => {
      getAssignedUserData()
    })
    return {
      search,
      getAssignedUserData,
      assignedUserData,
      handleEdit,
      handleDelete,
      Edit,
      Delete,
      goBack() {
        router.go(-1)
      }
    };
  }
}

</script>
<style scoped>

</style>
