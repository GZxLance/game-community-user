<template>
	<el-main class="bg edit_wrap">
		<el-form ref="form" :model="form" :rules="rules" status-icon label-width="120px" v-if="is_view()">
		<el-row class="row_ce">
												<el-col v-if="$check_field('get','game_title') || $check_field('add','game_title') || $check_field('set','game_title')" :xs="24" :sm="12" :lg="8" class="el_form_item_warp">
				<el-form-item label="游戏名称" prop="game_title">
												<el-input id="game_title" v-model="form['game_title']" placeholder="请输入游戏名称"
							v-if="(form['game_encyclopedia_id'] && $check_field('set','game_title')) || (!form['game_encyclopedia_id'] && $check_field('add','game_title'))" :disabled="disabledObj['game_title_isDisabled']">
									</el-input>
					<div v-else-if="$check_field('get','game_title')">
						{{form['game_title']}}
									</div>
														</el-form-item>
			</el-col>
																<el-col v-if="$check_field('get','game_categories') || $check_field('add','game_categories') || $check_field('set','game_categories')" :xs="24" :sm="12" :lg="8" class="el_form_item_warp">
				<el-form-item label="游戏分类" prop="game_categories">
								<el-cascader id="game_categories" v-model="form['game_categories']" :options="game_categories_tree" :props="game_categories_cascader" :show-all-levels="false" clearable 
      					placeholder="请选择游戏分类" 
      					v-if="(form['game_encyclopedia_id'] && $check_field('set', 'game_categories')) || (!form['game_encyclopedia_id'] && $check_field('add', 'game_categories'))">
   		 			</el-cascader>
					<div v-else-if="$check_field('get','game_categories')">{{form['game_categories']}}</div>
										</el-form-item>
			</el-col>
																<el-col v-if="$check_field('get','date_of_issue') || $check_field('add','date_of_issue') || $check_field('set','date_of_issue')" :xs="24" :sm="12" :lg="8" class="el_form_item_warp">
				<el-form-item label="发行日期" prop="date_of_issue">
								<el-date-picker :disabled="disabledObj['date_of_issue_isDisabled']" v-if="(form['game_encyclopedia_id'] && $check_field('set','date_of_issue')) || (!form['game_encyclopedia_id'] && $check_field('add','date_of_issue'))" id="date_of_issue"
						v-model="form['date_of_issue']" type="date" placeholder="选择日期" value-format="yyyy-MM-dd">
					</el-date-picker>
					<div v-else-if="$check_field('get','date_of_issue')">{{form['date_of_issue']}}</div>
										</el-form-item>
			</el-col>
																<el-col v-if="$check_field('get','game_publisher') || $check_field('add','game_publisher') || $check_field('set','game_publisher')" :xs="24" :sm="12" :lg="8" class="el_form_item_warp">
				<el-form-item label="游戏发行商" prop="game_publisher">
												<el-input id="game_publisher" v-model="form['game_publisher']" placeholder="请输入游戏发行商"
							v-if="(form['game_encyclopedia_id'] && $check_field('set','game_publisher')) || (!form['game_encyclopedia_id'] && $check_field('add','game_publisher'))" :disabled="disabledObj['game_publisher_isDisabled']">
									</el-input>
					<div v-else-if="$check_field('get','game_publisher')">
						{{form['game_publisher']}}
									</div>
														</el-form-item>
			</el-col>
																<el-col v-if="$check_field('get','download_link') || $check_field('add','download_link') || $check_field('set','download_link')" :xs="24" :sm="12" :lg="8" class="el_form_item_warp">
				<el-form-item label="下载链接" prop="download_link">
												<el-input id="download_link" v-model="form['download_link']" placeholder="请输入下载链接"
							v-if="(form['game_encyclopedia_id'] && $check_field('set','download_link')) || (!form['game_encyclopedia_id'] && $check_field('add','download_link'))" :disabled="disabledObj['download_link_isDisabled']">
									</el-input>
					<div v-else-if="$check_field('get','download_link')">
						{{form['download_link']}}
									</div>
														</el-form-item>
			</el-col>
																<el-col v-if="$check_field('get','cover_image') || $check_field('add','cover_image') || $check_field('set','cover_image')" :xs="24" :sm="12" :lg="8" class="el_form_item_warp">
				<el-form-item label="封面图片" prop="cover_image">
								<el-upload :disabled="disabledObj['cover_image_isDisabled']" class="avatar-uploader" drag
						accept="image/gif, image/jpeg, image/png, image/jpg" action="" :http-request="upload_cover_image"
						:show-file-list="false" v-if="(form['game_encyclopedia_id'] && $check_field('set','cover_image')) || (!form['game_encyclopedia_id'] && $check_field('add','cover_image'))">
						<img id="cover_image" v-if="form['cover_image']" :src="$fullUrl(form['cover_image'])" class="avatar">
						<i v-else class="el-icon-plus avatar-uploader-icon"></i>
					</el-upload>
					<el-image v-else-if="$check_field('get','cover_image')" style="width: 100px; height: 100px"
						:src="$fullUrl(form['cover_image'])" :preview-src-list="[$fullUrl(form['cover_image'])]">
						<div slot="error" class="image-slot">
							<img src="../../../public/img/error.png" style="width: 90px; height: 90px" />
						</div>
					</el-image>
										</el-form-item>
			</el-col>
													<el-col v-if="$check_field('get','content_introduction') || $check_field('add','content_introduction') || $check_field('set','content_introduction')" :xs="24" :sm="24" :lg="24" class="el_form_editor_warp">
				<el-form-item label="内容介绍" prop="content_introduction">
					<!-- <quill-editor v-model.number="form['content_introduction']"
						v-if="(form['game_encyclopedia_id'] && $check_field('set','content_introduction')) || (!form['game_encyclopedia_id'] && $check_field('add','content_introduction')) ">
					</quill-editor> -->
					<ai_editor
						v-if="(form['game_encyclopedia_id'] && $check_field('set','content_introduction')) || (!form['game_encyclopedia_id'] && $check_field('add','content_introduction'))"
						class="editor el_form_editor_warp" 
						:key="form.game_encyclopedia_id" 
						:details="form.content_introduction"
						:form="form"
						@blur_comment="blur_comment_content_introduction"
						@update_comment="update_comment_content_introduction"
						:publish_flag="false" />
					<div v-else-if="$check_field('get','content_introduction')" v-html="form['content_introduction']"></div>
				</el-form-item>
			</el-col>
						
	
	
	
		
		
	
	
	
		
		</el-row>
					<el-col :xs="24" :sm="12" :lg="8" class="el_form_btn_warp">
				<el-form-item v-if="$check_action('/game_encyclopedia/view','set') || $check_action('/game_encyclopedia/view','add')">
					<el-button type="primary" @click="submit()">提交</el-button>
					<el-button @click="cancel()">取消</el-button>
				</el-form-item>
				<el-form-item v-else>
					<el-button @click="cancel()">返回</el-button>
				</el-form-item>
			</el-col>

		</el-form>
	</el-main>
