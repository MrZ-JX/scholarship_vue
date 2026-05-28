<template>
  <el-page-header @back="goBack">
    <template #content>
      <span class="text-large font-600 mr-3"> 导入班级专业课信息页 </span>
    </template>
  </el-page-header>


  <el-upload
      class="upload-demo"
      drag
      method="post"
      action="/api/api/s/stu/classCurriculum/classCurriculumUploadToData"
      multiple
  >

    <el-icon class="el-icon--upload">
      <upload-filled/>
    </el-icon>
    <div class="el-upload__text">
      Drop file here or <em>click to upload</em>
    </div>
    <template #tip>
      <div class="el-upload__tip">
        提示内容
        <b @click="onDownload" style="color: blue">模板格式下载</b>
      </div>
    </template>
  </el-upload>


</template>

<script lang="ts">
import {UploadFilled} from '@element-plus/icons-vue'
import router from "@/router";
import {useRouter} from "vue-router";
import {Delete, Edit, Search, Share, Upload} from '@element-plus/icons-vue'
import {computed, ref, toRefs, reactive, getCurrentInstance, onMounted} from 'vue'
import {ElMessage, ElMessageBox} from 'element-plus'
import {ElLoading} from 'element-plus'

export default {
  data() {
    return {
      dataList: "",
      dialogImageUrl: "",
      loading: false,
      loadingInstance: null,
    }
  },
  setup() {
    // @ts-ignore
    const {proxy} = getCurrentInstance()
    const router = useRouter()
    const dialogImageUrl = ref("")
    const dataList = ref("")
    const arr = ref([])
    const loadingInstance = ref(null)
    const change = (file: any, fileList: any) => {
      dataList.value = fileList
      console.log(fileList)
    }


    const onDownload = () => {
      window.location.href = 'static/templatefile/class_curriculum.xlsx'
    }
    const goBack = () => {
      router.push("/classStudentInfo")
    }

    return {
      onDownload,
      goBack,
      change,
      dataList,
      dialogImageUrl,
    }
  },
  components: {
    UploadFilled
  }
}

</script>
