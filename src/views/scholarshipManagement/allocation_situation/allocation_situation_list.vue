<template>
  <el-page-header @back="goBack">
    <template #content>
      <span class="text-large font-600 mr-3"> 班级奖助学金分配指标详情页 </span>
    </template>
  </el-page-header>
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


    <el-table-column fixed="right" width="180" label="操作" align="center">
      <template #header>
        <el-input v-model="search" size="small" placeholder="输入班级名称以查询"/>
      </template>
      <template v-slot="scope">

        <el-button size="small" :icon="Edit" @click="handleEdit(scope.row.schcode,scope.row.accode,scope.row.id)"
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
  <el-button class="mt-4" style="width: 100%" :icon="Share" @click="handleAdd"
  >添加班级奖助学金分配指标详情
  </el-button
  >


</template>
<script lang="ts">
import {ElMessage, ElMessageBox, ElPageHeader} from "element-plus";
import {Delete, Edit, Share} from '@element-plus/icons-vue'
import {useRouter} from "vue-router";
import {useRoute} from "vue-router";
import {defineComponent, ref, getCurrentInstance, onMounted, computed} from 'vue'
import {ElLoading} from 'element-plus'
export default defineComponent({
  name: "Allocation_situation",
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
            message: "未分配班级奖助学金指标数据，可在当前页面进行添加！",
            type: 'warning'
          })
        }

      }).finally(() => {
        setTimeout(() => {
          loading.close()
        }, 200)
      })
    }
    const handleAdd = () => {
      let id = route.params.id
      router.push({
        name: 'allocationCS',
        params: {
          id: id
        }
      })
    }
    const handleEdit = (schcode: string, accode: string, id: string) => {
      router.push({
        name: 'allocationEdit',
        params: {
          schcode: schcode,
          accode: accode,
          id: id
        }
      })
    }
    const handleDelete = (id: string) => {
      ElMessageBox.confirm(
          '该操作会删除班级奖助学金分配指标. 确认是否删除?',
          '平台提示：',
          {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
          }
      )
          .then(() => {
            proxy.$axios({
              url: '/api/api/s/scholarship/scholarshipClass/deleteScholarshipClass',
              method: 'post',
              data: {
                id: id
              }
            }).then((
                    res: any) => {
                  if (res.data.code == 1000) {
                    ElMessage({
                      message: "删除成功！",
                      type: 'success'
                    })
                    getAllocationClassData()//刷新页面
                  } else {
                    ElMessage({
                      message: "删除失败！",
                      type: 'error'
                    })
                  }
                }
            )
          })
          .catch(() => {
            ElMessage({
              type: 'info',
              message: '取消删除',
            })
          })


    }
    onMounted(() => {
      getAllocationClassData()
    })
    return {
      search,
      getAllocationClassData,
      handleAdd,
      handleEdit,
      Edit,
      Delete,
      Share,
      router,
      allocationClassData,
      handleDelete,
      goBack() {
        router.go(-1)
      }
    }

  }

})
</script>
<style scoped>

</style>
