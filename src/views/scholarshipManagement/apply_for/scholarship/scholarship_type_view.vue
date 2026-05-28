<template>
  <br />
  <el-table :show-overflow-tooltip="true" :data="evaluateTypeList" style="width: 100%">
    <el-table-column label="序号" type="index" width="60" align="center" />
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
        <el-input v-model="search" size="small" placeholder="输入类型名以查询" />
      </template>
      <template v-slot="scope">

        <el-button v-if="scope.row.isPoverty === sisPoverty && scope.row.isPoverty === '是'" size="small" type="primary"
          @click="handlequery(scope.row.evaluateType)" :icon="Share">前往申请
        </el-button>
        <el-button v-if="scope.row.isPoverty === '否' && scope.row.isPoverty != sisPoverty" size="small" type="primary"
          @click="handlequery(scope.row.evaluateType)" :icon="Share">前往申请
        </el-button>
        <el-button v-if="scope.row.isPoverty === '否' && scope.row.isPoverty === sisPoverty" size="small" type="primary"
          @click="handlequery(scope.row.evaluateType)" :icon="Share">前往申请
        </el-button>
        <el-button v-if="scope.row.isPoverty === '是' && scope.row.isPoverty != sisPoverty" size="small" type="primary"
          @click="goPreview" :icon="Share">未达要求
        </el-button>
      </template>
    </el-table-column>
  </el-table>
  <el-dialog v-model="dialogVisible" @opened="" title="未达要求说明" width="500" center top="5vh">
    <span>
      该项要求贫困入库，而您不属于贫困入库人员，故不得申请此项，请选择其他类型。
    </span>
    <div class="docWrap">
      <div ref="file"></div>
    </div>
  </el-dialog>
</template>
<script lang="ts">
import { useRouter } from "vue-router";
import { Delete, Edit, Search, Share } from '@element-plus/icons-vue'
import { ref, getCurrentInstance, onMounted, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ElLoading } from 'element-plus'
import { useCookies } from "vue3-cookies";

const { cookies } = useCookies();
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
      sisPoverty: null,

    }
  },
  setup() {

    // @ts-ignore
    const { proxy } = getCurrentInstance()
    const router = useRouter()
    const search = ref('')
    const tableData = ref([])
    const sisPoverty = ref('')
    const dialogVisible = ref(false);
    //获取登录的学生学号
    let code = cookies.get('stuCode');
    const evaluateTypeList = computed(() =>
      tableData.value.filter((item: any) => !search.value ||
        item.evaluateType.toLowerCase().includes(search.value.toLowerCase())
      ))
    const goPreview = () => {
      dialogVisible.value = true;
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
          proxy.$axios({
            url: '/api/api/s/stu/stuInfo/listInfoSelectStu',
            method: 'post',
            // headers: {
            //   'Content-Type': 'application/json',
            //   charset: 'utf-8',
            // },
            data: {
              stuCode: code
            }
          }).then((res: any) => {
            if (res.data.code == 1000) {
              sisPoverty.value = res.data.data[0].isPoverty
              console.log(sisPoverty.value)
            } else {

            }
          })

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
    const handlequery = (evaluateType: string) => {
      router.push({
        name: 'sApplyFor',
        params: {
          applyForName: evaluateType
        }
      })
    }


    onMounted(() => {
      getEvaluateTypeList()
    })
    return {
      search,
      getEvaluateTypeList,

      handlequery,
      Edit,
      Delete,
      Share,
      router,
      evaluateTypeList,
      tableData,
      sisPoverty,
      dialogVisible,
      goPreview,


    }

  }
}

</script>
<style scoped></style>
