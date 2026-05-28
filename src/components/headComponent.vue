<template>
  <div class="head_box">
    <div class="logo_box">
      <img class="logo_img" alt="logo" src="../image/nav/logo1.png" />
      <span>高校奖助学金评定管理平台</span>
    </div>
    <div class="tabs_box">
      <img class="bgimg" src="../image/nav/navbg.png" />

      <div class="toolbar">
        <img width="30" height="30" :src="imgSrc" />
        <!--            src="../image/nav/avatar.png"-->
        <el-dropdown>
          <span style="position: relative;">
            {{ userName }} 欢迎您！
          </span>
          <template #dropdown>
            <el-dropdown-menu effect="customized">
              <el-dropdown-item @click="cs()">个人中心</el-dropdown-item>
              <el-dropdown-item @click="dialogFormVisible = true">修改密码</el-dropdown-item>
              <el-dropdown-item @click="handleExitLogin()">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>

      </div>
      <div style="padding-left: 0.4rem;" class="time_box">
        <el-icon :size="50" style="vertical-align: middle;padding-left:2rem;color:#1364d0">
          <img width="40" height="40" src="../image/nav/image.png" />
        </el-icon>
        <span style="position: relative;">{{
          nowTimes
        }}</span>
      </div>
    </div>
  </div>
  <el-dialog v-model="dialogFormVisible" title="修改密码" draggable>
    <el-form :model="form" label-width="120px">
      <el-form-item label="用户名">
        <el-col :span="10">
          <el-input type="text" placeholder="用户名" v-model="form.name" autocomplete="off" />
        </el-col>
      </el-form-item>
      <el-form-item label="密码">
        <el-col :span="10">
          <el-input type="text" placeholder="密码" v-model="form.pwd" autocomplete="off" />
        </el-col>
      </el-form-item>
      <el-form-item label="确认密码">
        <el-col :span="10">
          <el-input type="text" placeholder="确认密码" v-model="form.repwd" autocomplete="off" />
        </el-col>
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="dialogFormVisible = false"> 取消修改</el-button>
        <el-button type="primary" @click="dialogFormVisible = false">
          确认修改
        </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script>
import { ElMessage, ElMessageBox, ElTabs } from 'element-plus'
import { ref, getCurrentInstance, onMounted } from 'vue'
import { useCookies } from "vue3-cookies";
import { useRouter } from "vue-router";
import { timeFormate } from '../utils/utils'
import admin from '../image/nav/man.svg'
import shopping from '../image/nav/shopping.svg'
import teacher from '../image/nav/teacher.svg'
import af from '../image/nav/af.svg'
import nakamoto from '../image/nav/nakamoto.svg'
import avatar from '../image/nav/woman.svg'


import {
  Timer,
  AlarmClock,
  Calendar
} from '@element-plus/icons-vue'


const { cookies } = useCookies();

