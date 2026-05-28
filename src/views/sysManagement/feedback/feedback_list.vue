<template>
  <br/>
  <el-table :show-overflow-tooltip="true" :data="feedBackList" style="width: 100%" height="400px">
    <el-table-column label="序号" type="index" width="60" align="center"/>
    <el-table-column label="编号" prop="id" v-if="false" width="80">
      <template v-slot="scope">
          <span>{{ (scope.row.id || '- -') }}
          </span>
      </template>
    </el-table-column>

    <el-table-column label="反馈内容" prop="re" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.re || '- -') }}
          </span>
      </template>
    </el-table-column>

    <el-table-column label="反馈人" prop="cue" width="120" align="center">
      <template v-slot="scope">
        <span>{{ (scope.row.cue || '- -') }}</span>
      </template>
    </el-table-column>

    <el-table-column label="反馈时间" prop="ctm" width="150" align="center">
      <template v-slot="scope">
        <span>{{ (scope.row.ctm || '- -') }}</span>
      </template>
    </el-table-column>
    <el-table-column fixed="right" width="150" label="操作" align="center">
      <template #header>
        <el-input v-model="search" size="small" placeholder="输入反馈人以查询"/>
      </template>

    </el-table-column>

  </el-table>
  <el-pagination
      background
      layout="prev, pager, next ,total,sizes"
      @size-change="handleSizeChange" @current-change="handleCurrentChange"
      :current-page="currentPage" :page-sizes="[10, 15, 20, 25]" :page-size="pageSize" :total="totalItems">
  </el-pagination>

</template>
<script lang="ts">
import {Delete, Share} from '@element-plus/icons-vue'
import {ElMessage, ElMessageBox} from "element-plus";
import {useRouter} from "vue-router";
import {ref, defineComponent, getCurrentInstance, onMounted, computed} from 'vue'
import {ElLoading} from 'element-plus'
export default defineComponent({
  name: "feedback_list",
  setup() {
    //@ts-ignore
    const {proxy} = getCurrentInstance()
    const router = useRouter()
    const search = ref('')
    const tableData = ref([])
    const currentPage = ref(1);
    const pageSize = ref(10);
    const totalItems = computed(() => tableData.value.length);
    const feedBackList = computed(() => {
      // 1. Calculate start and end
      const start = (currentPage.value - 1) * pageSize.value
      const end = start + pageSize.value

      // 2. Filter data if search value is present
      const filteredData = search.value
          ? tableData.value.filter((item: any) => item.cue.toLowerCase().includes(search.value.toLowerCase()))
          : tableData.value

      // 3. Return sliced data based on start and end
      return filteredData.slice(start, end)

    })

    const handleCurrentChange = (newPage: number) => {
      currentPage.value = newPage;
    };

    const handleSizeChange = (newSize: number) => {
      pageSize.value = newSize;
    };

    const getFeedBackList = () => {
      const loading = ElLoading.service({
        lock: true,
        text: '数据加载ing',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      proxy.$axios({
        url: '/api/api/s/sys/feedback/selectAllFeedback',
        method: 'get',
        data: {}
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage
          ({
            message: "获取反馈列表成功",
            type: 'success'
          })
          tableData.value = res.data.data
        } else {
          ElMessage
          ({
            type: 'error',
            message: "获取反馈列表失败" + res.data.msg
          })
        }
      }).finally(() => {
        setTimeout(() => {
          loading.close()
        }, 200)
      })
    }
    onMounted(
        () => {
          getFeedBackList()
        }
    )

    return {
      feedBackList,
      router,
      getFeedBackList,
      tableData,
      search,
      Delete,
      Share,
      handleCurrentChange,
      handleSizeChange,
      totalItems,
      currentPage,
      pageSize,
    }
  },
})
</script>
<style scoped>

</style>
