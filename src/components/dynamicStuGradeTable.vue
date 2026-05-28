<template>
  <div style="text-align: center">
    <el-table :data="tableData" v-loading="loading" stripe
              style="width: 100% ;align-content: center;text-align: center">

      <el-table-column label="学号" prop="stuCode" width="120px" align="center">
        <template v-slot="scope">
          <span> {{ scope.row.stuCode || '- -' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="姓名" prop="stuName" align="center">
        <template v-slot="scope">
          <span> {{ scope.row.stuName || '- -' }}</span>
        </template>
      </el-table-column>
      <!-- 动态生成表格列 -->
      <el-table-column v-for="column in Columns" :key="column.coursesName" :label="column.coursesName"
                       :prop="column.coursesName"
                       :show-overflow-tooltip="true" align="center">
      </el-table-column>
      <el-table-column label="学年全科总分" prop="学年全科总分" align="center">
        <template v-slot="scope">
          <span> {{ scope.row.总分 || '- -' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="学年全科平均分" fixed="right" prop="学年全科平均分" align="center">
        <template v-slot="scope">
          <span> {{ scope.row.平均分 || '- -' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" fixed="right" width="150" align="center">
        <template v-slot="scope">
          <el-button
              size="small"
              type="primary"
              @click="handleQuery()"
              :icon="Share"
          >必修课班级排名
          </el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
import {getCurrentInstance, onMounted, ref} from "vue";
import {useRouter} from "vue-router";
import {useCookies} from "vue3-cookies";
import {Delete, Edit, Search, Share, Upload} from '@element-plus/icons-vue'

const {cookies} = useCookies();
export default {
  name: 'DynamicTable',
  components: {
    Delete,
    Edit,
    Search,
    Share,
    Upload,
  },

  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const router = useRouter()
    const tableHeader = ref([])
    const tableData = ref([])
    const isLoading = ref(false)
    const enableRowActions = ref(false)
    const Columns = ref([])
    let code = cookies.get('stuCode');
    const getTableHeader = () => {
      proxy.$axios({
        url: '/api/api/s/stu/stuInfo/queryStuIndividualCourses',
        method: 'post',
        data: {
          stuCode: code
        }
      }).then((res) => {
        if (res.data.code == 1000) {
          Columns.value = res.data.data
        }
      })
    }

    const getTableData = () => {
      proxy.$axios({
        url: '/api/api/s/stu/stuInfo/getStuGradeResult',
        method: 'post',
        data: {
          stuCode: code
        }
      }).then((res) => {
        if (res.data.code == 1000) {
          tableData.value = res.data.data
        }
      })
    }
    const handleQuery = () => {
      router.push({
        name: 'viewRanking',
        params: {
          ccd: code,
        }
      })
    }
    onMounted(() => {
      getTableData()
      getTableHeader()
    })
    return {
      tableHeader,
      tableData,
      getTableData,
      getTableHeader,
      Columns,
      Share,
      handleQuery,

    }

  },
  methods: {
    // 行点击事件
    handleRowClick(row, column, event) {
      // console.log(row)
      // console.log(column)
      // console.log(event)
      // 通知调用父组件的row-click事件
      // row作为参数传递过去
      this.$emit('row-click', row)
    }
  }
}
</script>
