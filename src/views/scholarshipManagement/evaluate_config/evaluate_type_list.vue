<template>
  <br/>
  <el-table :show-overflow-tooltip="true" :data="evaluateTypeList" style="width: 100%" height="400px">
    <el-table-column label="序号" type="index" width="60" align="center"/>
    <el-table-column label="编号" prop="id" v-if="false" width="80">
      <template v-slot="scope">
          <span>{{ (scope.row.id || '- -') }}
          </span>
      </template>
    </el-table-column>

    <el-table-column label="类型名称" prop="evaluateType" width="140" align="center">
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

    <el-table-column fixed="right" width="280" label="操作" align="center">
      <template #header>
        <el-input v-model="search" size="small" placeholder="输入奖学金名称以查询"/>
      </template>
      <template v-slot="scope">

        <el-button
            size="small"
            type="primary"
            @click="handlequery(scope.row.id)"
            :icon="Share"
        >分配详情
        </el-button>
        <el-button size="small" :icon="Edit" @click="handleEdit(scope.row.id)"
        >编辑
        </el-button
        >
        <el-button
            size="small"
            type="danger"
            :icon="Delete"
            @click="handleDelete(scope.row.id)"
        >删除
        </el-button
        >
      </template>
    </el-table-column>
  </el-table>
  <el-button class="mt-4" style="width: 100%" :icon="Share" @click="onAddItem"
  >添加评定类型配置
  </el-button
  >
  <el-pagination
      background
      layout="prev, pager, next ,total,sizes"
      @size-change="handleSizeChange" @current-change="handleCurrentChange"
      :current-page="currentPage" :page-sizes="[8, 16, 24, 32]" :page-size="pageSize" :total="totalItems">
  </el-pagination>

</template>
<script lang="ts">

import {useRouter} from "vue-router";
import {Delete, Edit, Search, Share} from '@element-plus/icons-vue'
import {ref, getCurrentInstance, onMounted, computed} from 'vue'
import {ElMessage, ElMessageBox} from 'element-plus'
import {ElLoading} from 'element-plus'
export default {
  components: {
    Delete,
    Edit,
    Search,
    Share

  }, data() {

    return {}
  },
  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const router = useRouter()
    const search = ref('')
    const tableData = ref([])
    const currentPage = ref(1);
    const pageSize = ref(8);
    const totalItems = computed(() => tableData.value.length);
    // const evaluateTypeList = computed(() =>
    //     tableData.value.filter((item: any) => !search.value ||
    //         item.evaluateType.toLowerCase().includes(search.value.toLowerCase())
    //     ))

    const evaluateTypeList = computed(() => {
      const start = (currentPage.value - 1) * pageSize.value
      const end = start + pageSize.value

      const filteredData = search.value
          ? tableData.value.filter((item: any) => item.stuName.toLowerCase().includes(search.value.toLowerCase()))
          : tableData.value

      return filteredData.slice(start, end)
    })
    const handleCurrentChange = (newPage: number) => {
      currentPage.value = newPage;
    };

    const handleSizeChange = (newSize: number) => {
      pageSize.value = newSize;
    };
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
        name: 'allocationList',
        params: {
          id: id
        }
      })
    }
    const onAddItem = () => {
      router.push('/evaluateTypeAdd')
    }
    const handleEdit = (id: number) => {
      router.push({
        name: 'evaluateTypEdit',
        params: {
          id: id
        }
      })
    }
    const handleDelete = (id: number) => {
      ElMessageBox.confirm(
          '该操作会删除评定配置信息. 确认是否删除?',
          '平台提示：',
          {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
          }
      )
          .then(() => {
            proxy.$axios({
              url: '/api/api/s/scholarship/evaluateConfig/deleteEvaluateConfig',
              method: 'post',
              data: {
                id: id
              }
            }).then((res: any) => {
              if (res.data.code == 1000) {
                ElMessage({
                  type: 'success',
                  message: '删除成功',
                })
                getEvaluateTypeList()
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
    onMounted(() => {
      getEvaluateTypeList()
    })
    return {
      search,
      getEvaluateTypeList,
      onAddItem,
      handleEdit,
      handlequery,
      Edit,
      Delete,
      Share,
      router,
      evaluateTypeList,
      handleDelete,
      handleSizeChange,
      handleCurrentChange,
      currentPage,
      pageSize,
      totalItems,
    }

  }
}

</script>
<style scoped>

</style>
