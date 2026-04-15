import Vue from 'vue';
import VueRouter from 'vue-router';
import index from '../views/index.vue'
import login from '../views/account/login.vue';
Vue.use(VueRouter)

const routes = [
	// 主页
	{
		path: '/',
		name: 'index',
		component: index
	},
	// 登录
	{
		path: '/account/login',
		name: 'login',
		component: login
	},
	// 忘记密码
	{
		path: '/account/forgot',
		name: 'forgot',
		component: () => import('../views/account/forgot.vue')
	},
	// 注册账号
	{
		path: '/account/register',
		name: 'register',
		component: () => import('../views/account/register.vue')
	},
	{
    path: "/filePreview",
    name: "filePreview",
    component: () => import("../views/filePreview/filePreview.vue"),
    meta: {
			title: "文件预览",
    },
  },
														// 二维码生成结束
		// 媒体图片
	{
		path: '/media/image',
		name: 'media_image',
		component: () => import('../views/media/image.vue')
	},

	// 音乐
	// {
	// 	path: '/media/music',
	// 	name: 'media_music',
	// 	component: () => import('../views/media/music.vue')
	// },
	// 媒体视频
	{
		path: '/media/video',
		name: 'media_video',
		component: () => import('../views/media/video.vue')
	},
	// 媒体视频
	{
		path: '/user_center/index',
		name: 'user_center_index',
		component: () => import('../views/user_center/index.vue')
	},
	// 文章路由
	{
		path: '/article/list',
		name: 'article_list',
		component: () => import('../views/article/list.vue')
	},
	{
		path: '/article/details',
		name: 'article_details',
		component: () => import('../views/article/details.vue')
	},
	// 浏览网站
	// 收藏路由
	{
		path: '/user/collect',
		name: 'collect_list',
		component: () => import('../views/user/collect.vue')
	},
	// 点赞路由
	{
		path: '/user/praise',
		name: 'praise_list',
		component: () => import('../views/user/praise.vue')
	},

	{
		path: '/comment/table',
		name: 'comment_table',
		component: () => import('../views/comment/table.vue')
	},
	{
		path: '/comment/view',
		name: 'comment_view',
		component: () => import('../views/comment/view.vue')
	},

	
	{
		path: '/pay/detail',
		name: 'pay_detail',
		component: () => import('../views/pay/details.vue')
	},
	// 商品路由
	{
		path: '/goods/list',
		name: 'goods_list',
		component: () => import('../views/goods/list.vue')
	},
	{
		path: '/goods/details',
		name: 'goods_details',
		component: () => import('../views/goods/details.vue')
	},
		// 购物车路由
	{
		path: '/cart/list',
		name: 'cart_list',
		component: () => import('../views/cart/list.vue')
	},
	// 订单路由
	{
		path: '/order/list',
		name: 'order_list',
		component: () => import('../views/order/list.vue')
	},
	{
		path: '/order/details',
		name: 'order_details',
		component: () => import('../views/order/details.vue')
	},
		

	// 公告路由
	{
		path: '/notice/list',
		name: 'notice_list',
		component: () => import('../views/notice/list.vue')
	},
	{
		path: '/notice/details',
		name: 'notice_details',
		component: () => import('../views/notice/details.vue')
	},
	// 普通用户表格路由
	{
		path: '/regular_user/table',
		name: '/regular_user_table',
		component: () => import('../views/regular_user/table.vue')
	},
	// 普通用户详情路由
	{
		path: '/regular_user/view',
		name: '/regular_user_view',
		component: () => import('../views/regular_user/view.vue')
	},
	
	
	
	
	
	// 审核用户表格路由
	{
		path: '/audit_user/table',
		name: '/audit_user_table',
		component: () => import('../views/audit_user/table.vue')
	},
	// 审核用户详情路由
	{
		path: '/audit_user/view',
		name: '/audit_user_view',
		component: () => import('../views/audit_user/view.vue')
	},
	
	
	
	
	
	// 社区帖子表格路由
	{
		path: '/community_post/table',
		name: '/community_post_table',
		component: () => import('../views/community_post/table.vue')
	},
	// 社区帖子详情路由
	{
		path: '/community_post/view',
		name: '/community_post_view',
		component: () => import('../views/community_post/view.vue')
	},
	
		// 社区帖子列表路由
	{
		path: '/community_post/list',
		name: '/community_post_list',
		component: () => import('../views/community_post/list.vue')
	},
	
		// 社区帖子详情路由
	{
		path: '/community_post/details',
		name: '/community_post_details',
		component: () => import('../views/community_post/details.vue')
	},
	
	
	
	// 帖子分类表格路由
	{
		path: '/post_categories/table',
		name: '/post_categories_table',
		component: () => import('../views/post_categories/table.vue')
	},
	// 帖子分类详情路由
	{
		path: '/post_categories/view',
		name: '/post_categories_view',
		component: () => import('../views/post_categories/view.vue')
	},
	
	
	
	
	
	// 话题信息表格路由
	{
		path: '/topic_information/table',
		name: '/topic_information_table',
		component: () => import('../views/topic_information/table.vue')
	},
	// 话题信息详情路由
	{
		path: '/topic_information/view',
		name: '/topic_information_view',
		component: () => import('../views/topic_information/view.vue')
	},
	
		// 话题信息列表路由
	{
		path: '/topic_information/list',
		name: '/topic_information_list',
		component: () => import('../views/topic_information/list.vue')
	},
	
		// 话题信息详情路由
	{
		path: '/topic_information/details',
		name: '/topic_information_details',
		component: () => import('../views/topic_information/details.vue')
	},
	
	
	
	// 游戏百科表格路由
	{
		path: '/game_encyclopedia/table',
		name: '/game_encyclopedia_table',
		component: () => import('../views/game_encyclopedia/table.vue')
	},
	// 游戏百科详情路由
	{
		path: '/game_encyclopedia/view',
		name: '/game_encyclopedia_view',
		component: () => import('../views/game_encyclopedia/view.vue')
	},
	
		// 游戏百科列表路由
	{
		path: '/game_encyclopedia/list',
		name: '/game_encyclopedia_list',
		component: () => import('../views/game_encyclopedia/list.vue')
	},
	
		// 游戏百科详情路由
	{
		path: '/game_encyclopedia/details',
		name: '/game_encyclopedia_details',
		component: () => import('../views/game_encyclopedia/details.vue')
	},
	
	
	
	// 游戏分类表格路由
	{
		path: '/game_categories/table',
		name: '/game_categories_table',
		component: () => import('../views/game_categories/table.vue')
	},
	// 游戏分类详情路由
	{
		path: '/game_categories/view',
		name: '/game_categories_view',
		component: () => import('../views/game_categories/view.vue')
	},
	
	
	
	
	
	// 道具商城表格路由
	{
		path: '/props_mall/table',
		name: '/props_mall_table',
		component: () => import('../views/props_mall/table.vue')
	},
	// 道具商城详情路由
	{
		path: '/props_mall/view',
		name: '/props_mall_view',
		component: () => import('../views/props_mall/view.vue')
	},
	
		// 道具商城列表路由
	{
		path: '/props_mall/list',
		name: '/props_mall_list',
		component: () => import('../views/props_mall/list.vue')
	},
	
		// 道具商城详情路由
	{
		path: '/props_mall/details',
		name: '/props_mall_details',
		component: () => import('../views/props_mall/details.vue')
	},
	
	
	
	// 福利商城表格路由
	{
		path: '/benefits_mall/table',
		name: '/benefits_mall_table',
		component: () => import('../views/benefits_mall/table.vue')
	},
	// 福利商城详情路由
	{
		path: '/benefits_mall/view',
		name: '/benefits_mall_view',
		component: () => import('../views/benefits_mall/view.vue')
	},
	
		// 福利商城列表路由
	{
		path: '/benefits_mall/list',
		name: '/benefits_mall_list',
		component: () => import('../views/benefits_mall/list.vue')
	},
	
		// 福利商城详情路由
	{
		path: '/benefits_mall/details',
		name: '/benefits_mall_details',
		component: () => import('../views/benefits_mall/details.vue')
	},
	
	
	
	// 兑换记录表格路由
	{
		path: '/redemption_history/table',
		name: '/redemption_history_table',
		component: () => import('../views/redemption_history/table.vue')
	},
	// 兑换记录详情路由
	{
		path: '/redemption_history/view',
		name: '/redemption_history_view',
		component: () => import('../views/redemption_history/view.vue')
	},
		// 兑换记录添加路由
	{
		path: '/redemption_history/edit',
		name: '/redemption_history_edit',
		component: () => import('../views/redemption_history/edit.vue')
	},
	
	
	
	
	
	// 举报反馈表格路由
	{
		path: '/report_and_feedback/table',
		name: '/report_and_feedback_table',
		component: () => import('../views/report_and_feedback/table.vue')
	},
	// 举报反馈详情路由
	{
		path: '/report_and_feedback/view',
		name: '/report_and_feedback_view',
		component: () => import('../views/report_and_feedback/view.vue')
	},
		// 举报反馈添加路由
	{
		path: '/report_and_feedback/edit',
		name: '/report_and_feedback_edit',
		component: () => import('../views/report_and_feedback/edit.vue')
	},
	
	
	
	
	
	// 签到记录表格路由
	{
		path: '/check_in_record/table',
		name: '/check_in_record_table',
		component: () => import('../views/check_in_record/table.vue')
	},
	// 签到记录详情路由
	{
		path: '/check_in_record/view',
		name: '/check_in_record_view',
		component: () => import('../views/check_in_record/view.vue')
	},
		// 签到记录添加路由
	{
		path: '/check_in_record/edit',
		name: '/check_in_record_edit',
		component: () => import('../views/check_in_record/edit.vue')
	},
	
	
	
	
	
	// 认证申请表格路由
	{
		path: '/certification_application/table',
		name: '/certification_application_table',
		component: () => import('../views/certification_application/table.vue')
	},
	// 认证申请详情路由
	{
		path: '/certification_application/view',
		name: '/certification_application_view',
		component: () => import('../views/certification_application/view.vue')
	},
	
	
	
	
	

	// 用户路由
	{
		path: '/user/index',
		name: 'user_index',
		component: () => import('../views/user/index.vue')
	},
	// 基本信息
	{
		path: '/user/info',
		name: 'user_info',
		component: () => import('../views/user/info.vue')
	},
	// 钱包充值
	{
		path: '/user/wallet',
		name: 'user_wallet',
		component: () => import('../views/user/wallet.vue')
	},
	{
	    path: "/user/my_home_page",
	    name: "my_home_page",
	    component: () => import("../views/user/my_home_page.vue"),
	},
	// 找回密码
	{
		path: '/user/password',
		name: 'user_password',
		component: () => import('../views/user/password.vue')
	},

	// 搜索
	{
		path: '/search',
		name: 'search',
		component: () => import('../views/search/index.vue')
	},
	// 局部搜索
	{
		path: '/search/details',
		name: 'search_details',
		component: () => import('../views/search/details.vue')
	}
]

const router = new VueRouter({
	mode: 'hash',
	base: process.env.BASE_URL,
	routes
})

router.afterEach((to, from, next) => {
	let title = "基于Spring Boot + Vue的游戏玩家社区平台-home";
	document.title = title;
	document.logo = "基于Spring Boot + Vue的游戏玩家社区平台"
})


router.beforeEach((to, from, next) => {
  window.scrollTo(0, 0);
  next();
});

export default router
