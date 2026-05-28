<template>
  <br/>
  <el-table :show-overflow-tooltip="true" :data="academyNeedVerifyData" style="width: 100%" height="400px">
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
            v-if="scope.row.schedule == 3"
            size="small"
            type="primary"
            @click="handleQuery(scope.row.afid, scope.row.id, scope.row.user)"
            :icon="Share"
        >前往审核
        </el-button>
        <el-button
            v-if="scope.row.schedule == 4"
            size="small"
            type="success"
            @click="handleQuery1(scope.row.afid, scope.row.id, scope.row.user)"
            :icon="Share"
        >查看详情
        </el-button>
        <el-button
            v-if="scope.row.schedule == 2"
            size="small"
            type="danger"
            :icon="Share"
        >学院未审核
        </el-button>
        <el-button
            v-if="scope.row.schedule == 1"
            size="small"
            type="danger"
            :icon="Share"
        >班主任未审核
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
    const academyNeedVerifyData = computed(() =>
        tableData.value.filter((item: any) => !search.value ||
            item.afname.toLowerCase().includes(search.value.toLowerCase())
        ))

    // 获取需要学院审核的数据
    const getAcademyNeedVerifyData = () => {
      // 创建loading实例
      const loading = ElLoading.service({
        lock: true,
        text: '核心数据加载ing',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      // 调用axios方法发送请求
      proxy.$axios({
        url: '/api/api/s/scholarship/applicationRecord/selectByVerifyAffairsOffice',
        method: 'post',
        data: {}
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
            message: "获取需要审核列表数据失败！",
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

    const handleQuery = (afid: any, vid: any, uid: any) => {
      cookies.set("uid", uid)
      cookies.set("afidv", afid)
      cookies.set("vid", vid)
      router.push({
        name: 'affairsOfficeVerify',
        params: {
          afid: afid,
          vid: vid,
          uid: uid
        }
      })
    }

    const handleQuery1 = (afid: any, vid: any, uid: any) => {
      cookies.set("uid", uid)
      cookies.set("afidv", afid)
      cookies.set("vid", vid)
      router.push({
        name: 'affairsOfficeVerify',
        params: {
          afid: afid,
          vid: vid,
          uid: uid
        }
      })
    }
    // 在组件挂载时调用回调函数
    onMounted(() => {
      // 调用getTeacherNeedVerifyData函数获取教师需要验证的数据
      getAcademyNeedVerifyData()
    })

    return {
      search,
      academyNeedVerifyData,
      tableData,
      getAcademyNeedVerifyData,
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
