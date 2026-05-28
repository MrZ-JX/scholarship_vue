<template>
  <br/>
  <el-table :show-overflow-tooltip="true" :data="applyForList" style="width: 100%" height="400">
    <el-table-column label="序号" type="index" width="60" align="center"/>
    <el-table-column label="编号" prop="id" v-if="false" width="80">
      <template v-slot="scope">
          <span>{{ (scope.row.id || '- -') }}
          </span>
      </template>
    </el-table-column>
    <el-table-column label="学号" prop="afUser" width="140" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.afUser || '- -') }}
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
        <span>{{ (scope.row.afName || '- -') }}</span>
      </template>
    </el-table-column>

    <el-table-column label="申请日期" prop="afDate" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.afDate || '- -') }}
          </span>
      </template>
    </el-table-column>
    <el-table-column fixed="right" width="260" label="操作" align="center">
      <template #header>
        <el-input v-model="search" size="small" placeholder="输入申请名称以查询"/>
      </template>
      <template v-slot="scope">

        <el-button
            size="small"
            type="primary"
            @click="handleQuery(scope.row.id)"
            :icon="Share"
        >申请进度
        </el-button>
        <el-button size="small" :icon="Edit" @click="handleApplyForDetail(scope.row.afid)"
        >申请详情
        </el-button
        >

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
  name: "my_apply_for",
  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const router = useRouter()
    const search = ref('')
    const tableData = ref([])

    let stuCode = cookies.get('stuCode');
    const applyForList = computed(() =>
        tableData.value.filter((item: any) => !search.value ||
            item.afName.toLowerCase().includes(search.value.toLowerCase())
        ))

    const getApplyForList = () => {
      const loading = ElLoading.service({
        lock: true,
        text: '数据加载ing',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      proxy.$axios({
        url: '/api/api/s/scholarship/applicationRecord/selectApplicationRecordByStuId',
        method: 'post',
        data: {
          stuName: stuCode
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: "成功获取申请列表数据！",
            type: 'success'
          })
          tableData.value = res.data.data

        } else {
          ElMessage({
            message: "获取申请列表数据失败！",
            type: 'error'
          })
        }
      }).finally(() => {
        setTimeout(() => {
          loading.close()
        }, 200)
      })
    }
    const handleQuery = (id: any) => {
      router.push({
        name: 'scheduleView',
        params: {
          id: id
        }
      })
    }
    onMounted(() => {
      getApplyForList()
    })
    const handleApplyForDetail = (id: any) => {
      router.push({
        name: 'myApplyForDetail',
        params: {
          id: id
        }
      })
    }
    return {
      search,
      getApplyForList,
      applyForList,
      handleQuery,
      Edit,
      Delete,
      Share,
      handleApplyForDetail,

      stuCode
    }
  }
})
</script>
<style scoped>

</style>
