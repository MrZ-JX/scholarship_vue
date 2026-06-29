<template>
  <el-tooltip content="选择文件以上传" effect="customized">
    <el-button round @click="updateStudentInfo">导入学生信息</el-button>
  </el-tooltip>

  <div style="float: right" class="mr-3">
    <el-select placeholder="默认查询-点击可选择其他班级" v-model="selectedOption" class="form-control"
               @change="handleSelectionChange($event)">

      <el-option v-for="option in options" :value="option.acspclcode" :key="option.gradeClass">
        {{ option.gradeClass }}
      </el-option>
    </el-select>
  </div>

  <el-table style="width: 100%" :show-overflow-tooltip="true" height="400px" :data="stuDataList">
    <el-table-column label="序号" type="index" width="60" align="center"/>
    <el-table-column label="院系" prop="academy" align="center">
      <template v-slot="scope">
        <span> {{ scope.row.academy || '- -' }}</span>
      </template>
    </el-table-column>
    <el-table-column label="专业" prop="speciality" align="center">
      <template v-slot="scope">
        <span> {{ scope.row.speciality || '- -' }}</span>
      </template>
    </el-table-column>
    <el-table-column label="班级" prop="gradeClass" align="center">
      <template v-slot="scope">
        <span> {{ scope.row.gradeClass || '- -' }}</span>
      </template>
    </el-table-column>
    <el-table-column label="学号" prop="stuCode" align="center">
      <template v-slot="scope">
        <span>{{ scope.row.stuCode || '- -' }}</span>
      </template>
    </el-table-column>
    <el-table-column label="姓名" prop="stuName" align="center">
      <template v-slot="scope">
        <span>{{ scope.row.stuName || '- -' }}</span>

      </template>
    </el-table-column>
    <el-table-column label="身份证号" prop="stuUid" align="center">
      <template v-slot="scope">
        <span>{{ scope.row.stuUid || '- -' }}</span>
      </template>
    </el-table-column>
    <el-table-column label="性别" prop="stuSex" align="center">
      <template v-slot="scope">
        <span>{{ scope.row.stuSex || '- -' }}</span>
      </template>
    </el-table-column>
    <el-table-column label="联系电话" prop="phone" align="center">
      <template v-slot="scope">
        <span>{{ scope.row.phone || '- -' }}</span>
      </template>
    </el-table-column>

    <el-table-column fixed="right" width="250px" align="center">
      <template #header>
        <el-input v-model="search" size="small" placeholder="输入姓名以查询"/>
      </template>
      <template v-slot="scope">
        <el-button
            size="small"
            type="primary"
            round
            @click="handleQuery(scope.row.stuCode)"
            :icon="Share"
        >详情
        </el-button>


        <el-button
            size="small"
            round
            @click="handleEdit(scope.row.stuCode)"
            :icon="Edit"
        >编辑
        </el-button>

        <el-button
            size="small"
            type="danger"
            round
            @click="handleDelete(scope.row.stuCode)"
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
import {computed, ref, toRefs, reactive, getCurrentInstance, onMounted} from 'vue'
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
    const tableData = ref([])
    const selectedOption = ref('')
    const currentPage = ref(1);
    const pageSize = ref(15);
    const totalItems = computed(() => tableData.value.length);

    const stuDataList = computed(() => {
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
        updateStudentInfo = () => {
          router.push('/upClassInfo')
        }
//获取下拉框option的内容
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
    //获取全部班级学生信息
    const getStuInfo = () => {
      const loading = ElLoading.service({
        lock: true,
        text: '数据加载ing',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      proxy.$axios({
        url: '/api/api/s/stu/stuInfo/studentOfficeSelectStu',
        method: 'post',
        data: {
          classCode: ''
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: "成功获取系统录入班级的学生信息！",
            type: 'success'
          })

          tableData.value = res.data.data
        } else {
          ElMessage({
            message: "获取系统录入班级的学生信息失败：" + res.data.msg,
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
        url: '/api/api/s/stu/stuInfo/studentOfficeSelectStu',
        method: 'post',
        data: {
          classCode: selectedValue
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: "根据选择成功获取班级学生信息！",
            type: 'success'
          })
          tableData.value = res.data.data

        } else {
          ElMessage({
            message: "根据选择获取班级学生信息失败>>>" + res.data.msg,
            type: 'warning'
          })
        }
      }).finally(() => {
        setTimeout(() => {
          loading.close()
        }, 500)
      })

    }
    //查看学生详情信息
    const handleQuery = (stuCode: string) => {
      router.push({
        name: 'stuDetailInfo',
        params: {
          stuCode: stuCode,
        }
      })
    }
    const handleEdit = (stuCode: string) => {
      router.push({
        name: 'classStudentInfoEdit',
        params: {
          stuId: stuCode,
          dw: "sl"
        }
      })
    }
    const handleDelete = (stuCode: string) => {
      ElMessageBox.confirm(
          '该操作会删除该学生信息. 是否确认删除?',
          '平台提示：',
          {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
          }
      )
          .then(() => {
            proxy.$axios({
              url: '/api/api/s/stu/stuInfo/deleteStuInfo',
              method: 'post',
              data: {
                stuCode: stuCode
              }
            }).then((res: any) => {
              if (res.data.code == 1000) {
                ElMessage({
                  type: 'success',
                  message: '删除成功',
                })
                getStuInfo()
              }
            })
          })
          .catch(() => {
            ElMessage({
              type: 'info',
              message: '取消删除',
            })
          })
    }

//打开页面自动调用
    onMounted(() => {
      getSelectList(),
          getStuInfo()

    })


    return {
      selectOptions,
      search,
      updateStudentInfo,
      getSelectList,
      options,
      getStuInfo,
      handleSelectionChange,
      stuDataList,
      selectedOption,
      handleQuery,
      handleEdit,
      handleDelete,
      handleCurrentChange,
      handleSizeChange,
      totalItems,
      tableData,
      currentPage,
      pageSize,


    }

  }
  ,

  methods: {}


}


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
.mr-3{
  width: 20%; 
}
</style>