</template>

<script>
	import mixin from "@/mixins/page.js";
							              							
	export default {
		mixins: [mixin],
		components: {
																																							},
		data() {
			return {
				field: "game_encyclopedia_id",
				url_add: "~/api/game_encyclopedia/add?",
				url_set: "~/api/game_encyclopedia/set?",
				url_get_obj: "~/api/game_encyclopedia/get_obj?",
				url_get_list: "~/api/game_encyclopedia/get_list?",
				url_upload: "~/api/game_encyclopedia/upload?",

				query: {
					"game_encyclopedia_id": 0,
					like: 0,
				},
				rules: {
																																																																							},
				form: {
								"game_title":  '', // 游戏名称
										"game_categories":  '', // 游戏分类
										"date_of_issue":  '', // 发行日期
										"game_publisher":  '', // 游戏发行商
										"download_link":  '', // 下载链接
										"cover_image":  '', // 封面图片
										"content_introduction":  '', // 内容介绍
												"game_encyclopedia_id": 0, // ID
													"create_by": this.$store.state.user.user_id,
						},
				disabledObj:{
								"game_title_isDisabled": false,
										"game_categories_isDisabled": false,
										"date_of_issue_isDisabled": false,
										"game_publisher_isDisabled": false,
										"download_link_isDisabled": false,
										"cover_image_isDisabled": false,
										"content_introduction_isDisabled": false,
										},


																game_categories_cascader: {
					value: 'game_categories',
					label: 'game_categories',
					children: 'children',
					emitPath: false,
					expandTrigger: 'hover',
				},
				// 商品分类树形数据
				game_categories_tree: [],
						// 游戏分类选项列表
				list_game_categories: [""],
																																										
										}
		},
		computed: {
			aiForm() {
				let form = {
																																																																													};
				return form;
			},
											},
		methods: {
															  openPreview(file) {
	    window.open(file.url)
	  },
		
	
					
				/**
			 * 获取游戏分类列表
			 */
			async get_list_game_categories() {
				let param = {}
																																																																							var json = await this.$get("~/api/game_categories/get_list?",param);
				if(json.result && json.result.list){
					if (json.result.list.length > 0 && 'type' in json.result.list[0]) {
						json.result.list = json.result.list.filter(item => item.type == 1);
					}
							const hasFatherId = json.result.list.some(item => 'father_id' in item);
					if (hasFatherId) {
						this.game_categories_tree = this.build_game_categories_tree(json.result.list, 0);
					} else {
						this.game_categories_tree = json.result.list;
					}
					if (!this.query.game_encyclopedia_id && this.game_categories_tree.length > 0) {
										this.form["game_categories"] = this.game_categories_tree[0]["game_categories"];
															}
						}
				else if(json.error){
					console.error(json.error);
				}
			},
					build_game_categories_tree(list, fatherId) {
				const tree = [];
				for (let item of list) {
					if (item.father_id === fatherId) {
					const children = this.build_game_categories_tree(list, item.game_categories_id);
					if (children.length > 0) {
						item.children = children;
					}
					tree.push(item);
					}
				}
				return tree;
			},
							
					
	
					
	
					
	
							/**
			 * 上传封面图片
			 * @param {Object} param 图片参数
			 */
			upload_cover_image(param){
									this.uploadFile(param.file, "cover_image");
								},
		
	
					
	
					// 自动计算精度处理
		toFixed: function(num){
			if (!isNaN(num)) {
				return ((num + '').indexOf('.') == -1) ? num : num.toFixed(2);
			}
		},
			/**
			 * 获取对象之前
			 * @param {Object} param
			 */
			get_obj_before(param) {
				var form = "";
																																																													if(this.form && form){
					Object.keys(this.form).forEach(key => {
						Object.keys(form).forEach(dbKey => {
							// if(dbKey === "charging_standard"){
							// 	this.form['charging_rules'] = form[dbKey];
							// 	this.disabledObj['charging_rules_isDisabled'] = true;
							// };
							if(key === dbKey){
								this.disabledObj[key+'_isDisabled'] = true;
								this.form[key] = form[dbKey]
							}
							if(dbKey === "source_table"){
								this.form['source_table'] = form[dbKey];
							}
							if(dbKey === "source_id"){
								this.form['source_id'] = form[dbKey];
							}
							if(dbKey === "source_user_id"){
								this.form['source_user_id'] = form[dbKey];
							}
						})
					})
				}
						        if (this.form["date_of_issue"] && JSON.stringify(this.form["date_of_issue"]).indexOf("-")===-1){
          this.form["date_of_issue"] = this.$toTime(parseInt(this.form["date_of_issue"]),"yyyy-MM-dd")
        }
													$.db.del("form");
				return param;
			},

			/**
			 * 获取对象之后
			 * @param {Object} json
			 * @param {Object} func
			 */
			async get_obj_after(json, func){
				if (json.result && json.result.obj) {
					const obj = json.result.obj;
				}

																						if(json.result.obj["date_of_issue"]=="0000-00-00"){
				  json.result.obj["date_of_issue"] = null;
				}
				if(parseInt(json.result.obj["date_of_issue"]) > 9999){
					json.result.obj["date_of_issue"] = this.$toTime(parseInt(json.result.obj["date_of_issue"]),"yyyy-MM-dd")
				}
																																							


			},

																																																							async submit(param, func){
								if (!param) {
					param = this.form;
				}
				if(!this.form.game_encyclopedia_id){
					param.create_by = this.$store.state.user.user_id;
				}else{
					delete param.create_by;
				}
																var pm = this.events("submit_before", Object.assign({}, param)) || param;
				var msg = await this.events("submit_check", pm);
				var ret;

			
				if (msg) {
					this.$toast(msg, 'danger');
				} else {
																																																																	let submitForm = JSON.parse(JSON.stringify(pm));
								ret = this.events("submit_main", submitForm, func);
				}
				return ret;
			},
					submit_after(json, func) {
						let path = this.$route.fullPath
						let skip_Path  = path.replace('/view','/table')
						if(!this.form.game_encyclopedia_id){
										  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  											let message_inform = {
								title: '游戏百科',
								type: '消息',
								content: this.$store.state.user.username + '-' + this.$store.state.user.nickname + '提交了一条游戏百科数据',
								state: 1,
								user_id:'9999'
							}
							this.$post("~/api/message_inform/add",message_inform)
									setTimeout(() => {
								this.$router.push(skip_Path);
							}, 1000);
						}else{
							this.$router.push(skip_Path);
						}
					},
			/**
			 * 提交前验证事件
			 * @param {Object} 请求参数
			 * @return {String} 验证成功返回null, 失败返回错误提示
			 */
			async submit_check(param) {
																																		if (!param.date_of_issue){
					return "发行日期不能为空";
				}
																																																																			var content_introduction_SensitiveWords = await this.filterSensitiveWords(param.content_introduction)
			if(content_introduction_SensitiveWords.length > 0){
				return '内容介绍中包含敏感词: ' + content_introduction_SensitiveWords.join(',')
			}
								return null;
			},

			is_view(){
				// var bl = this.user_group == "管理员";
				var bl = false;

				if(!bl){
					bl = this.$check_action('/game_encyclopedia/table','add');
					console.log(bl ? "你有表格添加权限视作有添加权限" : "你没有表格添加权限");
				}
				if(!bl){
					bl = this.$check_action('/game_encyclopedia/table','set');
					console.log(bl ? "你有表格添加权限视作有修改权限" : "你没有表格修改权限");
				}
				if(!bl){
					bl = this.$check_action('/game_encyclopedia/view','add');
					console.log(bl ? "你有视图添加权限视作有添加权限" : "你没有视图添加权限");
				}
				if(!bl){
					bl = this.$check_action('/game_encyclopedia/view','set');
					console.log(bl ? "你有视图修改权限视作有修改权限" : "你没有视图修改权限");
				}
				if(!bl){
					bl = this.$check_action('/game_encyclopedia/view','get');
					console.log(bl ? "你有视图查询权限视作有查询权限" : "你没有视图查询权限");
				}

				console.log(bl ? "具有当前页面的查看权，请注意这不代表你有字段的查看权" : "无权查看当前页，请注意即便有字段查询权限没有页面查询权限也不行");

				return bl;
			},
			/**
			 * 上传文件
			 * @param {Object} param
			 */
			uploadimg(param) {
				this.uploadFile(param.file, "avatar");
			},
																																				blur_comment_content_introduction(data) {
				this.form['content_introduction'] = data;
			},
			update_comment_content_introduction(data) {
				this.form['content_introduction'] = data;
			},
							},
		created() {
								this.get_list_game_categories();
																										},
	}
