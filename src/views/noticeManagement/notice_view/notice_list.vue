<template>
  <el-table :show-overflow-tooltip="true" :data="noticeList" style="width: 100%" height="400px">
    <el-table-column label="序号" type="index" width="60" align="center"/>
    <el-table-column label="编号" prop="id" width="80" v-if="false" align="center">
      <template v-slot="scope">
          <span>{{ (scope.row.id || '- -') }}
          </span>
      </template>
    </el-table-column>
    <el-table-column label="标题" prop="title" width="200" align="center">
      <template v-slot="scope">
        <span> {{ scope.row.title || '- -' }}</span>
      </template>
    </el-table-column>
    <el-table-column label="内容" prop="content" align="center">
      <template v-slot="scope">
        <span> {{ truncateContent(scope.row.content) || '- -' }}</span>
      </template>
    </el-table-column>
    <el-table-column label="部门" prop="department" align="center">
      <template v-slot="scope">
        <span> {{ scope.row.department || '- -' }}</span>
      </template>
    </el-table-column>
    <el-table-column label="时间" prop="time" width="120" align="center">
      <template v-slot="scope">
        <span> {{ scope.row.time || '- -' }}</span>
      </template>
    </el-table-column>
    <el-table-column fixed="right" width="260" align="center">
      <template #header>
        <el-input v-model="search" size="small" placeholder="输入标题以查询"/>
      </template>
      <template v-slot="scope">
        <el-button
            size="small"
            type="primary"
            @click="handleQuery(scope.row.id)"
            :icon="Share"
        >详情
        </el-button>
        <el-button
            size="small"
            @click="handleEdit(scope.row.id)"
            :icon="Edit"
        >编辑
        </el-button>
        <el-button
            size="small"
            type="danger"
            @click="handleDelete(scope.row.id)"
            :icon="Delete"
        >删除
        </el-button>

      </template>
    </el-table-column>
  </el-table>
</template>
<script lang="ts">
import {useRouter} from "vue-router";
import {Delete, Edit, Search, Share} from '@element-plus/icons-vue'
import {ref, getCurrentInstance, onMounted, computed} from 'vue'
import {ElMessage, ElMessageBox} from "element-plus";
import {ElLoading} from 'element-plus'

export default {
  name: "notice_list",
  components: {
    Delete,
    Edit,
    Search,
    Share

  },
  data() {
    return {
      search: '',
      stuId: ''
    };

  },
  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const router = useRouter()

    const search = ref('')
    const tableData = ref([])
    const noticeList = computed(() =>
        tableData.value.filter((item: any) => !search.value ||
            item.content.toLowerCase().includes(search.value.toLowerCase())
        ))

    // 格式化表格消息内容
    const truncateContent = (content: string) => {
      if (content.length > 100) {
        return content.slice(0, 50) + '...'
      }
      return content
    }
    //获取公告列表
    const getNoticeList = () => {
      const loading = ElLoading.service({
        lock: true,
        text: '数据加载ing',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      proxy.$axios({
        url: '/api/api/s/notice/selectNoticeAllList',
        method: 'get',
        data: {}
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage
          ({
            message: "获取公告列表成功",
            type: 'success'
          })
          tableData.value = res.data.data
        }
      }).finally(() => {
        setTimeout(() => {
          loading.close()
        }, 200)
      })
    }
    //跳转置公告详情
    const handleQuery = (id: number) => {
      router.push({
        name: 'noticeDetails',
        params: {
          id: id
        }
      })
    }
    const handleEdit = (id: number) => {
      router.push({
        name: 'noticeEdit',
        params: {
          id: id
        }
      })
    }
    const handleDelete = (id: number) => {


      ElMessageBox.confirm(
          '该操作会删除系统公告信息. 确认是否删除?',
          '平台提示：',
          {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
          }
      )
          .then(() => {
            proxy.$axios({
              url: '/api/api/s/notice/deleteNoticeById',
              method: 'post',
              data: {
                id: id
              }
            }).then((res: any) => {
              if (res.data.code == 1) {
                ElMessage
                ({
                  type: 'success',
                  message: "成功删除公告"
                })
                getNoticeList()
              } else {
                ElMessage
                ({
                  type: 'error',
                  message: "删除失败"
                })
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
      getNoticeList()
    })
    return {
      noticeList,
      router,
      getNoticeList,
      truncateContent,
      handleQuery,
      handleEdit,
      handleDelete,
      Delete,
      Edit,
      Search,
      Share
    }

  }
}
</script>
<style scoped>

</style>
