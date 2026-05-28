<template>
  <el-page-header @back="goBack">
    <template #content>
      <span class="text-large font-600 mr-3"> 班级学生成绩信息编辑页 </span>
    </template>
  </el-page-header>
  <br/>
  <br/>
  <el-form :model="form">
    <el-col :span="10">
      <el-form-item v-for="(field, index) in formFields" :key="index" :label="field.couresesName+'  分数及绩点'"
                    :prop="field.couresesName">
        <el-input v-model="field.couresesScore"
                  :placeholder="field.couresesScore" prop="couresesScore"></el-input>
        <el-input v-model="field.GPA"
                  placeholder="GPA"></el-input>
        <el-input v-model="field.couresesName" v-show="false"
                  placeholder="couresesName"></el-input>
      </el-form-item>
    </el-col>
    <el-form-item>
      <el-button type="primary" @click="submitForm">提交</el-button>
    </el-form-item>
  </el-form>


</template>
<script lang="ts">
import {ElMessage, ElPageHeader} from "element-plus";
import {useRouter} from "vue-router";
import {useRoute} from "vue-router";
import {reactive, defineComponent, ref, getCurrentInstance, onMounted} from 'vue'
import {ElLoading} from 'element-plus'
export default defineComponent({
  name: "grade_edit",
  components: {ElPageHeader},
  data() {
    return {
      form: {}
    };

  },
  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const router = useRouter()
    const route = useRoute()
    const form = reactive({})
    const formFields = ref([
      {
        couresesName: '',
        couresesScore: '',
        GPA: '',
        stuCode: ''
      }
    ])

    const getGradeInfo = () => {
      const loading = ElLoading.service({
        lock: true,
        text: '数据加载ing',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      let stuId = route.params.stuId
      if (stuId) {
        // @ts-ignore
        proxy.$axios({
          url: '/api/api/s/stu/stuGrade/queryUpdateStuGrade',
          method: 'post',
          data: {
            stuCode: stuId
          }
        }).then((res: any) => {
          if (res.data.code == 1000) {
            ElMessage({
              message: "成功获取需要修改的学生成绩信息",
              type: 'success'
            })
            formFields.value = res.data.data
          }
        }).finally(() => {
          setTimeout(() => {
            loading.close()
          }, 500)
        })
      }
    }

    onMounted(() => {
      getGradeInfo()
    })

    const submitForm = () => {
      for (let i = 0; i < formFields.value.length; i++) {
        proxy.$axios({
          url: '/api/api/s/stu/stuGrade/updateStuGrade',
          method: 'post',
          data: [{
            stuCode: route.params.stuId,
            coursesName: formFields.value[i].couresesName.trim(),
            coursesScore: formFields.value[i].couresesScore.trim(),
            gpa: formFields.value[i].GPA.trim()
          }]
        }).then((res: any) => {
          if (res.data.code == 1000) {
            ElMessage({
              message: "修改成功！",
              type: 'success'
            })
            router.go(-1)
          } else {
            ElMessage({
              message: "修改失败！" + res.data.msg,
              type: 'error'
            })
          }

        })
      }
    }

    return {
      form,
      formFields,
      submitForm,
      router,
      route,
      getGradeInfo,
      goBack() {
        router.go(-1)
      }


    }
  }
})
</script>
<style scoped>

</style>
