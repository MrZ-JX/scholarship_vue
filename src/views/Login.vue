<template>
  <el-watermark :font="font" :content="[' COPYRIGHT © 202310-202407 ', ' GUES XXGCXY 20JK2 ZXS ']">
    <el-form ref="form" :model="loginUser" :rules="rules" label-width="55px" class="loginForm">
      <div class="left"><img src="../image/loginLeft2.png" /></div>
      <div class="right">
        <img width="120" height="120" src="../image/nav/logo1.png" />
        <h3 class="login_title">高校奖助学金评定管理平台统一登录入口</h3>
        <el-form-item label="账号" prop="loginName">
          <el-input v-model="loginUser.loginName" placeholder="请输入用户名"></el-input>
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="loginUser.password" type="password" placeholder="请输入密码"></el-input>
        </el-form-item>
        <el-form-item style="width: 100%">
          <el-button type="primary" round style="width: 100%; background: #6b6cfc; border: none" @click="login()">登录
          </el-button>
        </el-form-item>
      </div>
    </el-form>
    <el-divider border-style="dashed solid" style="margin: -100px auto">
      <p>COPYRIGHT © 202310-202407 GUES XXGCXY 20JK2 ZXS</p>
    </el-divider>
    <div style="height: 500px" />
  </el-watermark>
</template>


<script lang="ts">
import { reactive, getCurrentInstance } from "vue";
import { useRouter } from "vue-router";
import { useCookies } from "vue3-cookies";
import { ElLoading, ElMessage, ElPageHeader } from "element-plus";

const { cookies } = useCookies();



export default {
  name: "Login",
  setup() {

    // @ts-ignore
    const { proxy } = getCurrentInstance();

    // 表单字段
    const loginUser = reactive({
      loginName: "",
      password: "",
    });

    //登录表单校验
    const rules = reactive({
      loginName: [
        { required: true, message: "请输入用户名", trigger: "blur" },
        { min: 4, max: 12, message: "长度在 4 到 12 个字符", trigger: "blur" },
      ],
      password: [
        { required: true, message: "请输入密码", trigger: "blur" },
        { min: 6, max: 20, message: "长度在 6 到 20 个字符", trigger: "blur" },
      ],
    });
    const font = reactive({
      color: "rgba(0, 0, 0, .15)",
      fontSize: "20px",
      fontWeight: "bold",
    });
    const router = useRouter();
      
    // const stuCode = cookies.get("stuCode");
    // if (stuCode) {
    //   getUserRoleInfo({ account: stuCode }).then((res: any) => { 
    //     if (res.data.code == 1000) {
    //       for (let i = 0; i < res.data.data.length; i++) {
    //         let roleId = res.data.data[i].role_id || ""
    //         cookies.set("userRoleId", roleId);
    //         window.sessionStorage.setItem("userRoleId", roleId);
    //         console.log("login_____roleId:"+roleId);
    //       }
    //       router.push('/home')
    //     }
    //   });
    // }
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
    //         let roleId = res.data.data[i].role_id || ""
    //         cookies.set("userRoleId", roleId);
    //         window.sessionStorage.setItem("userRoleId", roleId);
    //         console.log("login_____roleId:"+roleId);
    //       }
    //       router.push('/home')
    //     }
    //   })
    // };
    const login = () => {
      // getUserRole();
      const loading = ElLoading.service({
        lock: true,
        text: "G U E S",
        background: "rgba(0, 0, 0, 0.8)",
        customClass: "custom-loading",
      });
      proxy
        .$axios({
          url: "/api/api/s/sys/login/userLogin",
          method: "post",
          data: loginUser,
        })
        .then((res: any) => {
          if (res.data.code == 3004) {
            let token = res.data.data.token || "";
            let name = res.data.data.name || "";
            let code = res.data.data.code || "";
            cookies.set("userToken", token);
            cookies.set("userName", name);
            cookies.set("stuCode", code);
            window.sessionStorage.setItem("token", token);
            ElMessage({
              message: "登录成功",
              type: "success",
            });

            router.push("/home");
          } else {
            ElMessage({
              message: res.data.msg,
              type: "error",
            });
          }
        })
        .finally(() => {
          setTimeout(() => {
            loading.close();
          }, 1500);
        });
    };

    return { loginUser, rules, login, font };
  },
};
</script>

<style>
.loginForm {
  border-radius: 15px;
  width: 50%;
  height: 50%;
  margin: 90px auto;
  display: flex;
  flex-direction: row;
  align-items: center;
  background: #fff;
  position: relative;
  border: 1px solid #eaeaea;
  box-shadow: 0 0 25px #cac6c6;
}

.login_title {
  margin: 0 auto 20px auto;
  font-size: 16px;
  text-align: center;
  color: #6b6cfc;
}

.left {
  float: left;
  width: 45%;
  height: 100%;
  border-radius: 30px 0px 0px 40px;

  img {
    width: 100%;
    height: 100%;
  }
}

.right {
  float: right;
  width: 45%;
  height: 100%;
  margin: 0 auto;
  text-align: center;
  padding: 20px;
  border-radius: 0px 30px 40px 0px;
  flex-grow: 1;

  img {
    margin: 0 auto;
    text-align: center;
  }
}

/* 新增: 自定义 ElLoading 样式 */
.custom-loading {
  font-size: 18px;
  font-weight: bold;
  color: #ffffff;
  letter-spacing: 2px;
}
</style>
