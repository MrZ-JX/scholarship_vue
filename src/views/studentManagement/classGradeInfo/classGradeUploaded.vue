<template>
  <el-page-header @back="goBack">
    <template #content>
      <span class="text-large font-600 mr-3"> 导入班级学生成绩页 </span>
    </template>
  </el-page-header>


  <el-upload
      class="upload-demo"
      drag
      method="post"
      action="/api/api/s/stu/stuGrade/stuGradeUploadToData"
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

<script setup lang="ts">
import {UploadFilled} from '@element-plus/icons-vue'
import router from "@/router";

const goBack = () => {

  router.push("/classGradeInfo")
}
//下载模版
const onDownload = () => {
  window.location.href = 'static/templatefile/stu_grade.xlsx'
}
</script>
