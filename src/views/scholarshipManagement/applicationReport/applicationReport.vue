<template>
  <el-tooltip content="点击以导出该报表" effect="customized">
    <el-button round  @click="ExpeportInfo">导出报表</el-button>
  </el-tooltip>
  <div style="float: right" class="mr-3">
    <el-select placeholder="请选择年级" v-model="selectedOption" class="form-control"
               @change="handleSelectionChange($event)">

      <el-option v-for="option in options" :value="option.acspclcode" :key="option.gradeClass">
        {{ option.gradeClass }}
      </el-option>
    </el-select>
  </div>
  <el-table :data="tableData" style="width: 100%"
            ref="tableRef"
            id="Application"
           align="content"
  >


    <el-table-column label="奖助学金推荐呈报表" align="center">
      <el-table-column label="申请人信息"  fixed="left" align="center">
            <el-table-column label="序号" prop="key1"  fixed="left"  align="center"></el-table-column>
            <el-table-column label="学号" prop="key2"  fixed="left"  align="center"></el-table-column>
            <el-table-column label="姓名" prop="key3"  fixed="left"  align="center"></el-table-column>
          </el-table-column>
      <el-table-column prop="name" label="班级"   align="center"/>
      <el-table-column label="折合计算得分及排名"  align="center">
        <el-table-column prop="state" label="平均成绩"  align="center"/>
        <el-table-column prop="city" label="平均成绩折合"   align="center"/>
        <el-table-column prop="address" label="操行分"  align="center"/>
        <el-table-column prop="address" label="操行分折合"  align="center"/>
        <el-table-column prop="address" label="干部加分"  align="center"/>
        <el-table-column prop="address" label="综测得分"  align="center"/>
        <el-table-column prop="address" label="获奖等级"  align="center"/>
        <el-table-column prop="zip" label="金额"  align="center"/>
      </el-table-column>
    </el-table-column>
  </el-table>
</template>
<script lang="ts">
import {useRouter} from "vue-router";
import {Delete, Edit, Search, Share, Upload} from '@element-plus/icons-vue'
import {computed, ref, toRefs, reactive, getCurrentInstance, onMounted} from 'vue'
import {ElMessage, ElMessageBox} from 'element-plus'
import {ElLoading} from 'element-plus'
import FileSaver from 'file-saver'
import * as XLSX from 'xlsx';
export default  {


    setup() {
      // @ts-ignore
      const {proxy} = getCurrentInstance()
      const router = useRouter()
      const tableData = ref([])
      const options = ref([])
      const selectedOption = ref('')
      const rowspanStyle = {

      }
      const handleSelectionChange = (event: any) => {
        const loading = ElLoading.service({
          lock: true,
          text: '数据加载ing',
          background: 'rgba(0, 0, 0, 0.7)',
        })
        const selectedValue = event;
        console.log(selectedValue)


      }
      const ExpeportInfo = () => {
        var wb = XLSX.utils.table_to_book(document.querySelector('#Application'));//关联dom节点
        /* get binary string as output */
        var wbout = XLSX.write(wb, {
          bookType: 'xlsx',
          bookSST: true,
          type: 'array'
        })
        try {
          FileSaver.saveAs(new Blob([wbout], {
            type: 'application/octet-stream'
          }), '申请报表.xlsx')//自定义文件名
        } catch (e) {
          if (typeof console !== 'undefined') console.log(e, wbout);
        }
        return wbout

      }
        return {
          tableData,
          rowspanStyle,
          options,
          selectedOption,
          handleSelectionChange,
          ExpeportInfo,


        }


    }
}
</script>
<style scoped>

</style>
