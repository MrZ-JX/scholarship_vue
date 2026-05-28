<template>
  <div style="float: right" class="mr-3">
    <el-select placeholder="请选择班级" v-model="selectedOption" class="form-control"
               @change="handleSelectionChange($event)">

      <el-option v-for="option in options" :value="option.acspclcode" :key="option.gradeClass">
        {{ option.gradeClass }}
      </el-option>
    </el-select>
  </div>
  <br/>
  <br/>
  <el-table :show-overflow-tooltip="true" :data="classCurriculumList" style="width: 100%" height="400px">
    <el-table-column label="序号" type="index" width="60" align="center"/>
    <el-table-column label="班级编号" prop="acspclcode" width="180" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.acspclcode || '- -') }}
          </span>
      </template>
    </el-table-column>

    <el-table-column label="班级名称" prop="gradeClass" width="180" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.gradeClass || '- -') }}
          </span>
      </template>
    </el-table-column>
    <el-table-column label="课程编号" prop="courses_id" width="180" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.coursesId || '- -') }}
          </span>
      </template>
    </el-table-column>

    <el-table-column label="课程名称" prop="coursesName" align="center">
      <template v-slot="scope">
        <span>{{ (scope.row.coursesName || '- -') }}</span>
      </template>
    </el-table-column>

    <el-table-column fixed="right" width="150" label="操作" align="center">
      <template #header>
        <el-input v-model="search" size="small" placeholder="输入课程名称以查询"/>
      </template>
      <template v-slot="scope">


      </template>
    </el-table-column>
  </el-table>
  <el-pagination
      background
      layout="prev, pager, next ,total,sizes"
      @current-change="handleCurrentChange"
      :current-page="currentPage" :page-sizes="[10, 15, 20, 25]" :page-size="pageSize"
      :total="totalItems"
      @size-change="handleSizeChange"/>
</template>
<script lang="ts">
import {useRouter} from "vue-router";
import {Delete, Edit, Search, Share} from '@element-plus/icons-vue'
import {ref, getCurrentInstance, onMounted, computed} from 'vue'
import {ElMessage, ElMessageBox} from 'element-plus'
import {ElLoading} from 'element-plus'
import {useCookies} from "vue3-cookies";

export default {
  name: "class_curriculum_list",
  components: {
    Delete,
    Edit,
    Search,
    Share

  },
  setup() {

// @ts-ignore
    const {proxy} = getCurrentInstance()
    const router = useRouter()
    const {cookies} = useCookies();
    const selectOptions = ref([])
    const options = ref([])
    const selectedOption = ref('')
    const search = ref('')
    const tableData = ref([])
    const currentPage = ref(1);
    const pageSize = ref(10);
    const totalItems = computed(() => tableData.value.length);
    const classCurriculumList = computed(() => {
      // 1. Calculate start and end
      const start = (currentPage.value - 1) * pageSize.value
      const end = start + pageSize.value

      // 2. Filter data if search value is present
      const filteredData = search.value
          ? tableData.value.filter((item: any) => item.coursesName.toLowerCase().includes(search.value.toLowerCase()))
          : tableData.value

      // 3. Return sliced data based on start and end
      return filteredData.slice(start, end)
    })

    const handleCurrentChange = (newPage: number) => {
      currentPage.value = newPage;
    };
    const
        upstugrade = () => {
          router.push('/classCurriculumUploaded')
        }
    const handleSizeChange = (newSize: number) => {
      pageSize.value = newSize;
    };
    const getClassCurriculumList = () => {
      const loading = ElLoading.service({
        lock: true,
        text: '数据加载ing',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      proxy.$axios({
        url: '/api/api/s/stu/classCurriculum/queryClassCurriculum',
        method: 'post',
        data: {
          acspclcode: cookies.get('stuCode')
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: "成功获取系统班级对应专业课！",
            type: 'success'
          })
          tableData.value = res.data.data
        } else {
          ElMessage({
            message: res.data.msg + "当前登录账户未分配对应班级信息，可在本页查看其他班级课程信息",
            type: 'warning'
          })
        }
      }).finally(() => {
        setTimeout(() => {
          loading.close()
        }, 2000)
      })
    }

    const getSelectList = () => {
      const loading = ElLoading.service({
        lock: true,
        text: '数据加载ing',
        background: 'rgba(0, 0, 0, 0.5)',
      })
      proxy.$axios({
        url: '/api/api/s/stu/acspgrclInfo/queryAcspgrclInfo',
        method: 'get',
        data: {}
      }).then((res: any) => {
        if (res.data.code == 1000) {
          proxy.$message({
            message: "成功获取系统录入的班级信息！",
            type: 'success'
          })
          options.value = res.data.data

        } else {
          proxy.$message({
            message: "获取系统录入的班级信息失败：" + res.data.msg,
            type: 'error'
          })
        }
      }).finally(() => {
        setTimeout(() => {
          loading.close()
        }, 500)
      })
    }
    //根据选择获取相应班级学生信息
    const handleSelectionChange = (event: any) => {
      const loading = ElLoading.service({
        lock: true,
        text: '数据加载ing',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      const selectedValue = event;
      console.log(selectedValue)
      proxy.$axios({
        url: '/api/api/s/stu/classCurriculum/queryClassCurriculum',
        method: 'post',
        data: {
          acspclcode: selectedValue
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: "根据选择成功获取班级对应专业课信息！",
            type: 'success'
          })
          tableData.value = res.data.data

        } else {
          ElMessage({
            message: "根据选择获取班级对应专业课信息失败>>>" + res.data.msg,
            type: 'warning'
          })
        }
      }).finally(() => {
        setTimeout(() => {
          loading.close()
        }, 500)
      })

    }
    onMounted(() => {
      getClassCurriculumList()
      getSelectList()
    })
    return {
      search,
      tableData,
      currentPage,
      pageSize,
      totalItems,
      classCurriculumList,
      handleCurrentChange,
      handleSizeChange,
      getClassCurriculumList,
      getSelectList,
      upstugrade,
      selectOptions,
      options,
      selectedOption,
      handleSelectionChange
    }

  }

}

</script>
<style scoped>

</style>
