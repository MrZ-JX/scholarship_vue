<template>
  <br/>
  <el-table :show-overflow-tooltip="true" :data="evaluateTypeList" style="width: 100%">
    <el-table-column label="序号" type="index" width="60" align="center"/>
    <el-table-column label="编号" prop="id" v-if="false" width="80">
      <template v-slot="scope">
          <span>{{ (scope.row.id || '- -') }}
          </span>
      </template>
    </el-table-column>

    <el-table-column label="类型名称" prop="evaluateType" width="130" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.evaluateType || '- -') }}
          </span>
      </template>
    </el-table-column>

    <el-table-column label="要求平均学分绩点达" prop="averageGpa" width="150" align="center">
      <template v-slot="scope">
        <span>班级前{{ (scope.row.averageGpa || '- -') }}%</span>
      </template>
    </el-table-column>

    <!--    <el-table-column label="综合测评成绩占比" prop="scoreProportion" width="140" align="center">
          <template v-slot="scope">
            <span>建议{{ (scope.row.scoreProportion || '- -') }}%</span>
          </template>
        </el-table-column>

        <el-table-column label="综合测评获奖占比" prop="awardPercentage" width="140" align="center">
          <template v-slot="scope">
            <span>建议{{ (scope.row.awardPercentage || '- -') }}%</span>
          </template>
        </el-table-column>-->
    <el-table-column label="是否要求贫困入库" prop="isPoverty" width="140" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.isPoverty || '- -') }}
          </span>
      </template>
    </el-table-column>
    <el-table-column label="计划名额" prop="peopleNum" width="80" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.peopleNum || '- -') }}
          </span>
      </template>
    </el-table-column>

    <el-table-column label="已分配名额" prop="allocationNum" width="100" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.allocationNum || '- -') }}
          </span>
      </template>
    </el-table-column>

    <el-table-column label="评定说明" prop="remark" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.remark || '- -') }}
          </span>
      </template>
    </el-table-column>

    <el-table-column fixed="right" width="150" label="操作" align="center">
      <template #header>
        <el-input v-model="search" size="small" placeholder="输入类型名以查询"/>
      </template>
      <template v-slot="scope">

        <el-button
            :disabled="scope.row.isPoverty === sisPoverty"
            size="small"
            type="primary"
            @click="handlequery(scope.row.id)"
            :icon="Share"
        >分配详情
        </el-button>

      </template>
    </el-table-column>
  </el-table>

</template>
<script lang="ts">
import {useRouter} from "vue-router";
import {Delete, Edit, Search, Share} from '@element-plus/icons-vue'
import {ref, getCurrentInstance, onMounted, computed} from 'vue'
import {ElMessage, ElMessageBox} from 'element-plus'
import {ElLoading} from 'element-plus'
import {useCookies} from "vue3-cookies";

const {cookies} = useCookies();
export default {
  name: "evaluate_type_view",
  components: {
    Delete,
    Edit,
    Search,
    Share

  },
  data() {
    return {

      search: ref(''),
      tableData: ref([]),
      evaluateTypeList: ref([]),
      Delete,
      Edit,
      Search,
      Share
    }
  },
  setup() {

// @ts-ignore
    const {proxy} = getCurrentInstance()
    const router = useRouter()
    const sisPoverty = ref('')
    const search = ref('')
    const tableData = ref([])
    let code = cookies.get('stuCode');
    const evaluateTypeList = computed(() =>
        tableData.value.filter((item: any) => !search.value ||
            item.evaluateType.toLowerCase().includes(search.value.toLowerCase())
        ))
//获取学生是否贫困入库
    const getStuIsPoverty = () => {
      proxy.$axios({
        url: '/api/api/s/stu/stuInfo/listInfoSelectStu',
        method: 'post',
        data: {
          stuCode: code
        }

      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: "成功获取学生是否贫困入库！",
            type: 'success'
          })
          sisPoverty.value = res.data.data[0].isPoverty
          console.log(sisPoverty.value)
        } else {
          ElMessage({
            message: "获取学生是否贫困入库失败！" + res.data.msg,
            type: 'warning'
          })
        }
      })
    }
    const getEvaluateTypeList = () => {
      const loading = ElLoading.service({
        lock: true,
        text: '数据加载ing',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      proxy.$axios({
        url: '/api/api/s/scholarship/evaluateConfig/queryAllEvaluateConfig',
        method: 'get',
      }).then((res: any) => {
        if (res.data.code == 1000) {

          ElMessage({
            message: "成功获取系统奖学金配置数据！",
            type: 'success'
          })
          tableData.value = res.data.data
        } else {
          ElMessage({
            message: "获取系统奖学金配置数据失败！" + res.data.msg,
            type: 'warning'
          })
        }
      }).finally(() => {
        setTimeout(() => {
          loading.close()
        }, 200)
      })
    }
    const handlequery = (id: number) => {
      router.push({
        name: 'allocationView',
        params: {
          id: id
        }
      })
    }


    onMounted(() => {
      getEvaluateTypeList()
      getStuIsPoverty()
    })
    return {
      search,
      getEvaluateTypeList,
      getStuIsPoverty,
      handlequery,
      Edit,
      Delete,
      Share,
      router,
      evaluateTypeList,
      tableData,

      sisPoverty

    }

  }
}

</script>
<style scoped>

</style>