</script>

<style>
	.avatar-uploader .el-upload {
		border: 1px dashed #d9d9d9;
		border-radius: 6px;
		cursor: pointer;
		position: relative;
		overflow: hidden;
	}

	.avatar-uploader .el-upload:hover {
		border-color: #409EFF;
	}

	.avatar-uploader-icon {
		font-size: 28px;
		color: #8c939d;
		width: 178px;
		height: 178px;
		line-height: 178px;
		text-align: center;
	}

	.avatar {
		width: 178px;
		height: 178px;
		display: block;
	}
	
	.img_multiple{
		overflow: hidden;
	}
	.img_multiple .img_block{
		float: left;
		margin-right: 5px;
		margin-bottom: 5px;
		position: relative;
	}
	.img_multiple .img_block img{
		height: 100px;
		width: auto;
	}
	.img_multiple .img_del{
		position: absolute;
		top: 5px;
		right: 5px;
		width: 20px;
		height: 20px;
		background: #0000008a;
		color: #fff;
		line-height: 20px;
		text-align: center;
		border-radius: 100%;
		cursor: pointer;
	}





	.check-item-list {
		width: 100%;
	}
	.check-item-list .check-item-li .check-item {
		width: 100%;
		height: 70px;
		display: flex;
		flex-direction: row;
		align-items: center;
		padding: 0 10px;
		box-sizing: border-box;
		background-color: #fff;
		line-height: 100%;
		position: relative;
		margin: 10px 0;
		border: 1px solid #000;
	}
	.check-item-list .check-item-li .check-item .image-container {
		display: block;
		width: 50px;
		height: 50px;
	}
	.check-item-list .check-item-li .check-item .check-item-title {
		width: 60%;
		margin-left: 10px;
	}
	.check-item-list .check-item-li .check-item .check-item-title > p:nth-child(1) {
		font-weight: bold;
		margin-bottom: 10px;
		text-align: left;
		font-size: 16px;
	}
	.check-item-list .check-item-li .check-item .check-item-title > p:nth-child(2) {
		width: 100%;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.check-item-list .check-item-li .check-item .check-item-btn {
		margin-left: auto;
		display: flex;
		flex-direction: row;
		align-items: center;
	}
	.check-item-list .check-item-li .check-item-form {
		width: 100%;
		background-color: #fff;
		margin-top: 10px;
		padding: 10px 0;
		box-sizing: border-box;
	}
	.check-item-list .check-item-li .check-item-form form {
		margin: 0 auto !important;
	}
	.check-item-list .check-item-li .check-item-form form .el-form-item {
		margin-bottom: 15px;
	}
	.check-item-list .check-item-li .check-item-complete {
		border: 1px solid #409eff;
		overflow: hidden;
	}
	.check-item-list .check-item-li .check-item-complete:before {
		content: "";
		position: absolute;
		right: 0;
		top: 0;
		border: 15px solid #409eff;
		border-bottom-color: transparent;
		border-left-color: transparent;
	}
	.check-item-list .check-item-li .check-item-complete:after {
		content: "";
		width: 8px;
		height: 4px;
		position: absolute;
		right: 3px;
		top: 3px;
		border: 2px solid #fff;
		border-bottom-color: transparent;
		border-left-color: transparent;
		transform: rotate(135deg);
	}
	.ccc {
		color: #ccc;
	}
	.image-slot {
		width: 100%;
		height: 100%;
		display: flex;
		justify-content: center;
		align-items: center;
		color: #ccc;
		font-size: 24px;
	}
</style>
