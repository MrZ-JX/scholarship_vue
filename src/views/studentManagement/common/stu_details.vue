<template>
  <el-page-header @back="goBack">
    <template #content>
      <span class="text-large font-600 mr-3"> 学生详情信息页 </span>
    </template>
  </el-page-header>
  <!--学生详情学生图像-->
  <el-avatar
      class="mr-3"
      :size="120"
      src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"
  />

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
    <el-table :data="tableData" style="width: 100%">
      <el-table-column label="学号" prop="stuCode" width="120px" align="center">
        <template v-slot="scope">
          <span> {{ scope.row.stuCode || '- -' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="姓名" prop="stuName" align="center">
        <template v-slot="scope">
          <span> {{ scope.row.stuName || '- -' }}</span>
        </template>
      </el-table-column>
      <!-- 动态生成表格列 -->
      <el-table-column v-for="column in Columns" :key="column.coursesName" :label="column.coursesName"
                       :prop="column.coursesName"
                       :show-overflow-tooltip="true" align="center">
      </el-table-column>

      <el-table-column label="操作" fixed="right" width="150" align="center">
        <template v-slot="scope">
          <el-button
              size="small"
              type="primary"
              @click="handleQuery(scope.row.stuCode)"
              :icon="Share"
          >必修课班级排名
          </el-button>
        </template>
      </el-table-column>
    </el-table>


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
      <el-table-column label="日期" prop="awardsTiem" align="center">
        <template v-slot="scope">
          <span>{{ (scope.row.awardsTiem || '- -') }}
        </span></template>
      </el-table-column>
      <el-table-column label="名称" prop="awardsName" align="center">
        <template v-slot="scope">
          <span>{{ (scope.row.awardsName || '- -') }}
          </span>
        </template>
      </el-table-column>
      <el-table-column label="等级" prop="awardsGrade" align="center">
        <template v-slot="scope">
          <span>{{
              (scope.row.awardsGrade || '- -')
            }}</span>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>
<script lang="ts">
import {useRouter} from "vue-router";
import {useRoute} from "vue-router";
import {
  CircleCheckFilled,
  Delete,
  Edit, Female,
  FolderRemove,
  InfoFilled, Iphone, Location, Postcard,
  Search,
  Share, Tickets,
  Upload,
  User,
  OfficeBuilding,
} from '@element-plus/icons-vue'
import axios from 'axios';
import {reactive, ref, getCurrentInstance, onMounted} from 'vue'
import {useCookies} from "vue3-cookies";
import {ElMessage} from "element-plus";
import {ElLoading} from 'element-plus'
const {cookies} = useCookies();
export default {
  name: 'stuDetails',
  components: {
    Postcard, Tickets, Location, Female, Iphone, InfoFilled, FolderRemove, CircleCheckFilled, User,
    Delete,
    Edit,
    Search,
    Share,
    Upload,
    OfficeBuilding,
  },
  data() {
    return {
      options: [],
      Share,
      Edit,
      Delete,
      Upload,
      search: '',
      selectOptions: [],
      selectedOption: '',
      size: 'mini',
      blockMargin: {
        margin: '10px 0',
      },
      iconStyle: {
        marginRight: '5px',
      },
      Search
    }
  },

  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const router = useRouter()
    const route = useRoute();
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
    const tableData = ref([])
    const Columns = ref([])
    let stuCode = route.params.stuCode

    let size = 'mini'
    const awadesDataList = ref([
      {}
    ])
    const goBack = () => {
      router.go(-1)
    }

//获取该同学获奖信息
    const getStuAwardsInfo = () => {
      proxy.$axios({
        url: '/api/api/s/stu/stuAwards/selectStuAwards',
        method: 'post',
        data: {
          stuCode: route.params.stuCode
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          awadesDataList.value = res.data.data
        }
      })
    }
//获取该同学个人成绩的科目信息信息
    const getTableHeader = () => {
      proxy.$axios({
        url: '/api/api/s/stu/stuInfo/queryStuIndividualCourses',
        method: 'post',
        data: {
          stuCode: route.params.stuCode
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          Columns.value = res.data.data
        }
      })
    }

    const getTableData = () => {
      proxy.$axios({
        url: '/api/api/s/stu/stuInfo/getStuGradeResult',
        method: 'post',
        data: {
          stuCode: route.params.stuCode
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          tableData.value = res.data.data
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
          stuCode: route.params.stuCode
        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          phone.value = res.data.data[0].phone
          stuUid.value = res.data.data[0].stuUid
          isPoverty.value = res.data.data[0].isPoverty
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
        } else {
          ElMessage({
            message: '数据请求失败！',
            type: 'error',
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
      getTableData(),
          getTableHeader()
    })
    const handleQuery = (code: string) => {
      router.push({
        name: 'viewRanking',
        params: {
          ccd: code,
        }
      })
    }
    return {
      goBack,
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
      awadesDataList,
      getStuInfo,
      getStuAwardsInfo,
      size,
      Edit,
      Delete,
      Share,
      Search,
      getTableData,
      getTableHeader,
      Columns,
      tableData,
      handleQuery,
    }
  }
}


</script>
<style scoped>

</style>
