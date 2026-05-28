<template>
  <el-page-header @back="goBack">
    <template #content>
      <span class="text-large font-600 mr-3"> 反馈提交页 </span>
    </template>
  </el-page-header>
  <br/>

  <el-form :model="form" label-width="120px" class="recommendationForm">
    <div class="left">
      <el-form-item label="反馈意见">
        <el-col :span="80">
          <el-input v-model="form.recommendation" type="textarea" :rows="5" min="4" max="200"  placeholder="请输入您的宝贵建议，我们会尽快处理"/>
        </el-col>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" :icon="Edit" @click="onSubmit">提交</el-button>
      </el-form-item>
    </div>
    <div class="right">
      <img src="@/image/nav/filin.svg"/>
    </div>
  </el-form>
</template>
<script lang="ts">
import {ElPageHeader} from "element-plus";
import {Edit} from '@element-plus/icons-vue'
import {ElMessage, ElMessageBox} from "element-plus";
import {useRouter} from "vue-router";
import {ref, defineComponent, getCurrentInstance, onMounted, computed} from 'vue'

export default defineComponent({
  name: "recommendation",
  components: {ElPageHeader},
  setup() {
    //@ts-ignore
    const {proxy} = getCurrentInstance()
    const router = useRouter()
    const form = ref({
      recommendation: ''
    })
    const onSubmit = () => {
      proxy.$axios({
        url: '/api/api/s/sys/feedback/insertFeedback',
        method: 'post',
        data: {
          recommendation: form.value.recommendation
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage
          ({
            message: "提交成功" + res.data.msg,
            type: 'success'
          })
          router.push({path: '/welcome'})
        } else {
          ElMessage
          ({
            message: "提交失败" + res.data.msg,
            type: 'error'
          })
        }
      })
    }

    return {
      form,
      router,
      Edit,
      goBack() {
        router.go(-1)
      },
      onSubmit
    }
  }
})
</script>
<style scoped>

</style>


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

.recommendationForm {
  border-radius: 30px;
  margin: 0 auto;
  display: flex;
  flex-direction: row;
  background: #f1f1f5;
  position: relative;
  width: 90%;
  height: 62%;
}
</style>
