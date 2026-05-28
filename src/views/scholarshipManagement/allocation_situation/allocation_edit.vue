<template>
  <el-page-header @back="goBack">
    <template #content>
      <span class="text-large font-600 mr-3"> 班级奖助学金分配指标详情编辑页 </span>
    </template>
  </el-page-header>
  <br/>
  <el-form :model="form" label-width="120px" class="allocationEditForm">
    <div class="left">
      <el-form-item label="记录编号" prop="id">
        <el-col :span="10">
          <el-input v-model="form.id" disabled placeholder="请输入记录编号"/>
        </el-col>
      </el-form-item>
      <el-form-item label="奖助学金类型">
        <el-col :span="10">
          <select v-model="form.scholarshipCode" disabled class="form-control">
            <option selected disabled value="">
              请选择奖助学金类型
            </option>
            <option v-for="option in optionsScholarship" :value="option.id" :key="option.id">
              {{ option.evaluateType }}
            </option>
          </select>
        </el-col>
      </el-form-item>


      <el-form-item label="班级">
        <el-col :span="10">
          <select v-model="form.acspgrclCode" disabled class="form-control">
            <option selected disabled value="">
              请选择班级
            </option>
            <option v-for="option in optionsClass" :value="option.acspclcode" :key="option.acspclcode">
              {{ option.gradeClass }}
            </option>
          </select>
        </el-col>
      </el-form-item>
      <el-form-item label="分配指标" prop="evaluateType">
        <el-col :span="10">
          <el-input v-model="form.allocationNum" placeholder="请输入类型名称"/>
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
import {ElMessage, ElPageHeader} from "element-plus";
import {useRouter} from "vue-router";
import {useRoute} from "vue-router";
import {defineComponent, ref, getCurrentInstance, onMounted, computed} from 'vue'

export default defineComponent({
  name: "allocation_situation_edit",
  components: {ElPageHeader},
  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const router = useRouter()
    const route = useRoute()
    const optionsClass = ref([])
    const optionsScholarship = ref([])
    const form = ref({
      id: '',
      acspgrclCode: '',
      allocationNum: '',
      scholarshipCode: ''
    })

    const getNeedUpdateInfo = () => {
      proxy.$axios({
        url: '/api/api/s/scholarship/scholarshipClass/queryByTypeIdAllocationInfoForEdit',
        method: 'post',
        data: {
          id: route.params.id
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            type: 'success',
            message: '获取班级奖助学金分配指标数据成功！'
          })
          for (let i = 0; i < res.data.data.length; i++) {
            form.value.id = res.data.data[i].id
            form.value.acspgrclCode = res.data.data[i].accode
            form.value.allocationNum = res.data.data[i].allnum
            form.value.scholarshipCode = res.data.data[i].schcode
          }

        } else {
          ElMessage({
            message: "获取班级奖助学金分配指标数据失败：" + res.data.msg,
            type: 'error'
          })
        }
      })
    }

    const getClassInfo = () => {
      proxy.$axios({
        url: '/api/api/s/stu/acspgrclInfo/queryAcspgrclInfo',
        method: 'get',
        data: {}
      }).then((res: any) => {
        if (res.data.code == 1000) {
          optionsClass.value = res.data.data

        } else {
          ElMessage({
            message: "获取系统录入的班级信息失败：" + res.data.msg,
            type: 'error'
          })
        }
      })
    }
    const getScholarshipInfo = () => {
      proxy.$axios({
        url: '/api/api/s/scholarship/evaluateConfig/queryAllEvaluateConfig',
        method: 'get',
        data: {}
      }).then((res: any) => {
        if (res.data.code == 1000) {
          optionsScholarship.value = res.data.data
        } else {
          ElMessage({
            message: "获取系统录入的奖助学金类型信息失败：" + res.data.msg,
            type: 'error'
          })
        }
      })
    }
    const onSubmit = () => {
      proxy.$axios({
        url: '/api/api/s/scholarship/scholarshipClass/updateScholarshipClass',
        method: 'post',
        data: {
          id: form.value.id,
          acspgrclCode: form.value.acspgrclCode,
          allocationNum: form.value.allocationNum,
          scholarshipCode: form.value.scholarshipCode
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            message: '修改成功！',
            type: 'success'
          })
          router.go(-1)
        } else {
        }
      })
    }
    const resetForm = () => {
      form.value.id = ''
      form.value.acspgrclCode = ''
      form.value.allocationNum = ''
      form.value.scholarshipCode = ''
    }
    onMounted(() => {
      getClassInfo()
      getScholarshipInfo()
      getNeedUpdateInfo()
    })

    return {
      router,
      form,
      optionsClass,
      optionsScholarship,
      getClassInfo,
      getScholarshipInfo,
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

.allocationEditForm {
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
