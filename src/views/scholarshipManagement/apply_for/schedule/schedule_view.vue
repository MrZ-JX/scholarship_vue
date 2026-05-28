<template>
  <el-page-header @back="goBack">
    <template #content>
      <span class="text-large font-600 mr-3"> 申请进度查看 </span>
    </template>
  </el-page-header>
  <br/>
  <br/>
  <el-watermark :font="font" :content="content">
    <el-steps :active="active" align-center style="height: 100px">
      <el-step title="提交申请" :description="step1Description"/>
      <el-step title="班主任/辅导员审核" :description="step2Description"/>
      <el-step title="学院审核" :description="step3Description"/>
      <el-step title="学生处/教务处审核" :description="step4Description"/>
    </el-steps>
    <div style="height: 270px"/>
  </el-watermark>
</template>

<script lang="ts">
import {defineComponent, getCurrentInstance, onMounted, ref, reactive, watch} from 'vue'
import {useCookies} from "vue3-cookies";
import {useRouter} from "vue-router";
import {useRoute} from "vue-router";
import {ElMessage, ElPageHeader} from 'element-plus';
import {useDark, useToggle} from '@vueuse/core'
import {ElLoading} from 'element-plus'
const isDark = useDark()
const font = reactive({
  color: 'rgba(0, 0, 0, .15)',
})

watch(
    isDark,
    () => {
      font.color = isDark.value
          ? 'rgba(255, 255, 255, .15)'
          : 'rgba(0, 0, 0, .15)'
    },
    {
      immediate: true,
    }
)
const {cookies} = useCookies();
export default defineComponent({
  name: "schedule_view",
  components: {ElPageHeader},
  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    let step1Description = ref('')
    let step2Description = ref('')
    let step3Description = ref('')
    let step4Description = ref('')
    const active = ref('')
    const content = ref('')
    let stuName = cookies.get('userName');
    //step1Description.value = "申请(" + stuName + ")"
    const router = useRouter()
    const route = useRoute()
    const getScheduleData = () => {
      const loading = ElLoading.service({
        lock: true,
        text: '数据加载ing',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      proxy.$axios({
        url: '/api/api/s/scholarship/applicationRecord/selectApplicationRecordById',
        method: 'post',
        data: {
          id: route.params.id
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: "成功获取申请进度数据！",
            type: 'success'
          })
          for (let i = 0; i < res.data.data.length; i++) {
            active.value = res.data.data[i].aSchedule
            content.value= res.data.data[i].afUserName+res.data.data[i].afDate
            if (res.data.data[i].aSchedule == 1) {
              step1Description.value =  res.data.data[i].afUserName+"于" + res.data.data[i].afDate   + "提交(" + res.data.data[i].afName + ")申请"
            } else if (res.data.data[i].aSchedule == 2) {
              step1Description.value =  res.data.data[i].afUserName+"于" + res.data.data[i].afDate   + "提交(" + res.data.data[i].afName + ")申请"
              step2Description.value =res.data.data[i].teacherName +  "于" + res.data.data[i].tVerifyDate  + "审核了关于(" + res.data.data[i].afUserName + "的" + res.data.data[i].afName + ")申请    " + "审核结果：" + res.data.data[i].tOpinion
            } else if (res.data.data[i].aSchedule == 3) {
              step1Description.value =  res.data.data[i].afUserName+"于" + res.data.data[i].afDate   + "提交(" + res.data.data[i].afName + ")申请"
              step2Description.value =res.data.data[i].teacherName +  "于" + res.data.data[i].tVerifyDate  + "审核了关于(" + res.data.data[i].afUserName + "的" + res.data.data[i].afName + ")申请    " + "审核结果：" + res.data.data[i].tOpinion
              step3Description.value = res.data.data[i].academyName +"于" + res.data.data[i].aVerifyDate  +  "审核了关于(" + res.data.data[i].afUserName + "的" + res.data.data[i].afName + ")申请    " + "审核结果：" + res.data.data[i].aOpinion
            } else if (res.data.data[i].aSchedule == 4) {
              step1Description.value =  res.data.data[i].afUserName+"于" + res.data.data[i].afDate   + "提交(" + res.data.data[i].afName + ")申请"
              step2Description.value =res.data.data[i].teacherName +  "于" + res.data.data[i].tVerifyDate  + "审核了关于(" + res.data.data[i].afUserName + "的" + res.data.data[i].afName + ")申请    " + "审核结果：" + res.data.data[i].tOpinion
              step3Description.value = res.data.data[i].academyName +"于" + res.data.data[i].aVerifyDate  +  "审核了关于(" + res.data.data[i].afUserName + "的" + res.data.data[i].afName + ")申请    " + "审核结果：" + res.data.data[i].aOpinion
              step4Description.value =  res.data.data[i].affOffName +"于" + res.data.data[i].affVerifyDate  + "审核了关于(" + res.data.data[i].afUserName + "的" + res.data.data[i].afName + ")申请    " + "审核结果：" + res.data.data[i].affOpinion
            } else {
              step1Description.value = ""
              step2Description.value = ""
              step3Description.value = ""
              step4Description.value = ""
            }


          }

        } else {
          ElMessage({
            message: "获取申请进度数据失败！",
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
      getScheduleData()
    })
    return {
      cookies,
      stuName,
      step1Description,
      step2Description,
      step3Description,
      step4Description,
      active,
      getScheduleData,
      goBack() {
        router.go(-1)
      },
      font,
      content
    }
  }

})
</script>
<style scoped>

</style>
