<template>
  <el-page-header @back="goBack">
    <template #content>
      <span class="text-large font-600 mr-3"> 班级奖助学金分配指标详情页 </span>
    </template>
  </el-page-header>
  <br/>
  <br/>
  <el-table :show-overflow-tooltip="true" :data="allocationClassData" style="width: 100%" align="center" height="400">
    <el-table-column label="序号" type="index" width="60" align="center"/>
    <el-table-column label="编号" prop="id" v-if="false " align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.id || '- -') }}
          </span>
      </template>
    </el-table-column>

    <el-table-column label="班级编号" prop="accode" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.accode || '- -') }}
          </span>
      </template>
    </el-table-column>

    <el-table-column label="班级名称" prop="gradeClass" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.gradeClass || '- -') }}
          </span>
      </template>
    </el-table-column>

    <el-table-column label="奖助学金编号" prop="schcode" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.schcode || '- -') }}
          </span>
      </template>
    </el-table-column>

    <el-table-column label="奖助学金名称" prop="evType" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.evType || '- -') }}
          </span>
      </template>
    </el-table-column>

    <el-table-column label="分配名额指标" prop="allnum" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.allnum || '- -') }}
          </span>
      </template>
    </el-table-column>


    <el-table-column fixed="right" label="操作" align="center" width="150">
      <template #header>
        <el-input v-model="search" size="small" placeholder="输入班级名称以查询"/>
      </template>

    </el-table-column>
  </el-table>

</template>
<script lang="ts">
import {ElMessage, ElMessageBox, ElPageHeader} from "element-plus";
import {Delete, Edit, Share} from '@element-plus/icons-vue'
import {useRouter} from "vue-router";
import {useRoute} from "vue-router";
import {defineComponent, ref, getCurrentInstance, onMounted, computed} from 'vue'
import {ElLoading} from 'element-plus'

export default defineComponent({
  name: "allocation_view",
  components: {ElPageHeader},
  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const router = useRouter()
    const route = useRoute()
    const search = ref('')
    const tableData = ref([])
    const allocationClassData = computed(() =>
        tableData.value.filter((item: any) => !search.value ||
            item.gradeClass.toLowerCase().includes(search.value.toLowerCase())
        ))

    const getAllocationClassData = () => {
      const loading = ElLoading.service({
        lock: true,
        text: '数据加载ing',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      proxy.$axios({
        url: '/api/api/s/scholarship/scholarshipClass/queryByTypeIdAllocationInfo',
        method: 'post',
        data: {
          scholarshipCode: route.params.id
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: "成功获取班级奖助学金分配指标数据！",
            type: 'success'
          })
          tableData.value = res.data.data
        } else {
          ElMessage({
            message: "获取班级奖助学金分配指标数据失败！" + res.data.msg,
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
      getAllocationClassData()
    })
    return {
      search,
      getAllocationClassData,

      Edit,
      Delete,
      Share,
      router,
      allocationClassData,

      goBack() {
        router.go(-1)
      }
    }

  }

})
</script>
<style scoped>

</style>
