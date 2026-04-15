<template>
	<el-main class="bg edit_wrap">
		<el-form ref="form" :model="form" :rules="rules" status-icon label-width="120px" v-if="is_view()">
		<el-row class="row_ce">
												<el-col v-if="$check_field('get','post_title') || $check_field('add','post_title') || $check_field('set','post_title')" :xs="24" :sm="12" :lg="8" class="el_form_item_warp">
				<el-form-item label="帖子标题" prop="post_title">
												<el-input id="post_title" v-model="form['post_title']" placeholder="请输入帖子标题"
							v-if="(form['community_post_id'] && $check_field('set','post_title')) || (!form['community_post_id'] && $check_field('add','post_title'))" :disabled="disabledObj['post_title_isDisabled']">
									</el-input>
					<div v-else-if="$check_field('get','post_title')">
						{{form['post_title']}}
									</div>
														</el-form-item>
			</el-col>
																<el-col v-if="$check_field('get','post_categories') || $check_field('add','post_categories') || $check_field('set','post_categories')" :xs="24" :sm="12" :lg="8" class="el_form_item_warp">
				<el-form-item label="帖子分类" prop="post_categories">
								<el-cascader id="post_categories" v-model="form['post_categories']" :options="post_categories_tree" :props="post_categories_cascader" :show-all-levels="false" clearable 
      					placeholder="请选择帖子分类" 
      					v-if="(form['community_post_id'] && $check_field('set', 'post_categories')) || (!form['community_post_id'] && $check_field('add', 'post_categories'))">
   		 			</el-cascader>
					<div v-else-if="$check_field('get','post_categories')">{{form['post_categories']}}</div>
										</el-form-item>
			</el-col>
																<el-col v-if="$check_field('get','publish_date') || $check_field('add','publish_date') || $check_field('set','publish_date')" :xs="24" :sm="12" :lg="8" class="el_form_item_warp">
				<el-form-item label="发布日期" prop="publish_date">
								<el-date-picker :disabled="disabledObj['publish_date_isDisabled']" v-if="(form['community_post_id'] && $check_field('set','publish_date')) || (!form['community_post_id'] && $check_field('add','publish_date'))" id="publish_date"
						v-model="form['publish_date']" type="date" placeholder="选择日期" value-format="yyyy-MM-dd">
					</el-date-picker>
					<div v-else-if="$check_field('get','publish_date')">{{form['publish_date']}}</div>
										</el-form-item>
			</el-col>
																<el-col v-if="$check_field('get','publish_user') || $check_field('add','publish_user') || $check_field('set','publish_user')" :xs="24" :sm="12" :lg="8" class="el_form_item_warp">
				<el-form-item label="发布用户" prop="publish_user">
																		<div v-if="user_group !== '管理员'">
							{{ get_user_session_publish_user(form['publish_user']) }}
							<el-select v-if="(form['community_post_id'] && $check_field('set','publish_user')) || (!form['community_post_id'] && $check_field('add','publish_user'))" id="publish_user" v-model="form['publish_user']" :disabled="disabledObj['publish_user_isDisabled']">
								<el-option v-for="o in list_user_publish_user" :key="o['username']" :label="o['nickname'] + '-' + o['username']"
										   :value="o['user_id']">
								</el-option>
							</el-select>
							<el-select v-else-if="$check_field('get','publish_user')" id="publish_user" v-model="form['publish_user']" :disabled="true">
								<el-option v-for="o in list_user_publish_user" :key="o['username']" :label="o['nickname'] + '-' + o['username']"
										   :value="o['user_id']">
								</el-option>
							</el-select>
						</div>
						<el-select v-else id="publish_user" v-model="form['publish_user']" :disabled="disabledObj['publish_user_isDisabled']">
							<el-option v-for="o in list_user_publish_user" :key="o['username']" :label="o['nickname'] + '-' + o['username']"
									   :value="o['user_id']">
							</el-option>
						</el-select>
																			</el-form-item>
			</el-col>
																<el-col v-if="$check_field('get','cover_image') || $check_field('add','cover_image') || $check_field('set','cover_image')" :xs="24" :sm="12" :lg="8" class="el_form_item_warp">
				<el-form-item label="封面图片" prop="cover_image">
								<el-upload :disabled="disabledObj['cover_image_isDisabled']" class="avatar-uploader" drag
						accept="image/gif, image/jpeg, image/png, image/jpg" action="" :http-request="upload_cover_image"
						:show-file-list="false" v-if="(form['community_post_id'] && $check_field('set','cover_image')) || (!form['community_post_id'] && $check_field('add','cover_image'))">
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
													<el-col v-if="$check_field('get','content_description') || $check_field('add','content_description') || $check_field('set','content_description')" :xs="24" :sm="24" :lg="24" class="el_form_editor_warp">
				<el-form-item label="内容描述" prop="content_description">
					<!-- <quill-editor v-model.number="form['content_description']"
						v-if="(form['community_post_id'] && $check_field('set','content_description')) || (!form['community_post_id'] && $check_field('add','content_description')) ">
					</quill-editor> -->
					<ai_editor
						v-if="(form['community_post_id'] && $check_field('set','content_description')) || (!form['community_post_id'] && $check_field('add','content_description'))"
						class="editor el_form_editor_warp" 
						:key="form.community_post_id" 
						:details="form.content_description"
						:form="form"
						@blur_comment="blur_comment_content_description"
						@update_comment="update_comment_content_description"
						:publish_flag="false" />
					<div v-else-if="$check_field('get','content_description')" v-html="form['content_description']"></div>
				</el-form-item>
			</el-col>
								<el-col :xs="24" :sm="12" :lg="8" class="el_form_item_warp">
				<el-form-item label="审核状态" prop="examine_state">
					<el-select id="examine_state" v-model="form['examine_state']"
						v-if="(form['examine_state'] && $check_examine()) || (!form['examine_state'] && $check_examine())" :disabled="true">
						<el-option key="未审核" label="未审核" value="未审核"></el-option>
						<el-option key="已通过" label="已通过" value="已通过"></el-option>
						<el-option key="未通过" label="未通过" value="未通过"></el-option>
					</el-select>
					<div v-else>{{form["examine_state"]}}</div>
				</el-form-item>
			</el-col>
					<el-col :xs="24" :sm="12" :lg="8" class="el_form_item_warp">
				<el-form-item label="审核回复" prop="examine_reply">
					<el-input id="examine_reply" v-model="form['examine_reply']" placeholder="请输入审核回复"
						v-if="(form['examine_reply'] && $check_examine()) || (!form['examine_reply'] && $check_examine())" :disabled="true"></el-input>
					<div v-else>{{form["examine_reply"]}}</div>
				</el-form-item>
			</el-col>
	
	
	
	
		
		
	
	
	
		
		</el-row>
					<el-col :xs="24" :sm="12" :lg="8" class="el_form_btn_warp">
				<el-form-item v-if="$check_action('/community_post/view','set') || $check_action('/community_post/view','add')">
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
				field: "community_post_id",
				url_add: "~/api/community_post/add?",
				url_set: "~/api/community_post/set?",
				url_get_obj: "~/api/community_post/get_obj?",
				url_get_list: "~/api/community_post/get_list?",
				url_upload: "~/api/community_post/upload?",

				query: {
					"community_post_id": 0,
					like: 0,
				},
				rules: {
																																																														},
				form: {
								"post_title":  '', // 帖子标题
										"post_categories":  '', // 帖子分类
										"publish_date":  '', // 发布日期
										"publish_user": 0, // 发布用户
										"cover_image":  '', // 封面图片
										"content_description":  '', // 内容描述
										"examine_state": "未审核",
							"examine_reply": "",
							"community_post_id": 0, // ID
													"create_by": this.$store.state.user.user_id,
						},
				disabledObj:{
								"post_title_isDisabled": false,
										"post_categories_isDisabled": false,
										"publish_date_isDisabled": false,
										"publish_user_isDisabled": false,
										"cover_image_isDisabled": false,
										"content_description_isDisabled": false,
										},


																post_categories_cascader: {
					value: 'post_categories',
					label: 'post_categories',
					children: 'children',
					emitPath: false,
					expandTrigger: 'hover',
				},
				// 商品分类树形数据
				post_categories_tree: [],
						// 帖子分类选项列表
				list_post_categories: [""],
																					// 用户列表
				list_user_publish_user: [],
						// 用户组
				group_user_publish_user: "",
																					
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
			 * 获取帖子分类列表
			 */
			async get_list_post_categories() {
				let param = {}
																																																																							var json = await this.$get("~/api/post_categories/get_list?",param);
				if(json.result && json.result.list){
					if (json.result.list.length > 0 && 'type' in json.result.list[0]) {
						json.result.list = json.result.list.filter(item => item.type == 1);
					}
							const hasFatherId = json.result.list.some(item => 'father_id' in item);
					if (hasFatherId) {
						this.post_categories_tree = this.build_post_categories_tree(json.result.list, 0);
					} else {
						this.post_categories_tree = json.result.list;
					}
					if (!this.query.community_post_id && this.post_categories_tree.length > 0) {
										this.form["post_categories"] = this.post_categories_tree[0]["post_categories"];
															}
						}
				else if(json.error){
					console.error(json.error);
				}
			},
					build_post_categories_tree(list, fatherId) {
				const tree = [];
				for (let item of list) {
					if (item.father_id === fatherId) {
					const children = this.build_post_categories_tree(list, item.post_categories_id);
					if (children.length > 0) {
						item.children = children;
					}
					tree.push(item);
					}
				}
				return tree;
			},
							
					
	
					
	
				/**
			 * 获取普通用户用户列表
			 */
			async get_list_user_publish_user() {
                var json = await this.$get("~/api/user/get_list?user_group=普通用户");
                if(json.result && json.result.list){
                    this.list_user_publish_user = json.result.list;
                }
                else if(json.error){
                    console.error(json.error);
                }
			},
					/**
			 * 获取普通用户用户组
			 */
			async get_group_user_publish_user() {
							this.form["publish_user"] = this.$store.state.user.user_id;
							var json = await this.$get("~/api/user_group/get_obj?name=普通用户");
				if(json.result && json.result.obj){
					this.group_user_publish_user = json.result.obj;
				}
				else if(json.error){
					console.error(json.error);
				}
			},
			get_user_session_publish_user(id){
				var _this = this;
				var user_id = {"user_id":id}
				var url = "~/api/"+_this.group_user_publish_user.source_table+"/get_obj?"
				this.$get(url, user_id, function(res) {
					if (res.result && res.result.obj) {
						var arr = []
						for (let key in res.result.obj) {
							arr.push(key)
						}
						var arrForm = []
									for (let key in _this.form) {
							arrForm.push(key)
						}
												_this.form["publish_user"] = id
									_this.disabledObj['publish_user' + '_isDisabled'] = true
						for (var i=0;i<arr.length;i++){
						  if (arr[i]!=='examine_state' && arr[i]!=='examine_reply') {
							for (var j = 0; j < arrForm.length; j++) {
							  if (arr[i] === arrForm[j]) {
								if (arr[i] !== "publish_user" && arr[i] !== "create_by") {
			                      _this.form[arrForm[j]] = res.result.obj[arr[i]]
			                      _this.disabledObj[arrForm[j] + '_isDisabled'] = true
								  break;
								} else {
								  _this.disabledObj[arrForm[j] + '_isDisabled'] = true
								}
							  }
							}
						  }
						}
					}
				});
			},
					get_user_publish_user(id){
				var obj = this.list_user_publish_user.getObj({"user_id":id});
				var ret = "";
				if(obj){
					if(obj.nickname){
						ret = obj.nickname;}
					else{
						ret = obj.username;
					}
				}
				return ret;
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
						        if (this.form["publish_date"] && JSON.stringify(this.form["publish_date"]).indexOf("-")===-1){
          this.form["publish_date"] = this.$toTime(parseInt(this.form["publish_date"]),"yyyy-MM-dd")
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

																						if(json.result.obj["publish_date"]=="0000-00-00"){
				  json.result.obj["publish_date"] = null;
				}
				if(parseInt(json.result.obj["publish_date"]) > 9999){
					json.result.obj["publish_date"] = this.$toTime(parseInt(json.result.obj["publish_date"]),"yyyy-MM-dd")
				}
																															


			},

																																																async submit(param, func){
								if (!param) {
					param = this.form;
				}
				if(!this.form.community_post_id){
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
						if(!this.form.community_post_id){
										  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  											let message_inform = {
								title: '社区帖子',
								type: '消息',
								content: this.$store.state.user.username + '-' + this.$store.state.user.nickname + '提交了一条社区帖子数据',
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
																																		if (!param.publish_date){
					return "发布日期不能为空";
				}
																																																						var content_description_SensitiveWords = await this.filterSensitiveWords(param.content_description)
			if(content_description_SensitiveWords.length > 0){
				return '内容描述中包含敏感词: ' + content_description_SensitiveWords.join(',')
			}
								return null;
			},

			is_view(){
				// var bl = this.user_group == "管理员";
				var bl = false;

				if(!bl){
					bl = this.$check_action('/community_post/table','add');
					console.log(bl ? "你有表格添加权限视作有添加权限" : "你没有表格添加权限");
				}
				if(!bl){
					bl = this.$check_action('/community_post/table','set');
					console.log(bl ? "你有表格添加权限视作有修改权限" : "你没有表格修改权限");
				}
				if(!bl){
					bl = this.$check_action('/community_post/view','add');
					console.log(bl ? "你有视图添加权限视作有添加权限" : "你没有视图添加权限");
				}
				if(!bl){
					bl = this.$check_action('/community_post/view','set');
					console.log(bl ? "你有视图修改权限视作有修改权限" : "你没有视图修改权限");
				}
				if(!bl){
					bl = this.$check_action('/community_post/view','get');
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
																															blur_comment_content_description(data) {
				this.form['content_description'] = data;
			},
			update_comment_content_description(data) {
				this.form['content_description'] = data;
			},
							},
		created() {
								this.get_list_post_categories();
													this.get_list_user_publish_user();
					this.get_group_user_publish_user();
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
