<template>
  <br/>
  <el-table :show-overflow-tooltip="true" :data="teacherNeedVerifyData" style="width: 100%" height="400px">
    <el-table-column label="序号" type="index" width="60" align="center"/>
    <el-table-column label="编号" prop="id" v-if="false" width="80">
      <template v-slot="scope">
          <span>{{ (scope.row.id || '- -') }}
          </span>
      </template>
    </el-table-column>
    <el-table-column label="学号" prop="afUser" width="140" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.user || '- -') }}
          </span>
      </template>
    </el-table-column>
    <el-table-column label="审核环节" prop="schedule" width="140" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.schedule || '- -') }}
          </span>
      </template>
    </el-table-column>
    <el-table-column label="姓名" prop="sname" width="140" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.sname || '- -') }}
          </span>
      </template>
    </el-table-column>

    <el-table-column label="申请编号" prop="afid" align="center">
      <template v-slot="scope">
        <span>{{ (scope.row.afid || '- -') }}</span>
      </template>
    </el-table-column>

    <el-table-column label="申请名称" prop="afName" align="center">
      <template v-slot="scope">
        <span>{{ (scope.row.afname || '- -') }}</span>
      </template>
    </el-table-column>

    <el-table-column label="申请日期" prop="afDate" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.date || '- -') }}
          </span>
      </template>
    </el-table-column>
    <el-table-column fixed="right" width="150" label="操作" align="center">
      <template #header>
        <el-input v-model="search" size="small" placeholder="输入申请名称以查询"/>
      </template>
      <template v-slot="scope">

        <el-button
            v-if="scope.row.schedule == 1"
            size="small"
            type="primary"
            @click="handleQuery(scope.row.afid, scope.row.id)"
            :icon="Share"
        >前往审核
        </el-button>
        <el-button
            v-if="scope.row.schedule == 2||scope.row.schedule == 3||scope.row.schedule == 4"
            size="small"
            type="success"
            @click="handleQuery1(scope.row.afid, scope.row.id)"
            :icon="Share"
        >查看详情
        </el-button>


      </template>
    </el-table-column>
  </el-table>
</template>
<script lang="ts">
import {useRouter} from "vue-router";
import {Delete, Edit, Search, Share} from '@element-plus/icons-vue'
import {ref, getCurrentInstance, defineComponent, onMounted, computed} from 'vue'
import {ElMessage, ElMessageBox} from 'element-plus'
import {useCookies} from "vue3-cookies";
import {ElLoading} from 'element-plus'

const {cookies} = useCookies();
export default defineComponent({
  name: "teacher_process",
  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const router = useRouter()
    const search = ref('')
    const tableData = ref([])
    const teacherNeedVerifyData = computed(() =>
        tableData.value.filter((item: any) => !search.value ||
            item.afname.toLowerCase().includes(search.value.toLowerCase())
        ))

    // 获取需要教师审核的数据
    const getTeacherNeedVerifyData = () => {
      // 创建loading实例
      const loading = ElLoading.service({
        lock: true,
        text: '核心数据加载ing',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      // 调用axios方法发送请求
      proxy.$axios({
        url: '/api/api/s/scholarship/applicationRecord/selectByVerifyTeacherCode',
        method: 'post',
        data: {
          teacherCode: cookies.get("stuCode")
        }
      }).then((res: any) => {
        // 如果返回code为1000，表示成功获取数据
        if (res.data.code == 1000) {
          ElMessage({
            message: "成功获取需要审核列表数据！",
            type: 'success'
          })
          // 将获取到的数据赋值给tableData
          tableData.value = res.data.data
        } else {
          // 如果返回code非1000，表示获取数据失败
          ElMessage({
            message: "获取需要审核列表数据失败！" + res.data.msg,
            type: 'error'
          })
        }
      }).finally(() => {
        // 延迟500ms后关闭loading实例
        setTimeout(() => {
          loading.close()
        }, 500)
      })
    }

    const handleQuery = (afid: any, vid: any) => {
      router.push({
        name: 'teacherVerify',
        params: {
          afid: afid,
          vid: vid
        }
      })
    }
    const handleQuery1 = (afid: any, vid: any) => {
      router.push({
        name: 'teacherVerifyDetail',
        params: {
          afid: afid,
          vid: vid
        }
      })
    }
    // 在组件挂载时调用回调函数
    onMounted(() => {
      // 调用getTeacherNeedVerifyData函数获取教师需要验证的数据
      getTeacherNeedVerifyData()
    })

    return {
      search,
      getTeacherNeedVerifyData,
      teacherNeedVerifyData,
      handleQuery,
      handleQuery1,
      Edit,
      Delete,
      Share,
    }
  }
})
</script>
<style scoped>

</style>
