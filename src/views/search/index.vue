<template>
  <div class="page_search search_index">
	<div class="warp">
	  <div class="container">
		<div class="row">
		  <div class="col-12">
			<div class="card_result_search">
			  <div class="title">搜索结果</div>
				<!-- 商品搜索结果 -->
			  <list_result_search
				:list="result_goods"
				title="道具商城"
				source_table="goods"
			  ></list_result_search>

				<!-- 文章搜索结果 -->
			  <list_result_search
				:list="result_article"
				title="游戏资讯"
				source_table="article"
			  ></list_result_search>


						  <list_result_search
				v-if="$check_action('/regular_user/list', 'get')"
				:list="result_regular_user_user_name"
				title="普通用户用户姓名"
				source_table="regular_user"
			  ></list_result_search>
																		  <list_result_search
				v-if="$check_action('/audit_user/list', 'get')"
				:list="result_audit_user_user_name"
				title="审核用户用户姓名"
				source_table="audit_user"
			  ></list_result_search>
															  <list_result_search
				v-if="$check_action('/community_post/list', 'get')"
				:list="result_community_post_post_title"
				title="社区帖子帖子标题"
				source_table="community_post"
			  ></list_result_search>
								  <list_result_search
				v-if="$check_action('/community_post/list', 'get')"
				:list="result_community_post_post_categories"
				title="社区帖子帖子分类"
				source_table="community_post"
			  ></list_result_search>
																					  <list_result_search
				v-if="$check_action('/post_categories/list', 'get')"
				:list="result_post_categories_post_categories"
				title="帖子分类帖子分类"
				source_table="post_categories"
			  ></list_result_search>
									  <list_result_search
				v-if="$check_action('/topic_information/list', 'get')"
				:list="result_topic_information_topic_name"
				title="话题信息话题名称"
				source_table="topic_information"
			  ></list_result_search>
								  <list_result_search
				v-if="$check_action('/topic_information/list', 'get')"
				:list="result_topic_information_topic_tag"
				title="话题信息话题标签"
				source_table="topic_information"
			  ></list_result_search>
																		  <list_result_search
				v-if="$check_action('/game_encyclopedia/list', 'get')"
				:list="result_game_encyclopedia_game_title"
				title="游戏百科游戏名称"
				source_table="game_encyclopedia"
			  ></list_result_search>
								  <list_result_search
				v-if="$check_action('/game_encyclopedia/list', 'get')"
				:list="result_game_encyclopedia_game_categories"
				title="游戏百科游戏分类"
				source_table="game_encyclopedia"
			  ></list_result_search>
																								  <list_result_search
				v-if="$check_action('/game_categories/list', 'get')"
				:list="result_game_categories_game_categories"
				title="游戏分类游戏分类"
				source_table="game_categories"
			  ></list_result_search>
									  <list_result_search
				v-if="$check_action('/props_mall/list', 'get')"
				:list="result_props_mall_ordering_instructions"
				title="道具商城下单须知"
				source_table="props_mall"
			  ></list_result_search>
									  <list_result_search
				v-if="$check_action('/benefits_mall/list', 'get')"
				:list="result_benefits_mall_product_name"
				title="福利商城商品名称"
				source_table="benefits_mall"
			  ></list_result_search>
																					  <list_result_search
				v-if="$check_action('/redemption_history/list', 'get')"
				:list="result_redemption_history_product_name"
				title="兑换记录商品名称"
				source_table="redemption_history"
			  ></list_result_search>
														  <list_result_search
				v-if="$check_action('/redemption_history/list', 'get')"
				:list="result_redemption_history_user_name"
				title="兑换记录用户姓名"
				source_table="redemption_history"
			  ></list_result_search>
																		  <list_result_search
				v-if="$check_action('/report_and_feedback/list', 'get')"
				:list="result_report_and_feedback_report_title"
				title="举报反馈举报标题"
				source_table="report_and_feedback"
			  ></list_result_search>
											  <list_result_search
				v-if="$check_action('/report_and_feedback/list', 'get')"
				:list="result_report_and_feedback_user_name"
				title="举报反馈用户姓名"
				source_table="report_and_feedback"
			  ></list_result_search>
																		  <list_result_search
				v-if="$check_action('/check_in_record/list', 'get')"
				:list="result_check_in_record_user_name"
				title="签到记录用户姓名"
				source_table="check_in_record"
			  ></list_result_search>
																					  <list_result_search
				v-if="$check_action('/certification_application/list', 'get')"
				:list="result_certification_application_user_name"
				title="认证申请用户姓名"
				source_table="certification_application"
			  ></list_result_search>
														  <list_result_search
				v-if="$check_action('/certification_application/list', 'get')"
				:list="result_certification_application_authentication_type"
				title="认证申请认证类型"
				source_table="certification_application"
			  ></list_result_search>
									</div>
		  </div>
		</div>
	  </div>
	</div>
  </div>
