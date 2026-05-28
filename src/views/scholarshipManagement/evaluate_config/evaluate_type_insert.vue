<template>

  <el-page-header @back="goBack">
    <template #content>
      <span class="text-large font-600 mr-3"> 添加奖助学金评定标准配置页 </span>
    </template>
  </el-page-header>
  <br/>
  <br/>
  <el-form :model="form" label-width="120px" class="evaluateAddForm">
    <div class="left">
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
          <el-input v-model="form.isPoverty" type="number" placeholder="请输入是否要求贫困入库"/>
        </el-col>
      </el-form-item>
      <el-form-item label="评定说明" prop="remark">
        <el-col :span="10">
          <el-input v-model="form.remark" type="textarea" placeholder="请输入评定说明"/>
        </el-col>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" :icon="Edit" @click="onSubmit">确认添加</el-button>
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
import {reactive, ref, getCurrentInstance} from 'vue'
import 'dayjs/locale/zh-cn'

export default defineComponent({
  name: "evaluate_type_insert",
  components: {ElPageHeader},

  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const router = useRouter()
    const form = reactive({
      evaluateType: '',
      averageGpa: '',
      peopleNum: '',
      scoreProportion: '',
      awardPercentage: '',
      isPoverty: '',
      remark: ''
    })
    const resetForm = () => {
      form.evaluateType = ''
      form.averageGpa = ''
      form.peopleNum = ''
      form.scoreProportion = ''
      form.awardPercentage = ''
      form.isPoverty = ''
      form.remark = ''
    }
    const onSubmit = () => {
      proxy.$axios({
        url: '/api/api/s/scholarship/evaluateConfig/insetEvaluateConfig',
        method: 'post',
        data: {
          evaluateType: form.evaluateType,
          averageGpa: form.averageGpa,
          peopleNum: form.peopleNum,
          scoreProportion: form.scoreProportion,
          awardPercentage: form.awardPercentage,
          isPoverty: form.isPoverty,
          remark: form.remark
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            type: 'success',
            message: '添加成功',
          })
          router.push({path: '/evaluateTypeList'})
        } else {
          ElMessage({
            type: 'error',
            message: '添加失败',
          })
        }
      })
    }
    const goBack = () => {
      router.go(-1)
    }
    return {
      router,
      form,
      resetForm,
      onSubmit,

      goBack
    }
  }
})
</script>
<style scoped>
.left {
  margin: 15px auto;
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

.evaluateAddForm {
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
