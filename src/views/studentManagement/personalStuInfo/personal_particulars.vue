<template>
  <!--学生详情学生图像-->
  <el-avatar
      class="mr-3"
      :size="120"
      src="http://47.108.150.220:8181/sh/avatar/cs.jpg"
  />
  <!--     src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" -->
  <div style="float: right">
    <el-tooltip content="点击修改信息" effect="customized">
      <el-button @click="edStuInfo">编辑信息</el-button>
    </el-tooltip>
  </div>

  <!--学生详情学生个人信息-->
  <div>
    <el-descriptions
        class="margin-top"
        title="学生个人信息"
        :column="3"
        :size="size"
        border
    >
      <el-descriptions-item>
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <tickets/>
            </el-icon>
            学号
          </div>
        </template>
        <el-tag size="small">{{ stuCodedb }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item>
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <user/>
            </el-icon>
            姓名
          </div>
        </template>
        {{ stuName }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <female/>
            </el-icon>
            性别
          </div>
        </template>
        {{ stuSex }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <FolderRemove/>
            </el-icon>
            所属院系
          </div>
        </template>
        <el-tag size="small">{{ academy }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item>
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <FolderRemove/>
            </el-icon>
            所属专业
          </div>
        </template>
        <el-tag size="small">{{ speciality }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item>
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <FolderRemove/>
            </el-icon>
            所属年级及班级
          </div>
        </template>
        <el-tag size="small">{{ gradeClass }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item>
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <InfoFilled/>
            </el-icon>
            所担任职务
          </div>
        </template>
        {{ duties }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <iphone/>
            </el-icon>
            电话
          </div>
        </template>
        {{ phone }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <CircleCheckFilled/>
            </el-icon>
            是否贫困入库
          </div>
        </template>
        <el-tag size="small">{{ isPoverty }}</el-tag>
      </el-descriptions-item>

      <el-descriptions-item>
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <Postcard/>
            </el-icon>
            身份证号
          </div>
        </template>
        {{ stuUid }}
      </el-descriptions-item>
      <el-descriptions-item>
        <template #label>
          <div class="cell-item">
            <el-icon :style="iconStyle">
              <location/>
            </el-icon>
            家庭住址
          </div>
        </template>
        {{ address }}
      </el-descriptions-item>

    </el-descriptions>
    <br>个人简介：
    <p class="mt-4 text-sm">
      <b>{{ briefIntroduction }}</b>
    </p>

    <!--学生详情个人成绩情况-->
    <el-descriptions
        class="margin-top"
        title="个人成绩情况"
        :column="3"
        size="size"
        :style="blockMargin"
    >
    </el-descriptions>

    <DynamicTable/>
    <!--学生详情个人获奖情况-->
    <el-descriptions
        class="margin-top"
        title="个人获奖情况"
        :column="3"
        size="size"
        :style="blockMargin"
    >
    </el-descriptions>
    <el-table :show-overflow-tooltip="true" :data="awadesDataList" style="width: 100%">

      <el-table-column label="编号" prop="id" v-if="false" align="center">
        <template v-slot="scope">
          <span>{{ (scope.row.id || '- -') }}
          </span>
        </template>
      </el-table-column>

      <el-table-column label="获奖日期" prop="awardsTiem" align="center">
        <template v-slot="scope">
          <span>{{ (scope.row.awardsTiem || '- -') }}
        </span></template>
      </el-table-column>
      <el-table-column label="获奖名称" prop="awardsName" align="center">
        <template v-slot="scope">
          <span>{{ (scope.row.awardsName || '- -') }}
          </span>
        </template>
      </el-table-column>
      <el-table-column label="获奖等级" prop="awardsGrade" align="center">
        <template v-slot="scope">
          <span>{{
              (scope.row.awardsGrade || '- -')
            }}</span>
        </template>
      </el-table-column>
      <el-table-column fixed="right" width="260" label="操作" align="center">
        <!--        <template #header>-->
        <!--          <el-input v-model="search" size="small" placeholder="Type to search"/>-->
        <!--        </template>-->
        <template v-slot="scope">
          <el-button size="small" :icon="Edit" @click="handleEdit(scope.row.id)"
          >编辑
          </el-button
          >
          <el-button
              size="small"
              type="danger"
              :icon="Delete"
              @click="handleDelete(scope.row.id)"
          >删除
          </el-button
          >
        </template>
      </el-table-column>
    </el-table>
    <el-button class="mt-4" style="width: 100%" :icon="Share" @click="onAddItem"
    >添加获奖信息
    </el-button
    >
  </div>
</template>

<script lang="ts">
import {useRouter} from "vue-router";
import {Delete, Edit, Search, Share, Upload} from '@element-plus/icons-vue'
import {reactive, ref, getCurrentInstance, onMounted} from 'vue'
import {useCookies} from "vue3-cookies";
import DynamicTable from '@/components/dynamicStuGradeTable.vue'
import {ElLoading} from 'element-plus'

const {cookies} = useCookies();
import {
  Iphone,
  Location,
  OfficeBuilding,
  Tickets,
  User,
  Female,
  Postcard,
  InfoFilled,
  CircleCheckFilled,
  FolderRemove,
} from '@element-plus/icons-vue'
import {ElNotification} from 'element-plus'
import {ElMessage, ElMessageBox} from 'element-plus'

export default {
  name: '学生个人详情页',

  components: {
    DynamicTable,
    Iphone,
    Location,
    OfficeBuilding,
    Tickets,
    User,
    Female,
    Postcard,
    InfoFilled,
    CircleCheckFilled,
    FolderRemove,
    Delete,
    Edit,
    Search,
    Share,
    Upload
  },
  data() {
    return {
      size: 'mini',
      blockMargin: {
        margin: '10px 0',
      },
      iconStyle: {
        marginRight: '5px',
      },
      Edit,
      Delete,
      Share,
      Upload,
      Search

    }
  },
  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const router = useRouter()
    //学生信息内容
    const phone = ref('')
    const stuUid = ref('')
    const isPoverty = ref('')
    const duties = ref('')
    const speciality = ref('')
    const academy = ref('')
    const stuSex = ref('')
    const stuName = ref('')
    const acspclcode = ref('')
    const briefIntroduction = ref('')
    const address = ref('')
    const gradeClass = ref('')
    const stuCodedb = ref('')
    //获取登录的学生学号
    let code = cookies.get('stuCode');
    let size = 'mini'
    //学生获奖信息列表
    const awadesDataList = ref([
      {}
    ])

    //获取该同学获奖信息
    const getStuAwardsInfo = () => {
      proxy.$axios({
        url: '/api/api/s/stu/stuAwards/selectStuAwards',
        method: 'post',
        data: {
          stuCode: code
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          awadesDataList.value = res.data.data
        }
      })
    }
    //跳转信息编辑页面
    const edStuInfo = () => {
      router.push('/personalUpdateInfo')
    }
    //跳转到个人获奖信息编辑页面
    const handleEdit = (id: any) => {
      router.push({
        path: '/personalUpAwardInfo',
        query: {
          id: id
        }
      })
    }

    //获取该同学信息
    const getStuInfo = () => {
      const loading = ElLoading.service({
        lock: true,
        text: '数据加载ing',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      proxy.$axios({
        url: '/api/api/s/stu/stuInfo/listInfoSelectStu',
        method: 'post',
        // headers: {
        //   'Content-Type': 'application/json',
        //   charset: 'utf-8',
        // },
        data: {
          stuCode: code
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          phone.value = res.data.data[0].phone
          stuUid.value = res.data.data[0].stuUid
          isPoverty.value = res.data.data[0].isPoverty
          cookies.set('isPoverty', res.data.data[0].isPoverty)
          duties.value = res.data.data[0].duties
          speciality.value = res.data.data[0].speciality
          academy.value = res.data.data[0].academy
          stuSex.value = res.data.data[0].stuSex
          stuName.value = res.data.data[0].stuName
          acspclcode.value = res.data.data[0].acspclcode
          address.value = res.data.data[0].address
          gradeClass.value = res.data.data[0].gradeClass
          stuCodedb.value = res.data.data[0].stuCode
          briefIntroduction.value = res.data.data[0].briefIntroduction
          // ElNotification({
          //   title: '来自平台作者MrZ的提示：',
          //   message: '[根据登录用户账户信息，系统查询到以下信息，同学可对信息进行修改；还可以管理个人获奖信息]。注：蓝色内容部分不可修改，需联系辅导员或学生处进行修改！]',
          //   type: 'info',
          //   offset: 400,
          //   duration: 0,
          // })
        } else {
          ElMessage
          ({
            message: "未在数据库中查询到您的信息！请联系管理员修改您的权限",
            type: 'warning'
          })

        }
      }).finally(() => {
        setTimeout(() => {
          loading.close()
        }, 500)
      })
    }


    onMounted(() => {
      getStuInfo()
      getStuAwardsInfo()
    })
    //删除该同学的获奖信息
    const handleDelete = (id: any) => {
      ElMessageBox.confirm(
          '该操作会删除该同学的获奖信息. 确认是否删除?',
          '平台提示：',
          {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
          }
      )
          .then(() => {
                proxy.$axios({
                  url: '/api/api/s/stu/stuAwards/deleteStuAwards',
                  method: 'post',
                  data: {
                    id: id
                  }
                }).then((res: any) => {
                  if (res.data.code == 1000) {
                    ElMessage({
                      type: 'success',
                      message: '删除成功！',
                    })
                    getStuInfo()
                    getStuAwardsInfo()
                  } else {
                    ElMessage({
                      type: 'error',
                      message: '删除失败！',
                    })
                  }
                })
                    .catch(() => {
                      ElMessage({
                        type: 'info',
                        message: '取消删除',
                      })
                    })


              }
          )
    }
    return {
      awadesDataList,
      router,
      getStuInfo,
      phone,
      stuUid,
      isPoverty,
      duties,
      speciality,
      academy,
      stuSex,
      stuName,
      acspclcode,
      briefIntroduction,
      address,
      gradeClass,
      stuCodedb,
      edStuInfo,
      getStuAwardsInfo,
      handleDelete,
      size,
      handleEdit,
      iconStyle: {
        marginRight: '8px',
      },
      blockMargin: {
        marginTop: '32px',
      },
      onAddItem() {
        router.push('/personalAddAwardInfo')
      },

    }

  },
}


</script>

<style scoped>
.el-descriptions {
  margin-top: 20px;
}

.cell-item {
  display: flex;
  align-items: center;
}

.margin-top {
  margin-top: 20px;
}

.el-popper.is-customized {
  /* Set padding to ensure the height is 32px */
  padding: 6px 12px;
  background: linear-gradient(90deg, rgb(159, 229, 151), rgb(204, 229, 129));
}

.el-popper.is-customized .el-popper__arrow::before {
  background: linear-gradient(45deg, #b2e68d, #bce689);
  right: 0;
}

.el-table .success-row {
  --el-table-tr-bg-color: var(--el-color-success-light-9);
}
</style>
