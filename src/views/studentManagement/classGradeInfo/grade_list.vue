<template>
  <el-tooltip content="选择文件以上传" effect="customized">
    <el-button @click="upstugrade">导入学生成绩</el-button>
  </el-tooltip>
  <div style="float: right" class="mr-3">
    <el-select placeholder="请选择年级" v-model="selectedOption" class="form-control"
               @change="handleSelectionChange($event)">
      <el-option v-for="option in options" :value="option.acspclcode" :key="option.acspclcode">
        {{ option.gradeClass }}
      </el-option>
    </el-select>
  </div>

  <el-table :data="stuGradeList" style="width: 100%" height="400px">
    <el-table-column label="序号" type="index" width="60" align="center"/>

    <el-table-column label="学号" width="120" prop="stuCode" align="center">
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
    <!--固定列-->
    <el-table-column label="必修课总分" prop="专业课总分" width="120px" align="center">
      <template v-slot="scope">
        <span> {{ scope.row.专业课总分 || '- -' }}</span>
      </template>
    </el-table-column>

    <el-table-column label="必修课平均分" fixed="right" prop="平均分" align="center">
      <template v-slot="scope">
        <span> {{ scope.row.平均分 || '- -' }}</span>
      </template>
    </el-table-column>
    <el-table-column fixed="right" width="180">
      <template #header>
        <el-input v-model="search" size="small" placeholder="输入姓名以查询"/>
      </template>
      <template v-slot="scope">
        <!--        <el-button-->
        <!--            size="small"-->
        <!--            type="primary"-->
        <!--            @click="handlequery(scope.row.stuCode)"-->
        <!--            :icon="Share"-->
        <!--        >详情-->
        <!--        </el-button>-->
        <!--        <el-button
                    size="small"
                    @click="handleEdit(scope.$index, scope.row)"
                    :icon="Edit"
                >编辑
                </el-button>-->
        <el-button
            size="small"
            type="danger"
            @click="handleDelete(scope.$index, scope.row)"
            :icon="Delete"
        >删除
        </el-button>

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
import {Delete, Edit, Search, Share, Upload} from '@element-plus/icons-vue'
import {ref, getCurrentInstance, onMounted, computed} from 'vue'
import {useCookies} from "vue3-cookies";
import {ElMessage, ElMessageBox} from "element-plus";
import {ElLoading} from 'element-plus'

export default {
  components: {
    Delete,
    Edit,
    Search,
    Share,
    Upload
  }, data() {

    return {
      options: [],
      Share,
      Edit,
      Delete,
      Upload,
      search: '',
      selectOptions: [],
      selectedOption: '',
    }
  },

  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const router = useRouter()
    const selectOptions = ref([])
    const options = ref([])
    const search = ref('')
    const Columns = ref([])
    const tableData = ref([])
    const currentPage = ref(1);
    const pageSize = ref(15);
    const totalItems = computed(() => tableData.value.length);
    // const stuGradeList = computed(() =>
    //     tableData.value.filter((item: any) => !search.value ||
    //         item.stuName.toLowerCase().includes(search.value.toLowerCase())
    //     ))

    const stuGradeList = computed(() => {
      // 1. Calculate start and end
      const start = (currentPage.value - 1) * pageSize.value
      const end = start + pageSize.value

      // 2. Filter data if search value is present
      const filteredData = search.value
          ? tableData.value.filter((item: any) => item.stuName.toLowerCase().includes(search.value.toLowerCase()))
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
    const
        upstugrade = () => {
          router.push('/upClassGrade')
        }
    const getSelectList = () => {
      proxy.$axios({
        url: '/api/api/s/stu/acspgrclInfo/queryAcspgrclInfo',
        method: 'get',
        data: {}
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: '成功获取系统录入的班级信息！！',
            type: 'success'
          })
          options.value = res.data.data

        } else {
          ElMessage({
            message: '获取系统录入的班级信息失败！！',
            type: 'error'
          })
        }
      })
    }

    //查看学生详情信息
    const handlequery = (stuCode: string) => {
      router.push({
        name: 'stuDetailInfo',
        params: {
          stuCode: stuCode,
          dw: "gl"
        }
      })
    }
    const handleEdit = (index: number, row: any) => {
      router.push({
        name: 'classGradeInfoEdit',
        params: {
          stuId: row.stuCode
        }
      })
    }
    const handleDelete = (index: number, row: any) => {
      ElMessageBox.confirm(
          '该操作会删除该同学的所有成绩信息. 确认是否删除?',
          '平台提示：',
          {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
          }
      )
          .then(() => {
            proxy.$message({
              message: '删除功能开发中，敬请期待！',
              type: 'info'
            })
            // proxy.$axios({
            //   url: '',
            //   method: 'post',
            //   data: {
            //
            //   }
            // }).then((res: any) => {
            //   if (res.data.code == 1000) {
            //     proxy.$message({
            //       message: "删除成功！",
            //       type: 'success'
            //     })
            //   getFirRequestInfo()
            //   }
            // })
          })
          .catch(() => {
            ElMessage({
              type: 'info',
              message: '取消删除',
            })
          })


    }

    const getFirRequestInfo = () => {
      const loading = ElLoading.service({
        lock: true,
        text: '数据加载ing',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      let accode = ''
      if (accode === '') {
        accode = '382413202'
      }
      //获取表头数据
      proxy.$axios({
        url: '/api/api/s/stu/classCurriculum/queryClassCurriculum',
        method: 'post',
        data: {
          acspclcode: accode
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: '成功获取该班级的课程信息数据！！',
            type: 'success'
          })
          Columns.value = res.data.data
        } else {
          ElMessage({
            message: '获取该班级的课程信息数据失败！！',
            type: 'error'
          })
        }
      })
//获取表数据
      proxy.$axios({
        url: '/api/api/s/stu/stuGrade/getProfessionalCourseGrades',
        method: 'post',
        data: {
          classCode: accode
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: '成功获取该班级的科目成绩数据！！',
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

    const handleSelectionChange = (event: any) => {
      const loading = ElLoading.service({
        lock: true,
        text: '数据加载ing',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      const selectedValue = event;
      //获取表头数据
      proxy.$axios({
        url: '/api/api/s/stu/classCurriculum/queryClassCurriculum',
        method: 'post',
        data: {
          acspclcode: selectedValue
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: "根据选择成功获取该班级的课程信息数据！",
            type: 'success'
          })

          Columns.value = res.data.data
        } else {
          ElMessage({
            message: '根据选择成功获取该班级的课程信息数据失败！！',
            type: 'error'
          })
        }
      })
//获取表数据
      proxy.$axios({
        url: '/api/api/s/stu/stuGrade/getProfessionalCourseGrades',
        method: 'post',
        data: {
          classCode: selectedValue
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: "根据选择成功获取该班级的科目成绩数据！",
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

    onMounted(() => {
      getSelectList()
      getFirRequestInfo()
    })

    return {
      selectOptions,
      search,
      upstugrade,
      getSelectList,
      options,
      handleSelectionChange,
      Columns,
      tableData,
      getFirRequestInfo,
      handlequery,
      stuGradeList,
      handleEdit,
      handleDelete,
      handleCurrentChange,
      handleSizeChange,
      totalItems,
      currentPage,
      pageSize,

    }

  },


}


</script>

<style>
body {
  margin: 0;
}

.example-showcase .el-loading-mask {
  z-index: 9;
}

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
