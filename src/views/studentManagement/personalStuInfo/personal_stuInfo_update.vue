<template>
  <el-page-header @back="goBack">
    <template #content>
      <span class="text-large font-600 mr-3"> 学生详情信息编辑页 </span>
    </template>
  </el-page-header>
  <br/>
  <el-form :model="form" label-width="120px" class="personalStuEditForm">
    <div class="left">
      <el-form-item label="学号">
        <el-col :span="10">
          <el-input v-model="form.stuCode" disabled placeholder="学号"/>
        </el-col>
      </el-form-item>


      <el-form-item label="姓名">
        <el-col :span="10">
          <el-input v-model="form.stuName" placeholder="姓名"/>
        </el-col>
      </el-form-item>

      <el-form-item label="性别">
        <el-col :span="10">
          <el-radio-group v-model="form.stuSex">
            <el-radio label="男" value="男"/>
            <el-radio label="女" value="女"/>
          </el-radio-group>
        </el-col>
      </el-form-item>

      <el-form-item label="电话">
        <el-col :span="10">
          <el-input v-model="form.phone" placeholder="电话"/>
        </el-col>
      </el-form-item>

      <el-form-item label="身份证号">
        <el-col :span="10">
          <el-input v-model="form.stuUid" placeholder="身份证号"/>
        </el-col>
      </el-form-item>

      <el-form-item label="担任职务">
        <el-col :span="10">
          <el-input v-model="form.duties" placeholder="担任职务"/>
        </el-col>
      </el-form-item>

      <el-form-item label="院系信息" v-show="false">
        <el-col :span="10">
          <el-input v-model="form.acspclcode" disabled type="hidden" placeholder="院系信息"/>
        </el-col>
      </el-form-item>

      <el-form-item label="是否贫困入库">
        <el-col :span="10">
          <el-radio-group v-model="form.isPoverty">
            <el-radio disabled label="是" value="是"/>
            <el-radio disabled label="否" value="否"/>
          </el-radio-group>
        </el-col>
      </el-form-item>

      <el-form-item label="个人简介">
        <el-col :span="10">
          <el-input v-model="form.briefIntroduction" placeholder="个人简介"/>
        </el-col>
      </el-form-item>

      <el-form-item label="地址">
        <el-col :span="10">
          <el-input v-model="form.address" type="textarea"/>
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
import {Edit} from '@element-plus/icons-vue'
import {reactive, ref, getCurrentInstance, onMounted} from 'vue'
import {useCookies} from "vue3-cookies";
import {ElMessage} from "element-plus";


const {cookies} = useCookies();

export default {
  name: 'PersonalUpdateInfo',

  components: {
    Edit
  },
  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const router = useRouter()
    const form = ref({
      stuName: '',
      stuSex: '',
      address: '',
      phone: '',
      stuUid: '',
      duties: '',
      briefIntroduction: '',
      stuCode: '',
      isPoverty: '',
      acspclcode: ''

    })

    //提交编辑
    const onSubmit = () => {
      proxy.$axios({
        url: '/api/api/s/stu/stuInfo/updateStuInfo',
        method: 'post',
        data: {
          stuCode: form.value.stuCode,
          stuName: form.value.stuName,
          stuSex: form.value.stuSex,
          address: form.value.address,
          phone: form.value.phone,
          stuUid: form.value.stuUid,
          duties: form.value.duties,
          acspclcode: form.value.acspclcode,
          briefIntroduction: form.value.briefIntroduction,
          isPoverty: form.value.isPoverty,
        }
      }).then((res: any) => {
        alert(res.data.msg)
        if (res.data.code === 1000) {
          ElMessage({
            message: res.data.msg,
            type: 'success'
          })
          router.push({path: '/particulars'})
        } else {
          ElMessage({
            message: res.data.msg,
            type: 'error'
          })
        }
      })


    }

//获取需要修改的学生信息
    const getNeedUpdateInfo = () => {
      let stuId = cookies.get('stuCode')
      if (stuId) {
        // @ts-ignore
        proxy.$axios({
          url: '/api/api/s/stu/stuInfo/queryUpStuInfo',
          method: 'post',
          data: {
            stuCode: stuId
          }
        }).then((res: any) => {
          for (let i = 0; i < res.data.data.length; i++) {
            form.value.stuName = res.data.data[i].stuName,
                form.value.stuSex = res.data.data[i].stuSex,
                form.value.address = res.data.data[i].address,
                form.value.phone = res.data.data[i].phone,
                form.value.stuUid = res.data.data[i].stuUid,
                form.value.duties = res.data.data[i].duties,
                form.value.briefIntroduction = res.data.data[i].briefIntroduction,
                form.value.stuCode = res.data.data[i].stuCode,
                form.value.isPoverty = res.data.data[i].isPoverty
            form.value.acspclcode = res.data.data[i].acspclcode
          }

        })
      }
    }
    //页面打开默认请求数据
    onMounted(() => {
      getNeedUpdateInfo()
    })

    return {
      router,
      form,
      onSubmit,
      getNeedUpdateInfo,
      Edit,
      goBack() {
        router.go(-1)
      }
    }
  }
}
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
    height: 130%;
  }
}

.personalStuEditForm {
  margin: 0 auto;
  border-radius: 30px;
  display: flex;
  flex-direction: row;
  background: #f1f1f5;
  position: relative;
  width: 90%;
  height: 90%;
}
</style>
