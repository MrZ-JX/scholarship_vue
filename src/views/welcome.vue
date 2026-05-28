<template>
  <el-divider content-position="right">   {{ hitokoto }}  </el-divider>
  <el-card :shadow="shadow">
    <div class="home-header">
      <div class="home-header-greetings">
        <div class="greetings-text">{{ username }} {{ hello }}</div>
        希望您轻松又愉快，逍遥又自在！<br />
        <div class="greetings-weather">当前校园天气：
          <el-icon :size="18" style="vertical-align: center;color:#35e1ac">
            <PartlyCloudy />
          </el-icon>
          {{ cap }}  
          {{ temp }}°C
          |
          <el-icon :size="18" style="vertical-align: center;color:#2969be">
            <Ship />
          </el-icon>
          {{ pvdrWindDir }}   {{
            aqiSeverity
          }}<br />
          <span>{{ safetyGuide }}</span>
          <a href="https://www.msn.cn/zh-cn/weather" target="_blank"> --数据来源</a><br /><br />

        </div>

      </div>
      <div class="home-header-avatar">

        <img src="../image/welcome3.png" />

      </div>
    </div>
  </el-card>


  <div class="home-main">
    <div class="home-main-card">
      <el-divider>
        快 捷 入 口
      </el-divider>
      <el-card v-for="(card, index) in cards" :key="index" :shadow="shadow"
        :style="{ flex: 1, padding: '2rem 0', marginLeft: index == 0 ? '0' : '0.3rem' }">
        <div @click="btnFunShortcuts(card.fun)">
          <div class="main-card-value">
            <el-icon :color="card.color" style="vertical-align: middle;">
              <component :is="card.icon"></component>
            </el-icon>
          </div>
          <div class="main-card-text">{{ card.name }}</div>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script>

import { reactive, ref, onMounted, toRefs, getCurrentInstance } from 'vue'
import { useCookies } from "vue3-cookies";
import { timeAddress } from '../utils/utils'
//引入自己封装的用户权限请求
import { getUserRoleInfo } from "../api/getUseRole";
import yz from '@/image/yz.png'
import {
  AddLocation,
  Coin,
  Collection,
  Microphone,
  Histogram,
  HelpFilled,
  FullScreen,
  CircleCheckFilled,
  Sunny,
  PartlyCloudy,
  Ship
} from '@element-plus/icons-vue'
import { useRouter } from "vue-router";

