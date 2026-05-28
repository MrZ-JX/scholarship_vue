<template>
  <el-page-header @back="goBack">
    <template #content>
      <span class="text-large font-600 mr-3"> 公告信息详情页 </span>
    </template>

  </el-page-header>
  <br/>
  <br/>
  <br/>
  <div class="announcement-detail">
    <el-card class="announcement-card" :body-style="{padding:'0px'}">
      <div class="announcement-header">
        <h2>{{ title }}</h2>
      </div>
      <div class="announcement-content">
        <p>发布部门：{{ department }}</p>
        <p>发布时间：{{ time }}</p>
        <br/>
        <p v-html="content"></p>

      </div>
    </el-card>
  </div>
</template>
<script lang="ts">
import {defineComponent} from 'vue'
import {useRouter} from "vue-router";
import {useRoute} from "vue-router";
import {ref, getCurrentInstance, onMounted} from 'vue'
import {ElPageHeader} from "element-plus";

export default defineComponent({
  name: "notice_details",
  components: {ElPageHeader},
  setup() {

    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const router = useRouter()
    const route = useRoute()
    const title = ref('')
    const time = ref('')
    const content = ref('')
    const department = ref('')

    const getAnnouncement = () => {
      proxy.$axios({
        url: '/api/api/s/notice/selectNoticeById',
        method: 'post',
        data: {
          id: route.params.id

        }
      }).then((res: any) => {
        if (res.data.code == 1000) {
          title.value = res.data.data[0].title
          time.value = res.data.data[0].time
          department.value = res.data.data[0].department
          content.value = res.data.data[0].content.replace(/\n/g, '<br>').replace(/\r/g, '')

        }
      })
    }
    onMounted(() => {
      getAnnouncement()
    })
    return {
      title,
      time,
      content,
      department,
      router,
      getAnnouncement,
      goBack() {
        router.go(-1)
      }
    }
  }
})
</script>
<style scoped>
.announcement-detail {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 120vh;
}

.announcement-card {
  width: 80%;
  margin: 0 auto;
  padding: 20px;
  border-radius: 8px;
  background-color: #f5f9fc;
}

.announcement-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  text-align: center;
  margin-bottom: 20px;
  white-space: pre-line;

}

h2 {
  margin: 0 auto;
}

.announcement-content {
  margin-bottom: 40px;
}
</style>
