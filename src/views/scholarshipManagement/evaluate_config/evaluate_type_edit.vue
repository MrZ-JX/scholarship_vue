<template>
  <el-page-header @back="goBack">
    <template #content>
      <span class="text-large font-600 mr-3"> 班级奖助学金分配指标详情编辑页 </span>
    </template>
  </el-page-header>
  <br/>
  <el-form :model="form" label-width="120px" class="evaluateEditForm">
    <div class="left">
      <el-form-item label="编号" prop="id">
        <el-col :span="10">
          <el-input v-model="form.id" disabled placeholder="编号"/>
        </el-col>
      </el-form-item>

      <el-form-item label="类型名称" prop="evaluateType">
        <el-col :span="10">
          <el-input v-model="form.evaluateType" placeholder="请输入类型名称"/>
        </el-col>
      </el-form-item>

      <el-form-item label="平均学分绩点" prop="averageGpa">
        <el-col :span="10">
          <el-input v-model="form.averageGpa" type="number" placeholder="请输入要求平均学分绩点达"/>
        </el-col>
      </el-form-item>

      <el-form-item label="计划奖励名额" prop="peopleNum">
        <el-col :span="10">
          <el-input v-model="form.peopleNum" type="number" placeholder="请输入要求平均学分绩点达"/>
        </el-col>
      </el-form-item>

      <el-form-item label="综测成绩占比" prop="scoreProportion">
        <el-col :span="10">
          <el-input v-model="form.scoreProportion" type="number" placeholder="请输入综合测评成绩占比"/>
        </el-col>
      </el-form-item>
      <el-form-item label="综测获奖占比" prop="awardPercentage">
        <el-col :span="10">
          <el-input v-model="form.awardPercentage" type="number" placeholder="请输入综合测评获奖占比"/>
        </el-col>
      </el-form-item>
      <el-form-item label="是否要求贫困入库" prop="isPoverty">
        <el-col :span="10">
          <el-input v-model="form.isPoverty" type="text" placeholder="请输入是否要求贫困入库"/>
        </el-col>
      </el-form-item>
      <el-form-item label="评定说明" prop="remark">
        <el-col :span="10">
          <el-input v-model="form.remark" type="textarea" placeholder="请输入评定说明"/>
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
import {defineComponent} from 'vue'
import {ElMessage, ElPageHeader} from "element-plus";
import {useRouter} from "vue-router";
import {useRoute} from "vue-router";
import {ref, getCurrentInstance, onMounted} from 'vue'

export default defineComponent({
  name: "evaluate_type_edit",
  components: {ElPageHeader}
  ,
  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const router = useRouter()
    const route = useRoute()

    const form = ref({
      id: '',
      evaluateType: '',
      averageGpa: '',
      peopleNum: '',
      scoreProportion: '',
      awardPercentage: '',
      isPoverty: '',
      remark: ''
    })

    const resetForm = () => {
      form.value.id = ''
      form.value.evaluateType = ''
      form.value.averageGpa = ''
      form.value.peopleNum = ''
      form.value.scoreProportion = ''
      form.value.awardPercentage = ''
      form.value.isPoverty = ''
      form.value.remark = ''
    }
    const getNeedUpdateInfo = () => {
      let evaluateId = route.params.id
      if (evaluateId) {
        // @ts-ignore
        proxy.$axios({
          url: '/api/api/s/scholarship/evaluateConfig/queryUpdateEvaluateConfig',
          method: 'post',
          data: {
            id: evaluateId
          }
        }).then((res: any) => {
          if (res.data.code == 1000) {
            for (let i = 0; i < res.data.data.length; i++) {
              form.value.id = res.data.data[i].id
              form.value.evaluateType = res.data.data[i].evaluateType
              form.value.averageGpa = res.data.data[i].averageGpa
              form.value.peopleNum = res.data.data[i].peopleNum
              form.value.scoreProportion = res.data.data[i].scoreProportion
              form.value.awardPercentage = res.data.data[i].awardPercentage
              form.value.isPoverty = res.data.data[i].isPoverty
              form.value.remark = res.data.data[i].remark
              proxy.$message({
                type: 'success',
                message: "成功获取需要修改的配置信息"
              })
            }
          }
        })
      }
    }
    const onSubmit = () => {
      proxy.$axios({
        url: '/api/api/s/scholarship/evaluateConfig/updateEvaluateConfig',
        method: 'post',
        data: {
          id: form.value.id,
          evaluateType: form.value.evaluateType,
          averageGpa: form.value.averageGpa,
          peopleNum: form.value.peopleNum,
          scoreProportion: form.value.scoreProportion,
          awardPercentage: form.value.awardPercentage,
          isPoverty: form.value.isPoverty,
          remark: form.value.remark

        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: '修改成功',
            type: 'success'
          })
          router.push({path: '/evaluateTypeList'})
        } else {
          ElMessage({
            message: '修改失败',
            type: 'error'
          })
        }
      })
    }
    onMounted(() => {
      getNeedUpdateInfo()
    })
    return {
      router,
      route,
      form,
      getNeedUpdateInfo,
      onSubmit,
      resetForm,
      goBack() {
        router.go(-1)
      }
    }

  }
})
</script>
<style scoped>
.left {
  margin: 0 auto;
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
    height: 110%;
  }
}

.evaluateEditForm {
  margin: 0 auto;
  border-radius: 30px;
  display: flex;
  flex-direction: row;
  background: #f1f1f5;
  position: relative;
  width: 90%;
  height: 70%;
}
</style>
