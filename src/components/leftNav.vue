<template>
  <el-row :style="containerHeight">
    <el-col :span="25" style="align-content: flex-end">
      <el-menu popper-effect="dark" :close-on-click-outside="true" collapse-transition :unique-opened="true"
        class="el-menu-vertical-demo" @open="handleOpen" @close="handleClose" :router="true">
        <el-sub-menu index="1">
          <template #title>
            <el-icon>
              <User />
            </el-icon>
            <span>综合学生管理</span>
          </template>
          <el-menu-item index="/particulars" id="ifDisplay"
            v-if="rstatus === '1111' || rstatus === '0000' ? true : false">
            学生个人详情
          </el-menu-item>
          <el-menu-item index="/classStudentInfo"
            v-if="rstatus === '0000' || rstatus === '2222' || rstatus === '3333' || rstatus === '4444' ? true : false">
            班级学生详情
          </el-menu-item>
          <el-menu-item index="/classGradeInfo"
            v-if="rstatus === '0000' || rstatus === '2222' || rstatus === '3333' || rstatus === '4444' ? true : false">
            班级学生成绩
          </el-menu-item>
          <el-menu-item index="/povertyStorageList"
            v-if="rstatus === '0000' || rstatus === '2222' || rstatus === '3333' || rstatus === '4444' ? true : false">
            贫困入库学生
          </el-menu-item>
        </el-sub-menu>


        <el-sub-menu index="2">
          <template #title>
            <el-icon>
              <TrophyBase />
            </el-icon>
            <span>奖助学金管理</span>
          </template>
          <el-menu-item index="/evaluateTypeView" v-if="rstatus === '2222' ? true : false">
            奖助学金配置查看
          </el-menu-item>
          <el-menu-item index="/evaluateTypeList"
            v-if="rstatus === '0000' || rstatus === '3333' || rstatus === '4444' ? true : false">
            奖助学金评定配置
          </el-menu-item>
          <el-menu-item index="/applicationReport" v-if="rstatus === '0000' || rstatus === '4444' ? true : false">
            奖助学金申请报表
          </el-menu-item>


          <el-sub-menu index="2-2"
            v-if="rstatus === '0000' || rstatus === '2222' || rstatus === '3333' || rstatus === '4444' ? true : false">
            <template #title>各类奖助学金审核</template>

            <el-menu-item index="/teacherProcess" v-if="rstatus === '0000' || rstatus === '2222' ? true : false">
              奖学金审核(班)
            </el-menu-item>

            <el-menu-item index="/academyProcess" v-if="rstatus === '0000' || rstatus === '3333' ? true : false">
              奖学金审核(院)
            </el-menu-item>
            <el-menu-item index="/affairsOfficeProcess" v-if="rstatus === '0000' || rstatus === '4444' ? true : false">
              奖学金审核(校)
            </el-menu-item>

          </el-sub-menu>
          <el-sub-menu index="2-3" v-if="rstatus === '1111' || rstatus === '0000' ? true : false">
            <template #title>各类奖助学金申请</template>
            <el-menu-item index="/scholarshipTypeView"
              v-if="rstatus === '1111' || rstatus === '0000' ? true : false">奖助学金申请
            </el-menu-item>
            <el-menu-item index="/myApplyFor" v-if="rstatus === '1111' || rstatus === '0000' ? true : false">关于我的申请
            </el-menu-item>
          </el-sub-menu>
        </el-sub-menu>

        <el-sub-menu index="3"
          v-if="rstatus === '0000' || rstatus === '2222' || rstatus === '3333' || rstatus === '4444' ? true : false">
          <template #title>
            <el-icon>
              <document />
            </el-icon>
            <span>课程信息管理</span>
          </template>
          <el-menu-item index="/curriculumList"
            v-if="rstatus === '0000' || rstatus === '2222' || rstatus === '3333' || rstatus === '4444' ? true : false">
            班级专业课查看
          </el-menu-item>
          <el-menu-item index="/classCurriculumUploaded"
            v-if="rstatus === '0000' || rstatus === '3333' || rstatus === '4444' ? true : false">班级专业课设置
          </el-menu-item>
        </el-sub-menu>

        <el-sub-menu index="4">
          <template #title>
            <el-icon>
              <ChatLineSquare />
            </el-icon>
            <span>公告信息管理</span>
          </template>
          <el-menu-item index="/noticeListView"
            v-if="rstatus === '1111' || rstatus === '2222' || rstatus === '3333' || rstatus === '' ? true : false">公告信息查看
          </el-menu-item>
          <el-menu-item index="/noticeList" v-if="rstatus === '0000' || rstatus === '4444' ? true : false">公告信息查看
          </el-menu-item>
          <el-menu-item index="/noticeRelease"
            v-if="rstatus === '0000' || rstatus === '3333' || rstatus === '4444' ? true : false">公告信息发布
          </el-menu-item>
        </el-sub-menu>


        <el-sub-menu index="5" v-if="rstatus === '0000' || rstatus === '3333' || rstatus === '4444' ? true : false">
          <template #title>
            <el-icon>
              <setting />
            </el-icon>
            <span>统一平台管理</span>
          </template>
          <el-menu-item index="/sysUserInfo"
            v-if="rstatus === '0000' || rstatus === '3333' || rstatus === '4444' ? true : false">
            用户管理
          </el-menu-item>
          <el-menu-item index="/sysRoleInfo"
            v-if="rstatus === '0000' || rstatus === '3333' || rstatus === '4444' ? true : false">
            角色管理
          </el-menu-item>
          <el-menu-item index="/sysPermissionInfo"
            v-if="rstatus === '0000' || rstatus === '3333' || rstatus === '4444' ? true : false">
            权限管理
          </el-menu-item>

        </el-sub-menu>
      </el-menu>
      <img zIndex="99" width="180" height="180" align="center" style="margin-top: 10px" alt="logo"
        src="../image/nav/image.png">
    </el-col>
  </el-row>
