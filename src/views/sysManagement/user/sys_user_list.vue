<template>
  <el-watermark content="⚠系统用户信息 请谨慎处理">
    <el-tooltip content="点击添加用户信息" effect="customized">
      <el-button @click="addUserInfo">添加用户</el-button>
    </el-tooltip>
    <el-tooltip content="将学生信息导入用户信息以使其登录系统" effect="customized">
      <el-button @click="importUserInfo">一键导入</el-button>
    </el-tooltip>
    <br />
    <br />
    <el-table style="width: 100%" :show-overflow-tooltip="true" :data="sysUserData" height="400px">
      <el-table-column label="序号" type="index" width="80" align="center" />
      <el-table-column label="编号" prop="id" v-if="false" align="center">
        <template v-slot="scope">
          <span>{{ (scope.row.userId || '- -') }}
          </span>
        </template>
      </el-table-column>
      <el-table-column label="姓名" prop="name" align="center">
        <template v-slot="scope">
          <span>{{ scope.row.userName || '- -' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="用户名" prop="loginname" align="center">
        <template v-slot="scope">
          <span>{{ (scope.row.loginName || '- -') }}
          </span>
        </template>
      </el-table-column>
      <el-table-column fixed="right" width="180px" label="操作" align="center">
        <template #header>
          <el-input v-model="search" size="small" placeholder="输入姓名以查询" />
        </template>
        <template v-slot="scope">
          <el-button size="small" @click="handleEdit(scope.row.loginName)" ElMessage :icon="Edit">编辑
          </el-button>

          <el-button size="small" type="danger" @click="handleDelete(scope.row.loginName)" :icon="Delete">删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination background layout="prev, pager, next ,total,sizes" @current-change="handleCurrentChange"
      :current-page="currentPage" :page-sizes="[8, 16, 24, 32]" :page-size="pageSize" :total="totalItems"
      @size-change="handleSizeChange" />
  </el-watermark>
</template>

<script lang="ts">
import { useRouter } from "vue-router";
import { Delete, Edit, Search, Share, Upload } from '@element-plus/icons-vue'
import { ref, getCurrentInstance, onMounted, computed, reactive, nextTick, defineComponent } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ElLoading } from 'element-plus'
import { useCookies } from "vue3-cookies";
export default defineComponent({
  emits: ['myEvent'],
  components: {
    Delete,
    Edit,
    Search,
    Share,
    Upload,


  },
  setup() {
    // @ts-ignore
    const { proxy } = getCurrentInstance()
    const router = useRouter()
    const search = ref('')
    const tableData = ref([])
    const currentPage = ref(1);
    const pageSize = ref(8);
    const totalItems = computed(() => tableData.value.length);

    const { cookies } = useCookies();
  
    const sysUserData = computed(() => {
      // 1. 计算起始和结束位置
      const start = (currentPage.value - 1) * pageSize.value
      const end = start + pageSize.value

      // 2. 如果搜索值存在，则过滤数据
      const filteredData = search.value
        ? tableData.value.filter((item: any) => item.userName.toLowerCase().includes(search.value.toLowerCase()))
        : tableData.value

      // 3. 返回根据起始和结束位置切片后的数据
      return filteredData.slice(start, end)
    })

    const handleCurrentChange = (newPage: number) => {
      currentPage.value = newPage;
    };

    const handleSizeChange = (newSize: number) => {
      pageSize.value = newSize;
    };
  
    // 获取系统用户信息
    const getSysUserData = () => {
      const loading = ElLoading.service({
        lock: true,
        text: '系统核心数据加载ing',  // 加载文本
        background: 'rgba(0, 0, 0, 0.7)',  // 加载背景颜色
      })
      proxy.$axios({
        url: '/api/api/s/sys/user/querySysUser',  // 请求地址
        method: 'get',  // 请求方法
        data: {}  // 请求参数
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: "成功获取系统用户信息！",  // 成功提示消息
            type: 'success'
          })
          tableData.value = res.data.data  // 获取系统用户数据
        } else {
          ElMessage({
            message: res.data.msg,  // 失败提示消息
            type: 'error'
          })
        }
      }).finally(() => {
        setTimeout(() => {
          loading.close()  // 关闭加载动画
        }, 500)
      })
    }

    //跳转置添加系统用户信息页
    const addUserInfo = () => {
      router.push({ path: 'sysUserInfoAdd' })
    }
    //跳转置系统用户编辑页 传递参数用户名
    const handleEdit = (loginName: any) => {
      router.push({ name: 'sysUserInfoEdit', params: { loginName: loginName } })
    }
    //删除系统用户信息
    const handleDelete = (loginName: string) => {


      ElMessageBox.confirm(
        '该操作会删除系统用户信息,请谨慎操作.确认是否删除?',
        '平台提示：',
        {
          confirmButtonText: '确认',
          cancelButtonText: '取消',
          type: 'warning',
        }
      )
        .then(() => {
          proxy.$axios({
            url: '/api/api/s/sys/user/deleteSysUser',
            method: 'post',
            data: {
              loginName: loginName
            }
          }).then((res: any) => {
            if (res.data.code == 1000) {
              ElMessage({
                message: res.data.msg,
                type: 'success'
              })
              getSysUserData()//刷新页面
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

        }
        )
    }
  const importUserInfo = () => {
      const loading = ElLoading.service({
        lock: true,
        text: '系统核心数据操作ing',  // 加载文本
        background: 'rgba(0, 0, 0, 0.7)',  // 加载背景颜色
      })
      proxy.$axios({
        url: '/api/api/s/stu/stuInfo/stuInfoToUserInfo',  // 请求地址
        method: 'get',  // 请求方法
        data: {
          loginName: cookies.get("stuCode")
        }  // 请求参数
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: "成功将学生信息导入用户信息(使其能登录系统)",  // 成功提示消息
            type: 'success'
          })
         
        } else {
          ElMessage({
            message: res.data.msg,  // 失败提示消息
            type: 'error'
          })
        }
      }).finally(() => {
        setTimeout(() => {
          loading.close()  // 关闭加载动画
        }, 500)
      })
    }
      onMounted(() => {
        getSysUserData()
      })
    return {
      search,
      getSysUserData,
      sysUserData,
      addUserInfo,
      importUserInfo,
      handleEdit,
      Edit,
      Delete,
      Upload,
      Share,
      router,
      handleDelete,
      handleCurrentChange,
      handleSizeChange,
      currentPage,
      pageSize,
      ElMessage,
      ElMessageBox,
      Search,
      totalItems,
    }

  }
})


</script>


<style>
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
