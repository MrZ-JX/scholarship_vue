<template>
  <H1 style="text-align: center;color: red;font-size:  60px;margin-top: 100px;">扫描学生信息码可查询显示详细信息<br/><h6 style="float: right;font-size: 30px;margin-right: 280px;">----MRZ---平台扫描输入调试工具非正式上架功能</h6></H1>
  <div class="scan-container">
    <video
      ref="videoRef"
      autoplay
      playsinline
      muted
      class="video-view"
    ></video>
    <canvas ref="canvasRef" class="canvas-hidden"></canvas>

    <button @click="startScan" :disabled="isScanning">开始扫码</button>
    <button @click="stopScan" :disabled="!isScanning">停止扫码</button>

    <div class="result">
      <form @submit.prevent="handleQuery(qrResult.toString())">
        <input v-model="qrResult" type="text" placeholder="请扫描/输入学生学号内容" />
        <button type="submit">查询</button>
      </form>
      <div>{{ qrResult }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onUnmounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import jsQR from 'jsqr'

const router = useRouter()

const videoRef = ref(null)
const canvasRef = ref(null)
const qrResult = ref('')
const isScanning = ref(false)
let mediaStream = null
let requestId = null
// ✅ 增加标记，防止重复跳转
let hasJumped = false

function scanFrame() {
  // 已经跳转过则不再继续扫描
  if (!videoRef.value || !canvasRef.value || !isScanning.value || hasJumped) return
  const video = videoRef.value
  const canvas = canvasRef.value
  const ctx = canvas.getContext('2d')

  canvas.width = video.videoWidth || 400
  canvas.height = video.videoHeight || 300
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const code = jsQR(imageData.data, imageData.width, imageData.height)
  
  if (code) {
    qrResult.value = code.data
    console.log('识别结果:', code.data)
    hasJumped = true // ✅ 标记已扫码跳转
    stopScan() // ✅ 立刻关闭摄像头和扫描循环
    // ✅ 自动跳转至详情页
    router.push({
      name: 'stuDetailInfo',
      params: {
        stuCode: code.data
      }
    })
    return // 终止后续帧循环
  }
  requestId = requestAnimationFrame(scanFrame)
}

async function startScan() {
  if (isScanning.value) return
  hasJumped = false // ✅ 重置跳转标记，允许再次扫码
  try {
    mediaStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'user' }
    })
    await nextTick()
    videoRef.value.srcObject = mediaStream
    isScanning.value = true
    scanFrame()
    console.log('摄像头启动成功')
  } catch (err) {
    console.error('摄像头启动失败:', err)
    alert('摄像头授权失败/被占用/非https环境：' + err.message)
  }
}

function stopScan() {
  if (mediaStream) {
    mediaStream.getTracks().forEach(track => track.stop())
    mediaStream = null
  }
  if (requestId) {
    cancelAnimationFrame(requestId)
    requestId = null
  }
  isScanning.value = false
}

const handleQuery = (stuCode) => {
  if (!stuCode) {
    alert('二维码内容不能为空！')
    return
  }
  router.push({
    name: 'stuDetailInfo',
    params: {
      stuCode: stuCode
    }
  })
}

onUnmounted(() => {
  stopScan()
})
</script>

<style scoped>
.scan-container {
  width: 400px;
  margin: 20px auto;
  padding: 10px;
}

.video-view {
  width: 100%;
  height: 300px;
  border: 1px solid #ccc;
  background: #000;
  margin-bottom: 10px;
}

.canvas-hidden {
  position: absolute;
  width: 0;
  height: 0;
  opacity: 0;
}

.result {
  margin-top: 10px;
  word-break: break-all;
}
</style>