const { cookies } = useCookies();
export default {
  name: 'welcomePage',
  components: {
    AddLocation,
    Coin,
    Collection,
    Microphone,
    Histogram,
    HelpFilled,
    FullScreen,
    CircleCheckFilled,
    Sunny,
    PartlyCloudy,
    Ship
  },
  setup() {
    // @ts-ignore
    const { proxy } = getCurrentInstance()
    const router = useRouter()
    const userName = ref(cookies.get('userName') || '')
    const roleId = ref('')
    const hello = ref('')
    const temp = ref('')
    const cap = ref('')
    const pvdrWindDir = ref('')
    const aqiSeverity = ref('')
    const safetyGuide = ref('')
    const hitokoto = ref('')
    hello.value = timeAddress()
    const state = reactive({
      username: cookies.get('userName') == null ? '未登录' : cookies.get('userName'),
      shadow: 'always',
      todoList: [],
      cards: [],
    })

    const {
      username, shadow, todoList, cards
    } = toRefs(state)
    const TS = () => {
      ElNotification({
        title: 'MRZScholarship平台提示',
        message: userName.value + hello.value + '欢迎您使用高校奖助学金评定管理平台！',
        type: 'success',
        duration: 2000,
      })
    }

    const stuCode = cookies.get("stuCode");
    if (stuCode) {
      getUserRoleInfo({ account: stuCode }).then((res) => { 
        if (res.data.code == 1000) {
          for (let i = 0; i < res.data.data.length; i++) {
            let roleId = res.data.data[i].role_id || ""
            cookies.set("userRoleId", roleId);
            window.sessionStorage.setItem("userRoleId", roleId);
            console.log("login_____roleId:"+roleId);
            console.info("测试封装的TS>>>:" + roleId + "~-使用cookies/window.sessionStorage缓存权限：" + cookies.get("userRoleId") + "/" + window.sessionStorage.getItem("userRoleId"));
            onCards(roleId)
          }
          router.push('/home')
        }
      });
    };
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
    //         let roleId = res.data.data[i].role_id || ""
    //         cookies.set("userRoleId", roleId);
    //         window.sessionStorage.setItem("userRoleId", roleId);
    //         console.info("查询用户权限-不同权限有不同快捷入口当前为>>>:" + roleId + "~-使用cookies/window.sessionStorage缓存权限：" + cookies.get("userRoleId") + "/" + window.sessionStorage.getItem("userRoleId"));
    //         onCards(roleId)
    //       }
    //       router.push('/home')
    //     }
    //   })
    // };

    const onCards = (roleId) => {

      if (roleId === '1111') {
        state.cards = [
          { name: '个人详情信息', icon: 'Collection', color: '#006000', fun: 'studentDetail' },
          { name: '公告信息查看', icon: 'HelpFilled', color: '#f56c6c', fun: 'notice1' },
          { name: '奖助学金申请', icon: 'AddLocation', color: '#0084ff', fun: 'applyFor' },
          { name: '关于我的申请', icon: 'Coin', color: '#63ba4d', fun: 'schedule' },
          { name: '反馈建议留言', icon: 'Microphone', color: '#E6A23C', fun: 'recommendation' },
        ]
      } else if (roleId === '0000') {
        state.cards = [
          { name: '系统用户管理', icon: 'Histogram', color: '#67C23A', fun: 'sysManage' },
          { name: '系统角色管理', icon: 'FullScreen', color: '#0084ff', fun: 'sysRole' },
          { name: '系统权限管理', icon: 'CircleCheckFilled', color: '#E6A23C', fun: 'sysPermission' },
          { name: '系统菜单管理', icon: 'HelpFilled', color: '#f56c6c', fun: 'sysMenu' },
          { name: '反馈建议留言', icon: 'Coin', color: '#006000', fun: 'recommendation' },
          { name: '反馈建议查看', icon: 'Microphone', color: '#E6A23C', fun: 'question' },
        ]
      } else if (roleId === '2222') {
        state.cards = [
          { name: '班级学生信息', icon: 'FullScreen', color: '#0084ff', fun: 'studentManage' },
          { name: '班级学生成绩', icon: 'Collection', color: '#006000', fun: 'classStuGrade' },
          { name: '贫困入库学生', icon: 'Histogram', color: '#67C23A', fun: 'priorStudent' },
          { name: '公告信息查看', icon: 'HelpFilled', color: '#f56c6c', fun: 'notice' },
          { name: '评定配置信息', icon: 'Coin', color: '#63ba4d', fun: 'evaluateType' },
          { name: '奖助学金审核', icon: 'CircleCheckFilled', color: '#E6A23C', fun: 'examine2' },
          { name: '反馈建议留言', icon: 'Microphone', color: '#E6A23C', fun: 'recommendation' },
        ]
      } else if (roleId === '3333') {
        state.cards = [
          { name: '班级学生信息', icon: 'FullScreen', color: '#0084ff', fun: 'studentManage' },
          { name: '班级学生成绩', icon: 'Collection', color: '#006000', fun: 'classStuGrade' },
          { name: '贫困入库学生', icon: 'Histogram', color: '#67C23A', fun: 'priorStudent' },
          { name: '公告信息查看', icon: 'HelpFilled', color: '#f56c6c', fun: 'notice' },
          { name: '评定配置信息', icon: 'Coin', color: '#63ba4d', fun: 'awardManage' },
          { name: '班级课程设置', icon: 'AddLocation', color: '#0084ff', fun: 'classCourse' },
          { name: '奖助学金审核', icon: 'CircleCheckFilled', color: '#E6A23C', fun: 'examine3' },
          { name: '反馈建议留言', icon: 'Microphone', color: '#E6A23C', fun: 'recommendation' },
        ]
      } else if (roleId === '4444') {
        state.cards = [
          { name: '班级学生信息', icon: 'FullScreen', color: '#0084ff', fun: 'studentManage' },
          { name: '班级学生成绩', icon: 'Collection', color: '#006000', fun: 'classStuGrade' },
          { name: '贫困入库学生', icon: 'Histogram', color: '#67C23A', fun: 'priorStudent' },
          { name: '公告信息查看', icon: 'HelpFilled', color: '#f56c6c', fun: 'notice' },
          { name: '评定配置信息', icon: 'Coin', color: '#63ba4d', fun: 'awardManage' },
          { name: '班级课程设置', icon: 'AddLocation', color: '#0084ff', fun: 'classCourse' },
          { name: '奖助学金审核', icon: 'CircleCheckFilled', color: '#E6A23C', fun: 'examine4' },
          { name: '反馈建议留言', icon: 'Microphone', color: '#E6A23C', fun: 'recommendation' },
        ]
      } else {
        state.cards = []
      }

    }
    const btnFunShortcuts = (fun) => {
      if (fun === 'studentDetail') {//学生个人详情
        router.push('/particulars')
      } else if (fun === 'notice') {//公告信息查看
        router.push('/noticeList')
      }else if (fun === 'notice1') {//公告信息查看
        router.push('/noticeListview')
      }  else if (fun === 'studentManage') {//班级学生信息
        router.push('/classStudentInfo')
      } else if (fun === 'priorStudent') {//贫困入库学生
        router.push('/povertyStorageList')
      } else if (fun === 'awardManage') {//奖助学评定配置
        router.push('/evaluateTypeList')
      } else if (fun === 'sysManage') {//系统用户管理
        router.push('/sysUserInfo')
      } else if (fun === 'recommendation') {//反馈建议留言
        router.push('/recommendation')
      } else if (fun === 'classCourse') {//班级课程设置
        router.push('/classCurriculumUploaded')
      } else if (fun === 'examine2') {//奖助学金审核
        router.push('/teacherProcess')
      } else if (fun === 'examine3') {//奖助学金审核
        router.push('/academyProcess')
      } else if (fun === 'examine3') {//奖助学金审核
        router.push('/affairsOfficeProcess')
      } else if (fun === 'classStuGrade') {//班级学生成绩
        router.push('/classGradeInfo')
      } else if (fun === 'applyFor') {//奖助学金申请
        router.push('/applyFor')
        router.push('/scholarshipTypeView')
      } else if (fun === 'schedule') {//关于我的申请
        router.push('/myApplyFor')
      } else if (fun === 'question') {//反馈建议查看
        router.push('/feedBackView')
      } else if (fun === 'sysRole') {//系统角色管理
        router.push('/sysRoleInfo')
      } else if (fun === 'sysPermission') {//系统权限管理
        router.push('/sysPermissionInfo')
      } else if (fun === 'evaluateType') {
        router.push('/evaluateTypeView')

      }

    }
    const getWeather = () => {
      proxy.$axios({
        url: 'https://api.msn.cn/weather/overview?' +
          'apikey=j5i4gDqHL6nGYwx5wi5kRhXjtf2c5qgFX9fzfk0TOo&activityId=' +
          '96E941A2-5170-4226-A104-560FF08F4EDE&ocid=msftweather&cm=' +
          'zh-cn&it=web&user=m-3A9089FBCCFD69E035BF9A1DCD2F688B&traceparent=' +
          '00-a2a67daeca144fc28d9a10fffcaeeb72-2da2e961e089474a-00&units=' +
          'C&appId=9e21380c-ff19-4c78-b4ea-19558e93a5d3&wrapodata=' +
          'false&includemapsmetadata=true&cuthour=true&feature=' +
          'lifeday&lifeDays=2&lifeModes=18&includestorm=' +
          'true&includeLifeActivity=true&lifeSubTypes=' +
          '1%2C3%2C4%2C10%2C26&distanceinkm=' +
          '0&regionDataCount=20&orderby=distance&days=10&pageOcid=' +
          'prime-weather-peregrine&source=' +
          'weather_csr&fdhead=prg-1sw-wxrbdgsmr%2Cprg-1sw-wxmptreplace%2' +
          'Cprg-1sw-wxhail%2Cprg-1sw-wxovsig%2Cprg-1sw-wxnearbyre%2' +
          'Cprg-1sw-wxtr75%2Cprg-1sw-wxalr-c&region=cn&market=zh-cn&locale=' +
          'zh-cn&lat=27.29847&lon=105.30504',
        method: 'get',
      }).then((res) => {
        temp.value = res.data.responses[0].weather[0].current.temp
        cap.value = res.data.responses[0].weather[0].current.pvdrCap
        pvdrWindDir.value = res.data.responses[0].weather[0].current.pvdrWindDir
        aqiSeverity.value = res.data.responses[0].weather[0].current.aqiSeverity
        safetyGuide.value = res.data.responses[0].weather[0].forecast.days[0].daily
          .day.summaries
      })

    }
    const getHitokoto = () => {
      proxy.$axios({
        url: "https://v1.hitokoto.cn/?c=i&encode=json",
        method: 'get',
      }).then((res) => {
        hitokoto.value = "『" + res.data.hitokoto + "』" + "——" + res.data.from_who + "·《" + res.data.from + "》"
      })
    }

    onMounted(() => {
      //TS()
      //getUserRole()//权限生产数据--已经改为自己封装的请求
    
      getWeather()
      getHitokoto()
      //onCards('4444') //权限测试数据
    })
    return {
      getUserRoleInfo,
      userName,
      //TS,
      onCards,
      hello,
      username,
      shadow,
      todoList,
      cards,
      //getUserRole,
      btnFunShortcuts,
      getWeather,
      getHitokoto,
      cap,
      temp,
      pvdrWindDir,
      aqiSeverity,
      safetyGuide,
      hitokoto,
      roleId
    }

  }

}
</script>

