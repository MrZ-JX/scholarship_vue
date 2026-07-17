<template>
  <div class="home">
    <el-container>
      <el-header class="header">
        <headComponent />
      </el-header>
      <div class="bullet-wrap">
        <div class="bullet-item">{{ Notice }}</div>
      </div>
      <el-container>
        <el-aside width="220px">
          <leftNav />
        </el-aside>
        <el-container>
          <el-main class="elMain">
            <Tabs />
            <br />
              <AiRobot />
            <keep-alive>
              <router-view />
              
             
            </keep-alive>
            <br />
            <br />
            <el-divider>
             
              <p><a @click="tojsQR()">COPYRIGHT © 202310-202407 GUES XXGCXY 20JK2 ZXS </a></p>
            </el-divider>
          </el-main>

        </el-container>

      </el-container>

    </el-container>

  </div>
</template>

<script lang="ts">

import AiRobot from '@/components/AiRobot.vue';
import headComponent from '@/components/headComponent.vue'
import leftNav from '@/components/leftNav.vue'
import Tabs from "@/components/tabs.vue";
import { reactive, ref, onMounted, toRefs, getCurrentInstance } from 'vue'
import { useRouter } from "vue-router";

export default {
  name: 'Home',
  components: {
    Tabs,
    AiRobot,
    leftNav,
    headComponent,
  },
  data() {
    return {}
  },
  created() {
  },
  setup() {
    // @ts-ignore
    const { proxy } = getCurrentInstance()
    const router = useRouter()
    const Notice = ref('')

    const getNotice = () => {
      proxy.$axios({
        url: '/api/api/s/sys/feedback/selectRepairAnDRectificationNotice',
        method: 'get',
        params: {}
      }).then((res: any) => {
        if (res.data.code == 1000) {
          for (let i = 0; i < res.data.data.length; i++) {
            Notice.value = "MRZScholarship平台提示🔔：   🎉🎉🎉   ✅" + res.data.data[i].recommendation
          }

        }
      })
    }
    const tojsQR = () => { 
  router.push('/qrcode')
    }
    onMounted(() => {
      getNotice()
    })
    return {
      Notice,
      getNotice,
      tojsQR
    }

  }

}
</script>
<style scoped>
.header {
  width: 100%;
  padding: 10px;
}

.el-aside {
  background-color: #F9F9FC;
  height: calc(100vh - 60px);
  padding: 10px;


}

.el-header {
  --el-header-padding: 0 0px;
  //--el-header-height: 60px;
  padding: var(--el-header-padding);
  box-sizing: border-box;
  flex-shrink: 0;
  height: var(--el-header-height);
}

.elMain {
  background-color: #F9F9FC;
  height: calc(100vh - 20px);
  padding: 5px;
}


.bullet-wrap {
  height: 20px;
  background-color: #F9F9FC;
  position: relative;
  color: #7374fc;
}

.bullet-item {
  position: absolute;
  animation: rightToLeft 60s linear both infinite;
}

@keyframes rightToLeft {
  0% {
    transform: translate(100vw);
  }

  100% {
    transform: translate(-100%);
  }
}
</style>