</template>

<script lang="ts">
import {
  Document,
  Menu as IconMenu,
  Location,
  Setting,
  ChatLineSquare,
  TrophyBase,
  User,
} from '@element-plus/icons-vue'
import { el } from 'element-plus/es/locale';
import { computed, onMounted, reactive, ref, getCurrentInstance, onBeforeMount } from 'vue'
import { useRouter } from 'vue-router'
import { useCookies } from "vue3-cookies";
//引入自己封装的用户权限请求
import { getUserRoleInfo } from "../api/getUseRole";
const { cookies } = useCookies();
export default {
  components: {
    Document,
    IconMenu,
    Location,
    User,
    ChatLineSquare,
    TrophyBase,
    Setting,
  },
  data() {
    return {}
  },
  setup: function () {
    // @ts-ignore
    const { proxy } = getCurrentInstance()
    const router = useRouter()

    const rstatus = ref('')
    const handleOpen = (key: string, keyPath: string[]) => {
      console.log(key, keyPath)
    }
    const handleClose = (key: string, keyPath: string[]) => {
      console.log(key, keyPath)
    }
    const containerHeight = computed(() => {
      var doHeight = document.documentElement.clientHeight;
      return {
        height: doHeight + 'px',
      }
    })

    // const getUserRole = () => {
    //   proxy.$axios({
    //     url: '/api/api/s/sys/sysRole/findRoleByUserId',
    //     method: 'get',
    //     params: {
    //       account: cookies.get("stuCode")
    //     }
    //   }).then((res: any) => {
    //     if (res.data.code == 1000) {
    //       for (let i = 0; i < res.data.data.length; i++) {
    //         rstatus.value = res.data.data[i].role_id
    //         cookies.set("userRoleIdLN", res.data.data[i].role_id);
    //         window.sessionStorage.setItem("userRoleIdLN", res.data.data[i].role_id);
    //         console.info("查询用户权限-不同权限有不同导航当前为>>>:" + rstatus.value + "~-使用cookies/window.sessionStorage缓存权限：" + cookies.get("userRoleIdLN") + "/" + window.sessionStorage.getItem("userRoleIdLN"));
    //       }

    //     }
    //   })
    // }
    const stuCode = cookies.get("stuCode");
    if (stuCode) {
      getUserRoleInfo({ account: stuCode }).then((res: any) => {
        if (res.data.code == 1000) {
          for (let i = 0; i < res.data.data.length; i++) {
            rstatus.value = res.data.data[i].role_id
            cookies.set("userRoleIdLN", res.data.data[i].role_id);
            window.sessionStorage.setItem("userRoleIdLN", res.data.data[i].role_id);
            console.info("查询用户权限-不同权限有不同导航当前为>>>:" + rstatus.value + "~-使用cookies/window.sessionStorage缓存权限：" + cookies.get("userRoleIdLN") + "/" + window.sessionStorage.getItem("userRoleIdLN"));
          }

        }
      })
    };
   
    onMounted(
      () => {

        if (cookies.get("userRoleId") != null) {
          rstatus.value = cookies.get("userRoleId")
          return rstatus.value
        } else if (window.sessionStorage.getItem("userRoleId") != null) {
          rstatus.value = window.sessionStorage.getItem("userRoleId") + ""
          return rstatus.value
        } else {
          console.info("获取权限_兜底")
          getUserRoleInfo //生产数据
          //return rstatus.value = '4444'//测试数据
        }

      }
    )

    return {
      getUserRoleInfo,
      onMounted,
      onBeforeMount,
      cookies,
      rstatus,
      router,
      handleOpen,
      handleClose,
      containerHeight,
     
    }
  },
}


</script>
<style lang="scss">
.el-row {
  background-color: #F9F9FC;
}

.el-col {
  flex: 1;
  display: flex;
  flex-direction: column;
}
</style>
