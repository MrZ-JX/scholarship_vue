<template>
  <el-tooltip content="点击添加用户信息" effect="customized">
    <el-button @click="addRoleInfo">添加角色</el-button>
  </el-tooltip>
  <br/>
  <br/>
  <el-table style="width: 100%" :show-overflow-tooltip="true" :data="sysRoleData" height="400px">
    <el-table-column label="序号" type="index" width="60" align="center"/>
    <el-table-column label="编号" prop="id" v-if="false" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.id || '- -') }}
          </span>
      </template>
    </el-table-column>
    <el-table-column label="角色编号" prop="roleId" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.roleId || '- -') }}
          </span>
      </template>
    </el-table-column>
    <el-table-column label="角色名称" prop="roleName" align="center">
      <template v-slot="scope">
        <span>{{ scope.row.roleName || '- -' }}</span>
      </template>
    </el-table-column>

    <el-table-column fixed="right" width="180px" align="center">
      <template #header>
        <el-input v-model="search" size="small" placeholder="输入角色名称以查询"/>
      </template>
      <template v-slot="scope">
        <el-button
            size="small"
            @click="handleEdit(scope.row.roleId,scope.row.roleName,scope.row.id)"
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
import {Delete, Edit, Search, Share, Upload} from '@element-plus/icons-vue'
import {ref, getCurrentInstance, onMounted, computed} from 'vue'
import {useCookies} from "vue3-cookies";
import {ElMessage, ElMessageBox} from 'element-plus'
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
    const sysRoleData = computed(() =>
        tableData.value.filter((item: any) => !search.value ||
            item.roleName.toLowerCase().includes(search.value.toLowerCase())
        ))
    //获取系统角色列表数据
    const getSysRoleData = () => {
      const loading = ElLoading.service({
        lock: true,
        text: '系统核心数据加载ing',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      proxy.$axios({
        url: '/api/api/s/sys/sysRole/querySysRole',
        method: 'get',
        data: {}
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: "成功获取系统角色列表数据",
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
    //跳转置系统角色添加页
    const addRoleInfo = () => {
      router.push('/sysRoleInfoAdd')
    }
    //跳转置系统角色编辑页 携带参数为 角色编号
    const handleEdit = (roleId: string, roleName: string, id: string) => {
      router.push({
        name: 'sysRoleInfoEdit',
        params: {
          roleId: roleId,
          roleName: roleName,
          id: id
        }
      })
    }
    //删除系统角色
    const handleDelete = (id: string) => {


      ElMessageBox.confirm(
          '该操作会删除系统角色信息,请谨慎操作.确认是否删除?',
          '平台提示：',
          {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
          }
      )
          .then(() => {
            proxy.$axios({
              url: '/api/api/s/sys/sysRole/deleteSysRole',
              method: 'post',
              data: {
                id: id
              }
            }).then((res: any) => {
              if (res.data.code == 1000) {
                ElMessage({
                  message: res.data.msg,
                  type: 'success'
                })
                getSysRoleData()
              } else {
                ElMessage({
                  message: res.data.msg,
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
    //页面打开自动获取系统角色列表数据
    onMounted(() => {
      getSysRoleData()
    })
    return {
      search,
      getSysRoleData,
      sysRoleData,
      addRoleInfo,
      handleEdit,
      Edit,
      Delete,
      handleDelete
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