<style lang="scss" scoped>
.home {
  .home-header {
    display: flex;
    justify-content: space-between;
    padding: 1rem 2rem;

    .home-header-avatar {
      width: 50%;
      height: 170px;
      float: right;
      right: 0;

      img {
        width: 100%;
        height: 120%;
        object-fit: cover;
      }

    }

    .home-header-greetings {
      width: 40%;

      .greetings-text {
        color: #6b6cfc;
        font-size: 24px;
        padding-bottom: 0.6rem;
      }

      .greetings-weather {
        font-size: 13px;
        color: var(--t6);
      }

      a {
        color: var(--t6);
        font-size: 8px;
        padding-top: 0.6rem;
      }
    }

    .home-header-todo {
      display: flex;

      div {
        padding: 0 0.6rem;

        .todo-title {
          font-size: 14px;
          color: var(--t6);
          padding-bottom: 1rem;

          .el-icon {
            padding-right: 0.2rem;
          }
        }

        .todo-num {
          font-size: 18px;
          font-weight: 700;
          padding-left: 1.8rem;
        }
      }
    }
  }

  .home-main {
    .home-main-card {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      text-align: center;
      padding: 0.3rem 0;
      background-color: #fff;

      .main-card-value {
        font-size: 20px;
        font-weight: 700;

        .card-value-num {
          padding: 0 0.4rem;
          vertical-align: middle;
        }

        .card-value-ratio {
          vertical-align: middle;
        }
      }

      .main-card-text {
        font-size: 14px;
        padding-top: 0.4rem;
        color: var(--t6);
      }
    }

    .home-main-chart {
      display: flex;
      justify-content: space-between;

      .chart-left {
        width: 70%;
        padding-right: 0.3rem;
      }

      .chart-right {
        width: 30%;
        padding-right: 0.3rem;
      }
    }
  }
}
</style>
