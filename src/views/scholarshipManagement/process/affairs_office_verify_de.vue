<template>
  <div style="height: 80%; background: #fff; padding: 16px">
    <div style="margin-bottom: 1px; text-align: left">
      <el-button type="primary" @click="downLoad"> 下载申请表</el-button>
      <el-button type="primary" @click="goPreview"> 预览申请表</el-button>
<!--       <el-button type="primary" @click="goStuDetails"> 查看该同学详细信息</el-button>-->
      <el-button type="primary" @click="getByAverageGPASort"> 查看系统推荐人信息</el-button>
      <!--      <el-button type="primary" @click="dialogFormVisible = true"> 审核及定级</el-button>-->
    </div>
    <el-divider>
      申 请 信 息
    </el-divider>
    <div>
      <el-form :model="form" label-width="100px">
        <el-row :gutter="24">
          <el-col :span="6">
            <el-form-item label="姓名">
              <el-input disabled
                        v-model="form.stuName"
                        placeholder="请输入"/>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label="性别">
              <el-input disabled
                        v-model="form.stuSex"
                        placeholder="请输入"/>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label="入学时间">
              <el-date-picker disabled
                              v-model="form.intake"
                              type="date"
                              placeholder="请选择"
              />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="出生年月">
              <el-date-picker disabled
                              v-model="form.time"
                              type="date"
                              placeholder="请选择"/>
            </el-form-item>
          </el-col>
        </el-row>


        <!--行2-->
        <el-row :gutter="24">
          <el-col :span="6">
            <el-form-item label="学号">
              <el-input disabled
                        v-model="form.stuCode"
                        placeholder="请输入"/>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="所在班级">
              <el-input disabled
                        v-model="form.gradeClass"
                        placeholder="请输入"/>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="民族">
              <el-input disabled
                        v-model="form.nation"
                        placeholder="请输入"/>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="政治面貌">
              <el-input disabled
                        v-model="form.politicalOutlook"
                        placeholder="请输入"/>
            </el-form-item>
          </el-col>
        </el-row>

        <!--行3-->
        <el-row :gutter="24">
          <el-col :span="6">
            <el-form-item label="成绩排名">
              <el-input disabled
                        v-model="form.classRank"
                        placeholder="请输入"/>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="综合排名">
              <el-input disabled
                        v-model="form.ranking"
                        placeholder="请输入"/>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="必修课门数">
              <el-input disabled
                        v-model="form.requiredNum"
                        placeholder="请输入"/>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="必修课及格数">
              <el-input disabled
                        v-model="form.requiredPass"
                        placeholder="请输入"/>
            </el-form-item>
          </el-col>
        </el-row>

        <!--行4-->
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="身份证号码">
              <el-input disabled
                        v-model="form.stuUid"
                        placeholder="请输入"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="联系电话">
              <el-input disabled
                        v-model="form.phone"
                        placeholder="请输入"/>
            </el-form-item>
          </el-col>
        </el-row>


        <!--行5-->
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="班级信息">
              <el-input disabled
                        v-model="form.academy"
                        placeholder="请输入"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="曾获何种奖励">
              <el-input disabled
                        v-model="form.awards"
                        placeholder="请输入"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="申请理由">
              <el-input type="textarea" :autosize="{minRows: 4, maxRows: 6}" disabled
                        v-model="form.reason"
                        placeholder="请输入"/>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

    </div>
  </div>

  <el-dialog
      v-model="dialogVisible"
      @opened="handleOpened"
      title="申请表预览"
      width="1000px"
      top="5vh"
  >
    <div class="docWrap">
      <div ref="file"></div>
    </div>
  </el-dialog>

  <el-dialog v-model="dialogFormVisible" title="审核定级页" draggable>
    <el-form :model="form1">
      <el-form-item label="是否通过" :label-width="formLabelWidth">
        <el-select v-model="form1.applyForSchedule" placeholder="请选择是否给予通过">
          <el-option label="允与通过" value="4"/>
          <el-option label="不允通过" value="3"/>
        </el-select>

      </el-form-item>


      <el-form-item label="审核意见" :label-width="formLabelWidth">
        <el-input type="textarea" :autosize="{minRows: 3, maxRows: 5}" placeholder="请输入审核意见"
                  v-model="form1.stuAffairsOfficeOpinion"
                  autocomplete="off"/>
      </el-form-item>
      <el-form-item>
        <el-button @click="dialogFormVisible = false">取消审核</el-button>
        <el-button type="primary" @click="handlereCommSubmit">提交审核</el-button>
      </el-form-item>
    </el-form>

  </el-dialog>
  <el-dialog v-model="RecommendTable" title="推荐信息表" width="90%" modal>
    <el-divider>
      系 统 生 成 推 荐 人 信 息 (按 平 均 学 分 绩 点 要 求 筛 选 符 合 人 选)
    </el-divider>
    <el-table :show-overflow-tooltip="true" :data="ByAverageGPASortList" style="width: 100%">
      <el-table-column label="建议推荐等级" type="index" width="60" align="center"/>

      <el-table-column label="学院" prop="academy" align="center">
        <template v-slot="scope">
          <span>{{ (scope.row.academy || '- -') }}
          </span>
        </template>
      </el-table-column>
      <el-table-column label="班级" prop="stuCode" align="center">
        <template v-slot="scope">
          <span>{{ (scope.row.gradeClass || '- -') }}
          </span>
        </template>
      </el-table-column>
      <el-table-column label="身份证号码" prop="stuUid" align="center">
        <template v-slot="scope">
          <span>{{ (scope.row.stuUid || '- -') }}
          </span>
        </template>
      </el-table-column>
      <el-table-column label="学号" prop="stuCode" align="center">
        <template v-slot="scope">
          <span>{{ (scope.row.stuCode || '- -') }}
          </span>
        </template>
      </el-table-column>

      <el-table-column label="姓名" prop="stuName" align="center" width="120">
        <template v-slot="scope">
          <span>{{ (scope.row.stuName || '- -') }}
          </span>
        </template>
      </el-table-column>

      <el-table-column label="职务" prop="duties" align="center">
        <template v-slot="scope">
          <span>{{ (scope.row.duties || '- -') }}</span>
        </template>
      </el-table-column>

      <el-table-column label="是否贫困入库" prop="isPoverty" align="center">
        <template v-slot="scope">
          <span>{{ (scope.row.isPoverty || '- -') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="平均学分绩点" prop="averageGPA" align="center">
        <template v-slot="scope">
          <span>{{ (scope.row.averageGPA || '- -') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="联系电话" prop="phone" align="center">
        <template v-slot="scope">
          <span>{{ (scope.row.phone || '- -') }}</span>
        </template>
      </el-table-column>

    </el-table>


  </el-dialog>

</template>

<script>
import {exportWordImage, getWordImage} from "@/utils/exportFile";
import {getCurrentInstance, onMounted, ref} from "vue";
import {useRoute, useRouter} from "vue-router";
import ava from "@/image/yz.png";
import {ElMessage} from "element-plus";
import {useCookies} from "vue3-cookies";
import {ElLoading} from 'element-plus'

const {cookies} = useCookies();
export default {
  name: "teacher_verify",

  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const route = useRoute();
    const router = useRouter();
    const dialogVisible = ref(false);
    const dialogFormVisible = ref(false)
    const RecommendTable = ref(false)
    const formLabelWidth = '140px'
    const htmlTitle = "申请表"
    const ByAverageGPASortList = ref([])
    const vid = route.params.vid;
    const afidv = route.params.afid;
    const uid = route.params.uid;
    const form1 = ref({
      applyForSchedule: "",
      stuAffairsOfficeOpinion: "",
    })
    const imgSize = {
      imgPath: [150, 150],
      imgPath1: [550, 250],
    };
    const scholarshipVerify = {
      name: "(样)xx学院奖学金申请表",
      time: "2000.4.20",
      stuName: "(样)张三",
      stuSex: "(样)男",
      nation: "(样)汉族",
      politicalOutlook: "(样)群众",
      intake: "2020.09.01",
      stuCode: "(样)201900000000000000",
      stuUid: "(样)201900000000000000",
      phone: "(样)13800000000",
      speciality: "(样)通信工程",
      gradeClass: "(样)2019级",
      academy: "",
      awards: [
        {awardsTiem: "2024-01-01", awardsGrade: "国家级", awardsName: "测试"},
        {awardsTiem: "2024-01-02", awardsGrade: "国家级", awardsName: "测试"}],
      yz: ava,
      reason: "(样)我以最诚挚的态度，向学院申请奖学金的机会。",
      requiredNum: "(样)11",
      requiredPass: "(样)11",
      classRank: "(样)3/46",
      ranking: "(样)6/46",
      qianzi: "(样)张三",
      zy: "(样)2023",
      zm: "(样)05",
      zd: "(样)12",
      xyyj: "同意该同学申请",
      xyy: "(样)2023",
      xym: "(样)05",
      xyd: "(样)12",
      xxyj: "不同意该同学申请",
      xxy: "(样)2023",
      xxm: "(样)05",
      xxd: "(样)12",

    }

    const form = ref({
      name: "",
      time: "",
      stuName: "",
      stuSex: "",
      nation: "",
      politicalOutlook: "",
      intake: "",
      stuCode: "",
      stuUid: "",
      phone: "",
      speciality: "",
      gradeClass: "",
      academy: "",
      awards: [
        {awardsTiem: "2024-01-01", awardsGrade: "国家级", awardsName: "测试"},
        {awardsTiem: "2024-01-02", awardsGrade: "国家级", awardsName: "测试"}],
      classRank: "",
      ranking: "",
      requiredNum: "",
      requiredPass: "",
      reason: "",
    })
    const get = () => {
      proxy.$axios({
        url: '/api/api/s/scholarship/applicationRecord/selectApplicationRecordByApplyForid',
        method: 'post',
        data: {
          applyForId: afidv
        }
      }).then((resp) => {

        if (resp.data.code == 1000) {
          scholarshipVerify.xyyj = resp.data.data[1].acdemy_opinion
          scholarshipVerify.xyy = resp.data.data[1].academy_verify_date.substring(0, 4)
          scholarshipVerify.xym = resp.data.data[1].academy_verify_date.substring(5, 7)
          scholarshipVerify.xyd = resp.data.data[1].academy_verify_date.substring(8, 9)
          scholarshipVerify.xxyj = resp.data.data[1].stu_affairs_office_opinion
          scholarshipVerify.xxy = resp.data.data[1].affairs_verify_date.substring(0, 4)
          scholarshipVerify.xxm = resp.data.data[1].affairs_verify_date.substring(5, 7)
          scholarshipVerify.xxd = resp.data.data[1].affairs_verify_date.substring(8, 9)
        }
      })

    }
    const getApplyForInfo = () => {
      const loading = ElLoading.service({
        lock: true,
        text: '数据加载ing....',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      proxy.$axios({
        url: '/api/api/s/scholarship/applicationInfo/selectApplicationInfoByApplyForId',
        method: 'post',
        data: {
          afid: afidv
        }
      }).then((res) => {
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
            form.value.speciality = res.data.data[i].speciality
            form.value.academy = res.data.data[i].academy + res.data.data[i].speciality + res.data.data[i].gradeClass
            form.value.reason = res.data.data[i].reason
            form.value.gradeClass = res.data.data[i].gradeClass
            form.value.time = res.data.data[i].stuUid.substring(6, 10) + "-" + res.data.data[i].stuUid.substring(10, 12) + "-" + res.data.data[i].stuUid.substring(12, 14)
            form.value.classRank = res.data.data[i].classRank
            form.value.ranking = res.data.data[i].ranking
            form.value.requiredNum = res.data.data[i].requiredNum
            form.value.requiredPass = res.data.data[i].requiredPass


            scholarshipVerify.stuSex = res.data.data[i].stuSex
            scholarshipVerify.stuName = res.data.data[i].stuName
            scholarshipVerify.nation = res.data.data[i].nation
            scholarshipVerify.politicalOutlook = res.data.data[i].politicalOutlook
            scholarshipVerify.intake = res.data.data[i].intake
            scholarshipVerify.stuCode = res.data.data[i].stuCode
            scholarshipVerify.stuUid = res.data.data[i].stuUid
            scholarshipVerify.phone = res.data.data[i].phone
            scholarshipVerify.speciality = res.data.data[i].speciality
            scholarshipVerify.academy = res.data.data[i].academy + res.data.data[i].speciality + res.data.data[i].gradeClass
            scholarshipVerify.reason = res.data.data[i].reason
            scholarshipVerify.gradeClass = res.data.data[i].gradeClass
            scholarshipVerify.time = res.data.data[i].stuUid.substring(6, 10) + "-" + res.data.data[i].stuUid.substring(10, 12)
            scholarshipVerify.requiredNum = res.data.data[i].requiredNum
            scholarshipVerify.requiredPass = res.data.data[i].requiredPass
            scholarshipVerify.classRank = res.data.data[i].classRank
            scholarshipVerify.ranking = res.data.data[i].ranking
            scholarshipVerify.qianzi = res.data.data[i].stuName
            scholarshipVerify.zy = res.data.data[i].data.substring(0, 4)
            scholarshipVerify.zm = res.data.data[i].data.substring(5, 7)
            scholarshipVerify.zd = res.data.data[i].data.substring(8, 9)

          }


        } else {
          ElMessage({
            message: "获取申请数据失败" + res.data.msg,
            type: 'error'
          })
        }
      }).finally(() => {
        setTimeout(() => {
          loading.close()
        }, 500)
      })
    }
    // 根据平均绩点排序获取推荐人信息
    const getByAverageGPASort = () => {
      RecommendTable.value = true // 设置推荐表格显示为true
      // 显示加载ing...
      const loading = ElLoading.service({
        lock: true,
        text: '数据加载ing....',
        background: 'rgba(0, 0, 0, 0.7)',
      })

      // 调用后端接口获取推荐人信息
      proxy.$axios({
        url: '/api/api/autoEvaluate/getByAverageGPASort',
        method: 'get',
        params: {
          acspclcode: uid.toString().substring(0, 9), // 获取当前班主任的账号
          eid: 1 // 奖学金类型为1
        }
      }).then((res) => {
        if (res.data.code == 200) {
          // 成功获取系统生成的推荐人信息
          ElMessage({
            type: 'success',
            message: '成功获取系统生成的推荐人信息！'
          })
          ByAverageGPASortList.value = res.data.data // 更新推荐人信息列表为后端返回的数据
        } else {
          // 获取系统生成的推荐人信息失败
          ElMessage({
            message: "获取系统生成的推荐人信息失败" + res.data.msg,
            type: 'error'
          })
        }
      }).finally(() => {
        // 隐藏加载ing...
        setTimeout(() => {
          loading.close()
        }, 2000)
      })
    }


    onMounted(() => {
      getApplyForInfo()
      get()
      //etByAverageGPASort()
    })

    const downLoad = () => {
      exportWordImage(
          "/static/templatefile/sqcs4.docx",
          scholarshipVerify,
          htmlTitle,
          imgSize
      );
    }
    const goPreview = () => {
      dialogVisible.value = true;
    }
    const goStuDetails = () => {
      router.push({
        name: 'stuDetailInfo',
        params: {
          stuCode: form.value.stuCode,
        }
      })
    }
    const handlereCommSubmit = () => {
      proxy.$axios({
        url: '/api/api/s/scholarship/applicationRecord/updateByVerifyAffairsOffice',
        method: 'post',
        data: {
          id: vid,
          stuAffairsOfficeOpinion: form1.value.stuAffairsOfficeOpinion,
          applyForSchedule: form1.value.applyForSchedule,
        }
      }).then((res) => {
        if (res.data.code == 1000) {
          ElMessage({
            type: 'success',
            message: '已成功审核！'
          })
          dialogFormVisible.value = false;
          router.push("/affairsOfficeProcess")
        } else {
          ElMessage({
            message: "审核失败" + res.data.msg,
            type: 'error'
          })
          router.push("/affairsOfficeProcess")
        }
        dialogFormVisible.value = false;
      })

    }
    const handleOpened = () => {
      getWordImage(
          "/static/templatefile/sqcs4.docx",
          scholarshipVerify,
          imgSize,
          proxy.$refs.file
      );
    }
    return {
      form,
      form1,
      vid,
      uid,
      afidv,
      route,
      router,
      goPreview,
      downLoad,
      handleOpened,
      dialogVisible,
      htmlTitle,
      imgSize,
      goStuDetails,
      getApplyForInfo,
      get,
      getByAverageGPASort,
      scholarshipVerify,
      ByAverageGPASortList,
      dialogFormVisible,
      handlereCommSubmit,
      formLabelWidth,
      RecommendTable,

    };
  }
}
</script>

<style scoped>
.btn {
  float: left;
  margin: 0 0 24px;
}

body {
  margin: 0;
}

.example-showcase .el-loading-mask {
  z-index: 9;
}

.docWrap {
  height: 700px;
  overflow: auto;
  clear: both;
}

el-button {
  margin-right: 15px;
}

el-select {
  width: 300px;
}

el-input {
  width: 300px;
}

.dialog-footer button:first-child {
  margin-right: 10px;
}
</style>

