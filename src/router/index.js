import Home from "@/views/Home.vue";
import Login from "@/views/Login.vue";
import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';

// 定义路由规则
const routes = [
    //扫码模块
            {
              path: "/qrcode",
                name: "qrcode",
                 meta: { title: "二维码" },
                 component: () => import("@/components/jsqr.vue")
            },
       //智能机器人模块
            {
                path: "/robot",
                name: "robot",
                 meta: { title: "robot" },
                component: () => import("@/components/AiRobot.vue"),
             
            },
    // 错误页面路由
    {
        path: "/404",
        name: "404",
        meta: { title: "404" },
        component: () => import("@/components/404.vue")
    },
    {
        path: "/500",
        name: "500",
        meta: { title: "500" },
        component: () => import("@/components/500.vue")
    },

    // 重定向到登录页
    {
        path: '/',
        redirect: '/login'
    },

    // 登录页面
    {
        path: '/login',
        name: 'Login',
        component: Login,
    },

    // 主页及其子路由
    {
        path: '/home',
        name: 'home',
        component: Home,
        redirect: "/welcome",
        children: [
            {
                path: "/welcome",
                name: "welcome",
                component: () => import("../views/welcome.vue")
            },

            // 学生管理模块
            {
                path: "/studentManagement",
                name: "studentManagement",
                component: () => import("../views/studentManagement/common/student_management.vue"),
                meta: {
                    title: "学生管理",
                    name: "studentManagement",
                    routerPath: "/studentManagement",
                    isClosable: true
                },
                children: [
                    {
                        path: "/particulars",
                        meta: { title: "学生个人详情" },
                        name: "particulars",
                        component: () => import("../views/studentManagement/personalStuInfo/personal_particulars.vue")
                    },
                    {
                        path: "/viewRanking/:ccd",
                        meta: { title: "查看学生班级成绩排名(必)" },
                        name: "viewRanking",
                        component: () => import("../views/studentManagement/personalStuInfo/personal_view_ranking.vue")
                    },
                    {
                        path: "/classStudentInfo",
                        meta: { title: "班级学生信息" },
                        name: "classStudentInfo",
                        component: () => import("@/views/studentManagement/classStudentInfo/student_list.vue")
                    },
                    {
                        path: "/classStudentInfoEdit/:stuId",
                        meta: { title: "班级学生信息编辑" },
                        name: "classStudentInfoEdit",
                        component: () => import("@/views/studentManagement/classStudentInfo/student_edit.vue")
                    },
                    {
                        path: "/upClassInfo",
                        meta: { title: "上传班级学生信息" },
                        name: "upClassInfo",
                        component: () => import("@/views/studentManagement/classStudentInfo/classInfoUploaded.vue")
                    },
                    {
                        path: "/classGradeInfo",
                        meta: { title: "班级学生成绩信息" },
                        name: "classGradeInfo",
                        component: () => import("@/views/studentManagement/classGradeInfo/grade_list.vue")
                    },
                    {
                        path: "/classGradeInfoEdit/:stuId",
                        meta: { title: "班级学生成绩信息编辑" },
                        name: "classGradeInfoEdit",
                        component: () => import("@/views/studentManagement/classGradeInfo/grade_edit.vue")
                    },
                    {
                        path: "/upClassGrade",
                        meta: { title: "上传班级学生成绩信息" },
                        name: "upClassGrade",
                        component: () => import("@/views/studentManagement/classGradeInfo/classGradeUploaded.vue")
                    },
                    {
                        path: "/stuDetailInfo/:stuCode",
                        meta: { title: "班级学生详情信息" },
                        name: "stuDetailInfo",
                        component: () => import("@/views/studentManagement/common/stu_details.vue")
                    },
                    {
                        path: "/personalUpdateInfo",
                        meta: { title: "学生修改个人信息" },
                        name: "personalUpdateInfo",
                        component: () => import("@/views/studentManagement/personalStuInfo/personal_stuInfo_update.vue")
                    },
                    {
                        path: "/personalUpAwardInfo",
                        meta: { title: "学生修改个人获奖信息" },
                        name: "personalUpAwardInfo",
                        component: () => import("@/views/studentManagement/personalStuInfo/personal_award_update.vue")
                    },
                    {
                        path: "/personalAddAwardInfo",
                        meta: { title: "学生添加个人获奖信息" },
                        name: "personalAddAwardInfo",
                        component: () => import("@/views/studentManagement/personalStuInfo/personal-award_insert.vue")
                    },
                    {
                        path: "/povertyStorageList",
                        meta: { title: "贫困入库学生列表" },
                        name: "povertyStorageList",
                        component: () => import("@/views/studentManagement/povertyStorage/povertyStorageList.vue")
                    }
                ]
            },

            // 系统管理模块
            {
                path: "/sysManagement",
                name: "sysManagement",
                component: () => import("../views/sysManagement/user/sys_user_management.vue"),
                meta: {
                    title: "系统管理",
                    name: "sysManagement",
                    routerPath: "/sysManagement",
                    isClosable: true
                },
                children: [
                    // 用户管理
                    {
                        path: "/sysUserInfo",
                        meta: { title: "用户列表" },
                        name: "sysUserInfo",
                        component: () => import("@/views/sysManagement/user/sys_user_list.vue")
                    },
                    {
                        path: "/sysUserInfoAdd",
                        meta: { title: "添加系统用户信息" },
                        name: "sysUserInfoAdd",
                        component: () => import("@/views/sysManagement/user/sys_user_insert.vue")
                    },
                    {
                        path: "/sysUserInfoEdit/:loginName",
                        meta: { title: "编辑系统用户信息" },
                        name: "sysUserInfoEdit",
                        component: () => import("@/views/sysManagement/user/sys_user_edit.vue")
                    },

                    // 角色管理
                    {
                        path: "/sysRoleInfo",
                        meta: { title: "角色列表" },
                        name: "sysRoleInfo",
                        component: () => import("@/views/sysManagement/role/sys_role_list.vue")
                    },
                    {
                        path: "/sysRoleInfoAdd",
                        meta: { title: "添加角色信息" },
                        name: "sysRoleInfoAdd",
                        component: () => import("@/views/sysManagement/role/sys_role_insert.vue")
                    },
                    {
                        path: "/sysRoleInfoEdit/:roleId:roleName:id",
                        meta: { title: "编辑角色信息" },
                        name: "sysRoleInfoEdit",
                        component: () => import("@/views/sysManagement/role/sys_role_edit.vue")
                    },

                    // 权限管理
                    {
                        path: "/sysPermissionInfo",
                        meta: { title: "未授权列表" },
                        name: "sysPermissionInfo",
                        component: () => import("@/views/sysManagement/permission/user_role_list.vue")
                    },
                    {
                        path: "/sysAssignedInfo",
                        meta: { title: "已授权列表" },
                        name: "sysAssignedInfo",
                        component: () => import("@/views/sysManagement/permission/user_assigned_list.vue")
                    },
                    {
                        path: "/userRoleEdit/:userId:id",
                        meta: { title: "编辑已授权信息" },
                        name: "userRoleEdit",
                        component: () => import("@/views/sysManagement/permission/user_role_edit.vue")
                    },
                    {
                        path: "/userRoleAuth/:userId",
                        meta: { title: "授权" },
                        name: "userRoleAuth",
                        component: () => import("@/views/sysManagement/permission/user_role_auth.vue")
                    },

                    // 反馈管理
                    {
                        path: "/feedBackView",
                        meta: { title: "反馈查看" },
                        name: "feedBackView",
                        component: () => import("@/views/sysManagement/feedback/feedback_list.vue")
                    },
                    {
                        path: "/recommendation",
                        meta: { title: "反馈提交" },
                        name: "recommendation",
                        component: () => import("@/views/sysManagement/feedback/recommendation.vue")
                    }
                ]
            },

            // 奖助学金管理模块
            {
                path: "/scholarshipManagement",
                name: "scholarshipManagement",
                component: () => import("../views/scholarshipManagement/scholarship_management.vue"),
                meta: {
                    title: "奖助学金管理",
                    name: "scholarshipManagement",
                    routerPath: "/scholarshipManagement",
                    isClosable: true
                },
                children: [
                    {
                        path: "/applicationReport",
                        meta: { title: "各类奖助学金报表" },
                        name: "applicationReport",
                        component: () => import("@/views/scholarshipManagement/applicationReport/applicationReport.vue")
                    },
                    {
                        path: "/scholarshipTypeView",
                        meta: { title: "各类奖学金申请信息查看" },
                        name: "scholarshipTypeView",
                        component: () => import("@/views/scholarshipManagement/apply_for/scholarship/scholarship_type_view.vue")
                    },
                    {
                        path: "/sApplyFor/:applyForName",
                        meta: { title: "奖学金申请" },
                        name: "sApplyFor",
                        component: () => import("@/views/scholarshipManagement/apply_for/scholarship/s_apply_for.vue")
                    },
                    {
                        path: "/gApplyFor",
                        meta: { title: "助学金申请" },
                        name: "gApplyFor",
                        component: () => import("@/views/scholarshipManagement/apply_for/grants/g_apply_for.vue")
                    },
                    {
                        path: "/evaluateTypeList",
                        meta: { title: "评定类型列表" },
                        name: "evaluateTypeList",
                        component: () => import("@/views/scholarshipManagement/evaluate_config/evaluate_type_list.vue")
                    },
                    {
                        path: "/evaluateTypeView",
                        meta: { title: "评定类型查看" },
                        name: "evaluateTypeView",
                        component: () => import("@/views/scholarshipManagement/evaluate_config/evaluate_type_view.vue")
                    },
                    {
                        path: "/evaluateTypeAdd",
                        meta: { title: "评定类型添加" },
                        name: "evaluateTypeAdd",
                        component: () => import("@/views/scholarshipManagement/evaluate_config/evaluate_type_insert.vue")
                    },
                    {
                        path: "/evaluateTypEdit/:id",
                        meta: { title: "评定类型编辑" },
                        name: "evaluateTypEdit",
                        component: () => import("@/views/scholarshipManagement/evaluate_config/evaluate_type_edit.vue")
                    },
                    {
                        path: "/scheduleView/:id",
                        meta: { title: "申请进度查看" },
                        name: "scheduleView",
                        component: () => import("@/views/scholarshipManagement/apply_for/schedule/schedule_view.vue")
                    },
                    {
                        path: "/myApplyFor",
                        meta: { title: "我的申请" },
                        name: "myApplyFor",
                        component: () => import("@/views/scholarshipManagement/apply_for/my_apply_for/my_apply_for.vue")
                    },
                    {
                        path: "/myApplyForDetail/:id",
                        meta: { title: "我的申请详情" },
                        name: "myApplyForDetail",
                        component: () => import("@/views/scholarshipManagement/apply_for/my_apply_for/my_apply_for_detail.vue")
                    },
                    {
                        path: "/teacherProcess",
                        meta: { title: "班主任/辅导员需要审核列表" },
                        name: "teacherProcess",
                        component: () => import("@/views/scholarshipManagement/process/teacher_process.vue")
                    },
                    {
                        path: "/teacherVerify/:afid:vid",
                        meta: { title: "班主任/辅导员审核" },
                        name: "teacherVerify",
                        component: () => import("@/views/scholarshipManagement/process/teacher_verify.vue")
                    },
                    {
                        path: "/teacherVerifyDetail/:afid:vid",
                        meta: { title: "班主任/辅导员查看审核详情" },
                        name: "teacherVerifyDetail",
                        component: () => import("@/views/scholarshipManagement/process/teacher_verify_de.vue")
                    },
                    {
                        path: "/academyProcess",
                        meta: { title: "学院需要审核列表" },
                        name: "academyProcess",
                        component: () => import("@/views/scholarshipManagement/process/academy_process.vue")
                    },
                    {
                        path: "/academyVerify/:afid:vid:uid",
                        meta: { title: "学院审核" },
                        name: "academyVerify",
                        component: () => import("@/views/scholarshipManagement/process/academy_verify.vue")
                    },
                    {
                        path: "/academyVerifyDetail/:afid:vid:uid",
                        meta: { title: "学院审核详情" },
                        name: "academyVerifyDetail",
                        component: () => import("@/views/scholarshipManagement/process/academy_verify_de.vue")
                    },
                    {
                        path: "/affairsOfficeProcess",
                        meta: { title: "学生处/教务处需要审核列表" },
                        name: "affairsOfficeProcess",
                        component: () => import("@/views/scholarshipManagement/process/affairs_office_process.vue")
                    },
                    {
                        path: "/affairsOfficeVerify/:afid:vid:uid",
                        meta: { title: "学生处/教务处审核" },
                        name: "affairsOfficeVerify",
                        component: () => import("@/views/scholarshipManagement/process/affairs_office_verify.vue")
                    },
                    {
                        path: "/affairsOfficeVerifyDetail/:afid:vid:uid",
                        meta: { title: "学生处/教务处审核详情" },
                        name: "affairsOfficeVerify",
                        component: () => import("@/views/scholarshipManagement/process/affairs_office_verify_de.vue")
                    }
                ]
            },

            // 奖助学金分配情况模块
            {
                path: "/allocationSituation",
                name: "allocationSituation",
                component: () => import("@/views/scholarshipManagement/allocation_situation/allocation_situation_management.vue"),
                meta: {
                    title: "班级奖助学金分配指标详情",
                    name: "allocationSituation",
                    routerPath: "/allocationSituation",
                    isClosable: true
                },
                children: [
                    {
                        path: "/allocationList/:id",
                        meta: { title: "奖助学金分配指标详情列表" },
                        name: "allocationList",
                        component: () => import("@/views/scholarshipManagement/allocation_situation/allocation_situation_list.vue")
                    },
                    {
                        path: "/allocationView/:id",
                        meta: { title: "奖助学金分配指标详情列表" },
                        name: "allocationView",
                        component: () => import("@/views/scholarshipManagement/allocation_situation/allocation_view.vue")
                    },
                    {
                        path: "/allocationCS/:id",
                        meta: { title: "添加奖助学金分配指标详情" },
                        name: "allocationCS",
                        component: () => import("@/views/scholarshipManagement/allocation_situation/allocation_add.vue")
                    },
                    {
                        path: "/allocationEdit/:schcode:accode:id",
                        meta: { title: "编辑奖助学金分配指标详情" },
                        name: "allocationEdit",
                        component: () => import("@/views/scholarshipManagement/allocation_situation/allocation_edit.vue")
                    }
                ]
            },

            // 公告信息管理模块
            {
                path: "/noticeManagement",
                name: "noticeManagement",
                component: () => import("@/views/noticeManagement/notice_management.vue"),
                meta: {
                    title: "公告信息管理",
                    name: "noticeManagement",
                    routerPath: "/noticeManagement",
                    isClosable: true
                },
                children: [
                    {
                        path: "/noticeListView",
                        meta: { title: "公告信息查看" },
                        name: "noticeListView",
                        component: () => import("@/views/noticeManagement/notice_view/notice_list_view.vue")
                    },
                    {
                        path: "/noticeList",
                        meta: { title: "公告信息查看" },
                        name: "noticeList",
                        component: () => import("@/views/noticeManagement/notice_view/notice_list.vue")
                    },
                    {
                        path: "/noticeDetails/:id",
                        meta: { title: "公告详情信息" },
                        name: "noticeDetails",
                        component: () => import("@/views/noticeManagement/notice_view/notice_details.vue")
                    },
                    {
                        path: "/noticeEdit/:id",
                        meta: { title: "修改公告信息" },
                        name: "noticeEdit",
                        component: () => import("@/views/noticeManagement/notice_view/notice_edit.vue")
                    },
                    {
                        path: "/noticeRelease",
                        meta: { title: "发布公告信息" },
                        name: "noticeRelease",
                        component: () => import("@/views/noticeManagement/notice_release/notice_release.vue")
                    }
                ]
            },

            // 专业课管理模块
            {
                path: "/curriculumManagement",
                name: "curriculumManagement",
                component: () => import("@/views/curriculumManagement/curriculum_management.vue"),
                meta: {
                    title: "专业课管理",
                    name: "curriculumManagement",
                    routerPath: "/curriculumManagement",
                    isClosable: true
                },
                children: [
                    {
                        path: "/curriculumList",
                        meta: { title: "班级专业课查看" },
                        name: "curriculumList",
                        component: () => import("@/views/curriculumManagement/class_curriculum_list.vue")
                    },
                    {
                        path: "/classCurriculumUploaded",
                        meta: { title: "上传班级专业课信息" },
                        name: "classCurriculumUploaded",
                        component: () => import("@/views/curriculumManagement/classCurriculumUploaded.vue")
                    }
                ]
            },
         
        ]
    }
];

// 创建并导出路由器实例
const router = createRouter({
    mode: 'hash',
    history: createWebHistory(process.env.BASE_URL),
    routes
});

// 路由守卫
router.beforeEach((to, from, next) => {
    if (to.path === '/login')
        return next();
    const tokenStr = window.sessionStorage.getItem('token');
    console.log(tokenStr);
    if (tokenStr) {
        console.log("未登录");
        next();
    }

    //return next('/login')

});

export default router;