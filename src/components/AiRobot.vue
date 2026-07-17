<template>
  <!-- 悬浮机器人容器 -->
  <div class="ai-robot-wrap" :style="wrapStyle" @click="togglePanel">
    <!-- 机器人形象 -->
    <div class="robot-img"></div>
    <!-- 快捷功能面板 -->
    <div v-if="showPanel" class="robot-panel" @click.stop>
      <div class="panel-title">智能助手·奖学金快捷入口</div>
      <div class="menu-list">
        <!-- 修复v-for语法空格、布局结构 -->
        <div 
          class="menu-item"
          v-for="(card, index) in cards" 
          :key="index"
        >
          <div @click="btnFunShortcuts(card.fun)">
           
            <div><el-icon :color="card.color" size="12">
                <component :is="card.icon"></component>
              </el-icon>&nbsp;&nbsp;{{ card.name }}</div>
          </div>
        </div>
      </div>
       <!-- <div class="menu-item" @click="openAiChat">🤖 AI智能咨询</div> -->
      <!-- <div class="panel-close" @click="showPanel = false">关闭</div> -->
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

    const hello = ref('')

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

 

   
    // 面板显示控制
    const showPanel = ref(false)
    // 机器人拖拽定位
    const wrapStyle = reactive({
      right: '30px',
      bottom: '30px'
    })

    // 展开/收起面板
    const togglePanel = () => {
      showPanel.value = !showPanel.value
    }

    // 路由跳转
    const goPage = (path) => {
      router.push(path)
      showPanel.value = false
    }
    // AI对话弹窗（对接后端SpringBoot接口）
    const openAiChat = () => {
      // 这里可以弹出弹窗，调用后端AI问答接口
      showPanel.value = false
      alert('AI咨询功能即将打开，可提问奖学金相关问题')
      router.push('/404')
    }
 onMounted(  () => {

        if (cookies.get("userRoleId") != null) {
          onCards(cookies.get("userRoleId"))
          return
        } else if (window.sessionStorage.getItem("userRoleId") != null) {
          onCards(window.sessionStorage.getItem("userRoleId"))
          return
        } else {
          console.info("获取权限_兜底")
          getUserRoleInfo //生产数据
          //return rstatus.value = '4444'//测试数据
        }

      })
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
      } else if (fun === 'notice1') {//公告信息查看
        router.push('/noticeListview')
      } else if (fun === 'studentManage') {//班级学生信息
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
    

  
    return {
    wrapStyle,
    btnFunShortcuts,
    openAiChat,
    showPanel,
    goPage,
    togglePanel,
    onCards,
   username, shadow, todoList, cards
   

    }

  }

}

</script>

<style lang="scss" scoped>
.ai-robot-wrap {
  position: fixed;
  z-index: 999;
  cursor: pointer;
}
.robot-img {
  width: 64px;
  height: 64px;
  background: url('@/image/ZNJQR.png') center/contain no-repeat;
  animation: float 3s ease-in-out infinite;
  filter: drop-shadow(0 4px 12px rgba(0,120,255,0.3));
}
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
}
.robot-panel {
  position: absolute;
  right: 0;
  bottom: 76px;
  width: 260px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 20px rgba(0,0,0,0.15);
  padding: 16px;
}
.panel-title {
  font-size: 22px;
  font-weight: bold;
  color: #1890ff;
  margin-bottom: 16px;
  text-align: center;
}
.menu-list {
  display: flex;
  flex-direction: column;
  gap: 1px;
}
// 全部菜单统一样式，无差异化
.menu-item {
  display: flex;
  align-items: center;
  gap: 1px;
  padding: 14px 12px;
  border-radius: 8px;
  background: #f5f7fa;
  transition: 0.2s;
  cursor: pointer;
  .menu-text {
    font-size: 18px;
    color: #333;
  }
  &:hover {
    background: #e6f7ff;
    .menu-text {
      color: #1890ff;
    }
  }
}
.panel-close {
  margin-top: 16px;
  text-align: center;
  font-size: 16px;
  color: #999;
  cursor: pointer;
  padding: 8px 0;
  &:hover {
    color: #f5222d;
  }
}
</style>