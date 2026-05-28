<template>
  <el-page-header @back="goBack">
    <template #content>
      <span class="text-large font-600 mr-3"> 奖学金申请页 </span>
    </template>
  </el-page-header>
  <br/>
  <el-card>
    <el-form :model="form" label-width="110px">
      <!--行1-->
      <el-row :gutter="24">
        <el-col :span="8">
          <el-form-item label="姓名：">
            <el-input
                disabled
                v-model="form.stuName"
                placeholder="请输入"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="性别：">
            <el-input
                disabled
                v-model="form.stuSex"
                placeholder="请输入"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="所在班级：">
            <el-input
                disabled
                v-model="form.gradeClass"
                placeholder="请输入"
            />
          </el-form-item>
        </el-col>
      </el-row>


      <!--行2-->
      <el-row :gutter="24">
        <el-col :span="8">
          <el-form-item label="学号：">
            <el-input
                disabled
                v-model="form.stuCode"
                placeholder="请输入"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="身份证号码：">
            <el-input
                disabled
                v-model="form.stuUid"
                placeholder="请输入"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="院系信息：">
            <el-input
                disabled
                v-model="form.academy"
                placeholder="请输入"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <!--行3-->
      <el-row :gutter="24">
        <el-col :span="8">
          <el-form-item label="民族：">
            <el-input
                v-model="form.nation"
                placeholder="请输入"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="政治面貌：">
            <el-input
                v-model="form.politicalOutlook"
                placeholder="请输入"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="联系电话：">
            <el-input
                v-model="form.phone"
                placeholder="请输入"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <!--行4-->
      <el-row :gutter="24">
        <el-col :span="8">
          <el-form-item label="入学时间：">
            <el-date-picker
                v-model="form.intake"
                type="date"
                placeholder="请选择"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="出生年月：">
            <el-date-picker
                disabled
                v-model="form.time"
                type="date"
                placeholder="请选择"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="曾获何种奖励">
            <el-input
                v-model="form.awards"
                placeholder="请输入"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item label="成绩排名">
            <el-input
                v-model="form.classRank"
                placeholder="请输入"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="综合排名">
            <el-input
                v-model="form.ranking"
                placeholder="请输入"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="12">
          <el-form-item label="必修课门数">
            <el-input
                v-model="form.requiredNum"
                placeholder="请输入"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="必修课及格门数">
            <el-input
                v-model="form.requiredPass"
                placeholder="请输入"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="24">
          <el-form-item label="申请理由">
            <el-input type="textarea" :autosize="{minRows: 4, maxRows: 6}"
                      v-model="form.reason"
                      placeholder="请输入"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="24">
        <el-col :span="24">
          <el-form-item>
            <el-button type="primary" :icon="Edit" @click="onSubmit">提交申请
            </el-button>
            <el-button type="primary" :icon="Delete" @click="resetForm">取消申请
            </el-button>
          </el-form-item>
        </el-col>
      </el-row>

    </el-form>
  </el-card>


</template>
<script lang="ts">
import {Delete, Edit, Search, Share} from '@element-plus/icons-vue'
import {ElMessage, ElPageHeader} from "element-plus";
import {useRouter} from "vue-router";
import {useRoute} from "vue-router";
import {ElLoading} from 'element-plus'
import {ref, defineComponent, getCurrentInstance, onMounted, computed} from 'vue'
import {useCookies} from "vue3-cookies";

const {cookies} = useCookies();
export default defineComponent({
  name: "s_apply_for",
  components: {ElPageHeader},
  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const router = useRouter()
    const route = useRoute()
    const state = ref("")
    const form = ref({
      stuName: "",
      stuSex: "",
      stuUid: "",
      stuCode: "",
      academy: "",
      gradeClass: "",
      nation: "",
      politicalOutlook: "",
      intake: "",
      phone: "",
      speciality: "",
      awards: "",
      classRank: "",
      ranking: "",
      requiredNum: "",
      requiredPass: "",
      reason: "",
      stuId: "",
      time: ""
    })
    let code = cookies.get('stuCode');
    const getApplyForInfo = () => {
      const loading = ElLoading.service({
        lock: true,
        text: '数据加载ing',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      proxy.$axios({
        url: '/api/api/s/stu/stuInfo/listInfoSelectStu',
        method: 'post',
        data: {
          stuCode: code
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            type: 'success',
            message: '获取申请数据成功！'
          })
          for (let i = 0; i < res.data.data.length; i++) {
            form.value.stuName = res.data.data[i].stuName
            form.value.stuSex = res.data.data[i].stuSex
            form.value.nation = res.data.data[i].nation
            form.value.politicalOutlook = res.data.data[i].politicalOutlook
            form.value.intake = res.data.data[i].intake
            form.value.stuCode = res.data.data[i].stuCode
            form.value.stuUid = res.data.data[i].stuUid
            form.value.phone = res.data.data[i].phone
            form.value.academy = res.data.data[i].academy + res.data.data[i].speciality + res.data.data[i].gradeClass
            form.value.reason = res.data.data[i].reason
            form.value.gradeClass = res.data.data[i].gradeClass
            form.value.classRank = res.data.data[i].classRank
            form.value.ranking = res.data.data[i].ranking
            form.value.requiredNum = res.data.data[i].requiredNum
            form.value.requiredPass = res.data.data[i].requiredPass
            form.value.time = res.data.data[i].stuUid.substring(6, 10) + "-" + res.data.data[i].stuUid.substring(10, 12) + "-" + res.data.data[i].stuUid.substring(12, 14)
            state.value = res.data.data[i].aSchedule

          }

        } else {
          ElMessage({
            message: "获取申请数据失败：" + res.data.msg,
            type: 'error'
          })
        }
      }).finally(() => {
        setTimeout(() => {
          loading.close()
        }, 200)
      })
    }

    const onSubmit = () => {
      const loading = ElLoading.service({
        lock: true,
        text: '数据提交ing',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      proxy.$axios({
        url: '/api/api/s/scholarship/applicationInfo/insertApplicationInfo',
        method: 'post',
        data: {
          applyForId: "[MRZScholarship]",
          stuCode: code,
          intake: form.value.intake,
          applyForName: route.params.applyForName,
          nation: form.value.nation,
          politicalOutlook: form.value.politicalOutlook,
          classRank: form.value.classRank,
          requiredPass: form.value.requiredPass,
          requiredNum: form.value.requiredNum,
          ranking: form.value.ranking,
          reason: form.value.reason,
        }
      }).then((res: any) => {
            if (res.data.code == 1000) {
              ElMessage({
                type: 'success',
                message: '申请成功！'
              })
              //跳转到我的申请
              router.push({
                name: 'myApplyFor'
              })
            } else {
              ElMessage({
                message: "申请失败：" + res.data.msg,
                type: 'error'
              })
            }
          }
      ).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            type: 'success',
            message: '申请成功！'
          })
        } else {
          ElMessage({
            message: "申请失败：" + res.data.msg,
            type: 'error'
          })
        }
      }).finally(() => {
        setTimeout(() => {
          loading.close()
        }, 200)
      })
    }
    const resetForm = () => {
    }
    onMounted(() => {
          getApplyForInfo()
        }
    )


    return {
      form,
      goBack() {
        router.go(-1)
      },
      state,
      Edit,
      Delete,
      Share,
      onSubmit,
      resetForm,
      Search,
      getApplyForInfo
    }

  }
})
</script>
<style scoped>
.input-border-style {
  color: #0c4ccb;
}
</style>