</template>

<script>
import mixin from "../../mixins/page.js";
import list_result_search from "../../components/diy/list_result_search.vue";

export default {
  mixins: [mixin],
  data() {
	return {
	  "query": {
		word: "",
	  },
	  "result_goods": [],
	  "result_article": [],
						"result_regular_user_user_name":[],
																		"result_audit_user_user_name":[],
															"result_community_post_post_title":[],
								"result_community_post_post_categories":[],
																					"result_post_categories_post_categories":[],
									"result_topic_information_topic_name":[],
								"result_topic_information_topic_tag":[],
																		"result_game_encyclopedia_game_title":[],
								"result_game_encyclopedia_game_categories":[],
																								"result_game_categories_game_categories":[],
									"result_props_mall_ordering_instructions":[],
									"result_benefits_mall_product_name":[],
																					"result_redemption_history_product_name":[],
														"result_redemption_history_user_name":[],
																		"result_report_and_feedback_report_title":[],
											"result_report_and_feedback_user_name":[],
																		"result_check_in_record_user_name":[],
																					"result_certification_application_user_name":[],
														"result_certification_application_authentication_type":[],
							};
  },
  methods: {
	/**
	 * 获取${fmodel.filter.cart_name}
	 */
	get_goods() {
	  this.$get("~/api/goods/get_list", { page: 1, size: 10, title: this.query.word }, (json) => {
		if (json.result) {
		  this.result_goods = json.result.list;
		}
	  });
	},
	/**
	 * 获取文章
	 */
	get_article() {
	  this.$get("~/api/article/get_list", { page: 1, size: 10, title: this.query.word }, (json) => {
		if (json.result) {
		  this.result_article = json.result.list;
		}
	  });
	},

				/**
	 * 获取user_name
	 */
	get_regular_user_user_name(){
		let url = "~/api/regular_user/get_list";
		let params = { 
			page: 1,
		 	size: 10,
			"user_name": this.query.word,
					};
		this.$get(url, params, (json) => {
		  if (json.result) {
			var result_regular_user_user_name = json.result.list;
			result_regular_user_user_name.map(o => o.title = o['user_name'])
	  			this.result_regular_user_user_name = result_regular_user_user_name
		 	}
		});
	},
																/**
	 * 获取user_name
	 */
	get_audit_user_user_name(){
		let url = "~/api/audit_user/get_list";
		let params = { 
			page: 1,
		 	size: 10,
			"user_name": this.query.word,
					};
		this.$get(url, params, (json) => {
		  if (json.result) {
			var result_audit_user_user_name = json.result.list;
			result_audit_user_user_name.map(o => o.title = o['user_name'])
	  			this.result_audit_user_user_name = result_audit_user_user_name
		 	}
		});
	},
													/**
	 * 获取post_title
	 */
	get_community_post_post_title(){
		let url = "~/api/community_post/get_list";
		let params = { 
			page: 1,
		 	size: 10,
			"post_title": this.query.word,
						examine_state: "已通过",
					};
		this.$get(url, params, (json) => {
		  if (json.result) {
			var result_community_post_post_title = json.result.list;
			result_community_post_post_title.map(o => o.title = o['post_title'])
	  			this.result_community_post_post_title = result_community_post_post_title
		 	}
		});
	},
						/**
	 * 获取post_categories
	 */
	get_community_post_post_categories(){
		let url = "~/api/community_post/get_list";
		let params = { 
			page: 1,
		 	size: 10,
			"post_categories": this.query.word,
						examine_state: "已通过",
					};
		this.$get(url, params, (json) => {
		  if (json.result) {
			var result_community_post_post_categories = json.result.list;
			result_community_post_post_categories.map(o => o.title = o['post_categories'])
	  			this.result_community_post_post_categories = result_community_post_post_categories
		 	}
		});
	},
																			/**
	 * 获取post_categories
	 */
	get_post_categories_post_categories(){
		let url = "~/api/post_categories/get_list";
		let params = { 
			page: 1,
		 	size: 10,
			"post_categories": this.query.word,
					};
		this.$get(url, params, (json) => {
		  if (json.result) {
			var result_post_categories_post_categories = json.result.list;
			result_post_categories_post_categories.map(o => o.title = o['post_categories'])
	  			this.result_post_categories_post_categories = result_post_categories_post_categories
		 	}
		});
	},
							/**
	 * 获取topic_name
	 */
	get_topic_information_topic_name(){
		let url = "~/api/topic_information/get_list";
		let params = { 
			page: 1,
		 	size: 10,
			"topic_name": this.query.word,
					};
		this.$get(url, params, (json) => {
		  if (json.result) {
			var result_topic_information_topic_name = json.result.list;
			result_topic_information_topic_name.map(o => o.title = o['topic_name'])
	  			this.result_topic_information_topic_name = result_topic_information_topic_name
		 	}
		});
	},
						/**
	 * 获取topic_tag
	 */
	get_topic_information_topic_tag(){
		let url = "~/api/topic_information/get_list";
		let params = { 
			page: 1,
		 	size: 10,
			"topic_tag": this.query.word,
					};
		this.$get(url, params, (json) => {
		  if (json.result) {
			var result_topic_information_topic_tag = json.result.list;
			result_topic_information_topic_tag.map(o => o.title = o['topic_tag'])
	  			this.result_topic_information_topic_tag = result_topic_information_topic_tag
		 	}
		});
	},
																/**
	 * 获取game_title
	 */
	get_game_encyclopedia_game_title(){
		let url = "~/api/game_encyclopedia/get_list";
		let params = { 
			page: 1,
		 	size: 10,
			"game_title": this.query.word,
					};
		this.$get(url, params, (json) => {
		  if (json.result) {
			var result_game_encyclopedia_game_title = json.result.list;
			result_game_encyclopedia_game_title.map(o => o.title = o['game_title'])
	  			this.result_game_encyclopedia_game_title = result_game_encyclopedia_game_title
		 	}
		});
	},
						/**
	 * 获取game_categories
	 */
	get_game_encyclopedia_game_categories(){
		let url = "~/api/game_encyclopedia/get_list";
		let params = { 
			page: 1,
		 	size: 10,
			"game_categories": this.query.word,
					};
		this.$get(url, params, (json) => {
		  if (json.result) {
			var result_game_encyclopedia_game_categories = json.result.list;
			result_game_encyclopedia_game_categories.map(o => o.title = o['game_categories'])
	  			this.result_game_encyclopedia_game_categories = result_game_encyclopedia_game_categories
		 	}
		});
	},
																						/**
	 * 获取game_categories
	 */
	get_game_categories_game_categories(){
		let url = "~/api/game_categories/get_list";
		let params = { 
			page: 1,
		 	size: 10,
			"game_categories": this.query.word,
					};
		this.$get(url, params, (json) => {
		  if (json.result) {
			var result_game_categories_game_categories = json.result.list;
			result_game_categories_game_categories.map(o => o.title = o['game_categories'])
	  			this.result_game_categories_game_categories = result_game_categories_game_categories
		 	}
		});
	},
							/**
	 * 获取ordering_instructions
	 */
	get_props_mall_ordering_instructions(){
		let url = "~/api/props_mall/get_list";
		let params = { 
			page: 1,
		 	size: 10,
			"ordering_instructions": this.query.word,
					};
		this.$get(url, params, (json) => {
		  if (json.result) {
			var result_props_mall_ordering_instructions = json.result.list;
			result_props_mall_ordering_instructions.map(o => o.title = o['ordering_instructions'])
	  			this.result_props_mall_ordering_instructions = result_props_mall_ordering_instructions
		 	}
		});
	},
							/**
	 * 获取product_name
	 */
	get_benefits_mall_product_name(){
		let url = "~/api/benefits_mall/get_list";
		let params = { 
			page: 1,
		 	size: 10,
			"product_name": this.query.word,
					};
		this.$get(url, params, (json) => {
		  if (json.result) {
			var result_benefits_mall_product_name = json.result.list;
			result_benefits_mall_product_name.map(o => o.title = o['product_name'])
	  			this.result_benefits_mall_product_name = result_benefits_mall_product_name
		 	}
		});
	},
																			/**
	 * 获取product_name
	 */
	get_redemption_history_product_name(){
		let url = "~/api/redemption_history/get_list";
		let params = { 
			page: 1,
		 	size: 10,
			"product_name": this.query.word,
					};
		this.$get(url, params, (json) => {
		  if (json.result) {
			var result_redemption_history_product_name = json.result.list;
			result_redemption_history_product_name.map(o => o.title = o['product_name'])
	  			this.result_redemption_history_product_name = result_redemption_history_product_name
		 	}
		});
	},
												/**
	 * 获取user_name
	 */
	get_redemption_history_user_name(){
		let url = "~/api/redemption_history/get_list";
		let params = { 
			page: 1,
		 	size: 10,
			"user_name": this.query.word,
					};
		this.$get(url, params, (json) => {
		  if (json.result) {
			var result_redemption_history_user_name = json.result.list;
			result_redemption_history_user_name.map(o => o.title = o['user_name'])
	  			this.result_redemption_history_user_name = result_redemption_history_user_name
		 	}
		});
	},
																/**
	 * 获取report_title
	 */
	get_report_and_feedback_report_title(){
		let url = "~/api/report_and_feedback/get_list";
		let params = { 
			page: 1,
		 	size: 10,
			"report_title": this.query.word,
						examine_state: "已通过",
					};
		this.$get(url, params, (json) => {
		  if (json.result) {
			var result_report_and_feedback_report_title = json.result.list;
			result_report_and_feedback_report_title.map(o => o.title = o['report_title'])
	  			this.result_report_and_feedback_report_title = result_report_and_feedback_report_title
		 	}
		});
	},
									/**
	 * 获取user_name
	 */
	get_report_and_feedback_user_name(){
		let url = "~/api/report_and_feedback/get_list";
		let params = { 
			page: 1,
		 	size: 10,
			"user_name": this.query.word,
						examine_state: "已通过",
					};
		this.$get(url, params, (json) => {
		  if (json.result) {
			var result_report_and_feedback_user_name = json.result.list;
			result_report_and_feedback_user_name.map(o => o.title = o['user_name'])
	  			this.result_report_and_feedback_user_name = result_report_and_feedback_user_name
		 	}
		});
	},
																/**
	 * 获取user_name
	 */
	get_check_in_record_user_name(){
		let url = "~/api/check_in_record/get_list";
		let params = { 
			page: 1,
		 	size: 10,
			"user_name": this.query.word,
					};
		this.$get(url, params, (json) => {
		  if (json.result) {
			var result_check_in_record_user_name = json.result.list;
			result_check_in_record_user_name.map(o => o.title = o['user_name'])
	  			this.result_check_in_record_user_name = result_check_in_record_user_name
		 	}
		});
	},
																			/**
	 * 获取user_name
	 */
	get_certification_application_user_name(){
		let url = "~/api/certification_application/get_list";
		let params = { 
			page: 1,
		 	size: 10,
			"user_name": this.query.word,
						examine_state: "已通过",
					};
		this.$get(url, params, (json) => {
		  if (json.result) {
			var result_certification_application_user_name = json.result.list;
			result_certification_application_user_name.map(o => o.title = o['user_name'])
	  			this.result_certification_application_user_name = result_certification_application_user_name
		 	}
		});
	},
												/**
	 * 获取authentication_type
	 */
	get_certification_application_authentication_type(){
		let url = "~/api/certification_application/get_list";
		let params = { 
			page: 1,
		 	size: 10,
			"authentication_type": this.query.word,
						examine_state: "已通过",
					};
		this.$get(url, params, (json) => {
		  if (json.result) {
			var result_certification_application_authentication_type = json.result.list;
			result_certification_application_authentication_type.map(o => o.title = o['authentication_type'])
	  			this.result_certification_application_authentication_type = result_certification_application_authentication_type
		 	}
		});
	},
						
  },
  components: { list_result_search },
	created(){
    this.query.word = this.$route.query.word || "";
  },
  mounted() {
	this.get_goods();
	this.get_article();
					this.get_regular_user_user_name();
																	this.get_audit_user_user_name();
														this.get_community_post_post_title();
							this.get_community_post_post_categories();
																				this.get_post_categories_post_categories();
								this.get_topic_information_topic_name();
							this.get_topic_information_topic_tag();
																	this.get_game_encyclopedia_game_title();
							this.get_game_encyclopedia_game_categories();
																							this.get_game_categories_game_categories();
								this.get_props_mall_ordering_instructions();
								this.get_benefits_mall_product_name();
																				this.get_redemption_history_product_name();
													this.get_redemption_history_user_name();
																	this.get_report_and_feedback_report_title();
										this.get_report_and_feedback_user_name();
																	this.get_check_in_record_user_name();
																				this.get_certification_application_user_name();
													this.get_certification_application_authentication_type();
						  },
  watch: {
	$route() {
	  $.push(this.query, this.$route.query);
	  this.get_goods();
	  this.get_article();
				  this.get_regular_user_user_name();
																  this.get_audit_user_user_name();
													  this.get_community_post_post_title();
						  this.get_community_post_post_categories();
																			  this.get_post_categories_post_categories();
							  this.get_topic_information_topic_name();
						  this.get_topic_information_topic_tag();
																  this.get_game_encyclopedia_game_title();
						  this.get_game_encyclopedia_game_categories();
																						  this.get_game_categories_game_categories();
							  this.get_props_mall_ordering_instructions();
							  this.get_benefits_mall_product_name();
																			  this.get_redemption_history_product_name();
												  this.get_redemption_history_user_name();
																  this.get_report_and_feedback_report_title();
									  this.get_report_and_feedback_user_name();
																  this.get_check_in_record_user_name();
																			  this.get_certification_application_user_name();
												  this.get_certification_application_authentication_type();
							},
  },
};
</script>

<style scoped>
.card_search {
  text-align: center;
}
.card_result_search>.title {
  text-align: center;
  padding: 10px 0;
}
</style>
