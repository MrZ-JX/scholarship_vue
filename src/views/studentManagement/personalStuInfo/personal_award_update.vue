<template>
  <el-page-header @back="goBack">
    <template #content>
      <span class="text-large font-600 mr-3"> 学生个人获奖信息编辑页 </span>
    </template>
  </el-page-header>
  <br/>
  <el-form :model="form" label-width="120px" class="awardEditForm">
    <div class="left">
      <el-form-item label="编号">
        <el-col :span="10">
          <el-input v-model="form.id" disabled placeholder="编号"/>
        </el-col>
      </el-form-item>

      <el-form-item label="获奖日期">
        <el-col :span="10">
          <el-date-picker
              v-model="form.awardsTiem"
              type="date"
              placeholder="请选择获奖日期"
              style="width: 100%"
              :locale="locale"
          />
        </el-col>
      </el-form-item>

      <el-form-item label="获奖名称">
        <el-col :span="10">
          <el-input v-model="form.awardsName" placeholder="获奖名称"/>
        </el-col>
      </el-form-item>

      <el-form-item label="获奖等级" prop="awardsGrade">
        <el-col :span="10">
          <el-select v-model="form.awardsGrade" placeholder="获奖等级" class="form-control">
            <el-option v-for="option in options" :value="option.grade" :key="option.credit">
              {{ option.grade }}
            </el-option>
          </el-select>
        </el-col>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" :icon="Edit" @click="onSubmit">提交修改</el-button>
      </el-form-item>
    </div>
    <div class="right">
      <img src="@/image/welcome.png"/>
    </div>
  </el-form>
</template>

<script lang="ts">
import {useRouter} from "vue-router";
import {defineComponent} from "vue";
import {ElPageHeader} from "element-plus";
import {Edit} from '@element-plus/icons-vue'
import {reactive, ref, getCurrentInstance, onMounted} from 'vue'
import 'dayjs/locale/zh-cn'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import {useCookies} from "vue3-cookies";
import {ElMessage, ElMessageBox} from 'element-plus'

const {cookies} = useCookies();
export default defineComponent({
  name: "PersonalAwardUpdate",
  components: {
    ElPageHeader
  },
  data() {
    return {
      locale: zhCn
    }
  },
  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const router = useRouter();
    const form = ref({
      id: '',
      awardsTiem: '',
      awardsName: '',
      awardsGrade: ''
    });
    const selectedOption = ref('')
    const options = ref([])

    //获取需要编辑的内容
    const getNeedUpdateInfo = () => {
      let stuId = cookies.get('stuCode')
      if (stuId) {
        // @ts-ignore
        proxy.$axios({
          url: '/api/api/s/stu/stuAwards/selectStuAwards',
          method: 'post',
          data: {
            stuCode: stuId,
            id: router.currentRoute.value.query.id
          }
        }).then((res: any) => {
          for (let i = 0; i < res.data.data.length; i++) {
            form.value.id = res.data.data[i].id,
                form.value.awardsTiem = res.data.data[i].awardsTiem,
                form.value.awardsName = res.data.data[i].awardsName,
                form.value.awardsGrade = res.data.data[i].awardsGrade
          }
        })
      }
    }
    //获取下拉框option的内容
    const getSelectList = () => {
      proxy.$axios({
        url: '/api/api/s/stu/awardsGradeCredit/queryAwardsGradeCredit',
        method: 'get',
        data: {}
      }).then((res: any) => {
        if (res.data.code == 1000) {
          options.value = res.data.data

        }
      })
    }
    //提交编辑
    const onSubmit = () => {
      proxy.$axios({
        url: '/api/api/s/stu/stuAwards/updateStuAwards',
        method: 'post',
        data: {
          id: form.value.id,
          awardsTime: form.value.awardsTiem,
          awardsName: form.value.awardsName,
          awardsGrade: form.value.awardsGrade
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          ElMessage({
            type: 'success',
            message: '修改成功！',
          })
          router.push({path: '/particulars'})
        } else {
          ElMessage({
            type: 'error',
            message: res.data.msg,
          })
        }
      })
    }
    onMounted(() => {
      getSelectList()
      getNeedUpdateInfo()
    })

    return {
      router,
      form,
      selectedOption,
      getSelectList,
      getNeedUpdateInfo,
      onSubmit,
      Edit,
      options,
      goBack() {
        router.go(-1)
      }
    };
  }
});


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

.awardEditForm {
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
