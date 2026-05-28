<template>
  <el-page-header @back="goBack">
    <template #content>
      <span class="text-large font-600 mr-3"> 查看学生班级成绩排名(必)(绿色标记) </span>
    </template>
  </el-page-header>
  <br/>
  <el-table :data="stuGradeList" style="width: 100%" height="400">
    <el-table-column label="序号" type="index" width="60" align="center"/>
    <el-table-column label="学号" prop="stuCode" align="center" width="120">
      <template v-slot="scope">
        <span :style="{'background-color':scope.row.stuCode==route.params.ccd? '#11E041FF':'#ffffff'}"> {{
            scope.row.stuCode || '- -'
          }}</span>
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
    <el-table-column fixed="right" width="130">
      <template #header>
        <el-input v-model="search" size="small" placeholder="输入姓名以查询"/>
      </template>
    </el-table-column>
  </el-table>
</template>
<script lang="ts">

import {ElMessage, ElPageHeader} from "element-plus";
import {useRouter} from "vue-router";
import {useRoute} from "vue-router";
import {computed, onMounted, ref, getCurrentInstance} from "vue";
import {ElLoading} from 'element-plus'
export default {
  name: "personal_view_ranking",
  components: {ElPageHeader},
  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const router = useRouter()
    const route = useRoute()
    const search = ref('')
    const Columns = ref([])
    const tableData = ref([])
    const stuGradeList = computed(() =>
        tableData.value.filter((item: any) => !search.value ||
            item.stuName.toLowerCase().includes(search.value.toLowerCase())
        ))


    const getFirRequestInfo = () => {
      const loading = ElLoading.service({
        lock: true,
        text: '数据加载ing',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      //获取表头数据
      proxy.$axios({

        url: '/api/api/s/stu/classCurriculum/queryClassCurriculum',
        method: 'post',
        data: {
          acspclcode: String(route.params.ccd).substring(0,9)
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: "成功获取该班级的课程信息数据！",
            type: 'success'
          })
          Columns.value = res.data.data
        } else {
          ElMessage({
            message: res.data.msg,
            type: 'error'
          })
        }
      })
//获取表数据
      proxy.$axios({
        url: '/api/api/s/stu/stuGrade/getProfessionalCourseGrades',
        method: 'post',
        data: {
          classCode: String(route.params.ccd).substring(0,9)
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: "成功获取该班级的科目成绩数据！",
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
      getFirRequestInfo()
    })

    return {
      router,
      route,
      search,
      Columns,
      tableData,
      stuGradeList,
      getFirRequestInfo,
      goBack() {
        router.go(-1)
      }
    }
  }
}
</script>
<style scoped>

</style>