export default {
  name: 'HeadComponent',
  components: {
    Timer,
    AlarmClock,
    Calendar,


  },
  setup() {
    const userName = ref(cookies.get('userName') || '')
    // @ts-ignore
    const { proxy } = getCurrentInstance()
    const nowTimes = ref('');
    const imgSrc = ref('')
    const rstatus = ref('')
    const dialogFormVisible = ref(false)
    const router = useRouter()
    const form = ref({
      name: "",
      pwd: "",
      repwd: "",
    })
    const cs = () => {
      router.push('/404')
    }
    const handleExitLogin = () => {
      ElMessageBox.confirm(
        '该操作会退出系统、是否确认退出?',
        '平台提示：',
        {
          confirmButtonText: '确认',
          cancelButtonText: '取消',
          type: 'warning',
        }
      )
        .then(() => {
          cookies.remove('userToken')
          cookies.remove('userName')
          cookies.remove('stuCode')
          cookies.remove('roleId')
          cookies.remove('userRoleId')
          cookies.remove('userRoleIdLN')
          cookies.clear
          window.sessionStorage.removeItem("userRoleId")
          window.sessionStorage.removeItem("userRoleIdLN")
          window.sessionStorage.clear()
          localStorage.clear()
          console.info("清除数据检验"+cookies.get("userRoleId")+"/"+window.sessionStorage.getItem("userRoleId"))
          if (cookies.get('stuCode') === null&&cookies.get('userName')===null) {
            ElMessage({
              type: 'success',
              message: '已退出登录',
            })
            router.push('/')
          }
          router.push('/')
        })
        .catch(() => {
        })


    }

    const onCollapse = () => {
      if (state.isCollapse) {
        state.asideWidth = '240px'
        state.isCollapse = false
      } else {
        state.isCollapse = true
        state.asideWidth = '64px'
      }
    }
    // const getUserRole = () => {
    //   proxy.$axios({
    //     url: '/api/api/s/sys/sysRole/findRoleByUserId',
    //     method: 'get',
    //     params: {
    //       account: cookies.get("stuCode")
    //     }
    //   }).then((res) => {
    //     if (res.data.code == 1000) {
    //       for (let i = 0; i < res.data.data.length; i++) {
    //         rstatus.value = res.data.data[i].role_id

    //       }
    //       //console.log(rstatus.value)
    //       if (rstatus.value === '0000') {
    //         imgSrc.value = admin
    //       } else if (rstatus.value === '1111') {
    //         imgSrc.value = shopping
    //       } else if (rstatus.value === '2222') {
    //         imgSrc.value = teacher
    //       } else if (rstatus.value === '3333') {
    //         imgSrc.value = af
    //       } else if (rstatus.value === '4444') {
    //         imgSrc.value = nakamoto
    //       } else {
    //         imgSrc.value = avatar
    //       }

    //     }
    //   })
    // }
    const onNowTimes = () => {
      setInterval(() => {
        nowTimes.value = timeFormate(new Date());
      }, 1000);
    }
    onMounted(() => {
      onNowTimes()
      //getUserRole()
      rstatus.value = cookies.get('userRoleId') === null ? window.sessionStorage.getItem('userRoleId') : cookies.get('userRoleId')
      if (rstatus.value === '0000') {
        imgSrc.value = admin
      } else if (rstatus.value === '1111') {
        imgSrc.value = shopping
      } else if (rstatus.value === '2222') {
        imgSrc.value = teacher
      } else if (rstatus.value === '3333') {
        imgSrc.value = af
      } else if (rstatus.value === '4444') {
        imgSrc.value = nakamoto
      } else {
        imgSrc.value = avatar
      }
    })

    return {
      userName,
      handleExitLogin,
      nowTimes,
      onCollapse,
      imgSrc,
      rstatus,
      dialogFormVisible,
      form,
      cs,
    }
  }
}
</script>

<style lang="scss">
.head_box {
  width: 100%;
  height: 100%;
  display: flex;
  background: linear-gradient(90deg, rgba(113, 113, 253, 0.98), rgba(131, 131, 252, 0.97));

  .logo_box {

    width: 300px;
    height: 100%;
    position: relative;
    float: left;
    cursor: pointer;
    text-align: center;
    box-sizing: border-box;
    padding: 5px 10px;
    font-size: 18px;
    color: #FFFFFF;
    display: flex;
    justify-content: center;
    align-items: center;

    .logo_img {
      height: 50px;
      width: 50px;
      // margin-left: -10px;
      // height: 100%;
      vertical-align: middle;
    }

    .logo {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      margin: auto;
      width: 80%;
    }
  }

  .tabs_box {
    position: relative;
    flex: 1;
    width: calc(100% - 40px);
    float: left;
    margin-left: 10px;

    .bgimg {
      position: absolute;
      width: 100%;
      height: 70%;
      top: 15px;
      right: 1px;
    }

    .toolbar {
      float: right;
      position: relative;
      display: flex;
      align-items: center;
      right: 20px;
      height: 100%;

    }

    .time_box {
      float: right;
      align-items: center;
      right: 40px;
      height: 100%;
      --el-dropdown-menu-box-shadow: var(--el-box-shadow-light);
      --el-dropdown-menuItem-hover-fill: var(--el-color-primary-light-9);
      --el-dropdown-menuItem-hover-color: var(--el-color-primary);
      --el-dropdown-menu-index: 10;
      display: inline-flex;
      position: relative;
      color: var(--el-text-color-regular);
      font-size: var(--el-font-size-base);
      line-height: 1;
      vertical-align: top;

      .el-icon {
        cursor: pointer;
        margin-right: 10px;
      }
    }
  }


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
</style>
