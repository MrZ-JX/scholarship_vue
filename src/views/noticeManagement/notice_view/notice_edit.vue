<template>
  <el-page-header @back="goBack">
    <template #content>
      <span class="text-large font-600 mr-3"> 公告信息编辑页 </span>
    </template>
  </el-page-header>
  <br/>
  <el-form :model="form" label-width="120px" class="noticeEditForm">
    <div class="left">
      <el-form-item label="编号" prop="id" v-if="false">
        <el-col :span="10">
          <el-input v-model="form.id" placeholder="请输入编号"/>
        </el-col>
      </el-form-item>
      <el-form-item label="公告标题" prop="title">
        <el-col :span="8">
          <el-input v-model="form.title" disabled placeholder="请输入公告标题"/>
        </el-col>
      </el-form-item>
      <el-form-item label="部门" prop="department">
        <el-col :span="8">
          <el-input v-model="form.department" placeholder="请输入部门"/>
        </el-col>
      </el-form-item>

      <el-form-item label="时间">
        <el-col :span="8">
          <el-date-picker
              v-model="form.time"
              type="date"
              placeholder="请选择获奖日期"
              style="width: 100%"
          />
        </el-col>
      </el-form-item>

      <el-form-item label="内容" prop="content">
        <el-col :span="20">
          <el-input v-model="form.content" type="textarea" placeholder="请输入内容"/>
        </el-col>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" :icon="Edit" @click="onSubmit">确认修改</el-button>
        <el-button type="primary" :icon="Delete" @click="resetForm">清空内容</el-button>
      </el-form-item>
    </div>
    <div class="right">
      <img src="@/image/welcome.png"/>
    </div>
  </el-form>


</template>
<script lang="ts">
import {useRoute} from "vue-router";
import {useRouter} from "vue-router";
import {ElMessage, ElPageHeader} from "element-plus";
import {Edit, Delete} from '@element-plus/icons-vue'
import {ref, getCurrentInstance, onMounted} from 'vue'
import 'dayjs/locale/zh-cn'

export default {
  name: "notice_edit",
  components: {ElPageHeader},
  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const route = useRoute();
    const router = useRouter();
    const form = ref({
      id: '',
      title: '',
      department: '',
      time: '',
      content: '',
    })
    const resetForm = () => {//表单数据清空
      form.value.id = ''
      form.value.title = ''
      form.value.department = ''
      form.value.time = ''
      form.value.content = ''
    }
    const getNoticeByIdInfo = () => {
      proxy.$axios({
        url: '/api/api/s/notice/selectNoticeById',
        method: 'post',
        data: {
          id: route.params.id
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          for (let i = 0; i < res.data.data.length; i++) {
            form.value.id = res.data.data[i].id
            form.value.title = res.data.data[i].title
            form.value.department = res.data.data[i].department
            form.value.time = res.data.data[i].time
            form.value.content = res.data.data[i].content
          }
        }
      })
    }
    onMounted(() => {
      getNoticeByIdInfo()
    })
    const onSubmit = () => {
      proxy.$axios({
        url: '/api/api/s/notice/updateNoticeInfo',
        method: 'post',
        data: {
          id: form.value.id,
          title: form.value.title,
          time: form.value.time,
          content: form.value.content,
          department: form.value.department
        }
      }).then((res: any) => {
        if (res.data.code == 1) {
          ElMessage
          ({
            message: "修改成功",
            type: 'success'
          })
          router.go(-1)
        } else {
          ElMessage
          ({
            message: "修改失败" + res.data.msg,
            type: 'error'
          })
        }
      })
    }

    return {
      form,
      Edit,
      Delete,
      router,
      route,
      resetForm,
      onSubmit,
      getNoticeByIdInfo,
      goBack() {
        router.go(-1)
      }
    };

  }
}
</script>
<style scoped>
.left {
  margin: 30px auto;
  float: left;
  width: 100%;
  height: 100%;
}

.right {
  float: right;
  width: 100%;
  height: 100%;

  img {
    width: 100%;
    height: 130%;
  }
}

.noticeEditForm {
  margin: 0 auto;
  border-radius: 30px;
  display: flex;
  flex-direction: row;
  background: #f1f1f5;
  position: relative;
  width: 90%;
  height: 62%;
}
</style>
