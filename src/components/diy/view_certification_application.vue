<template>
	<el-main class="bg edit_wrap">
		<el-form ref="form" :model="form" :rules="rules" status-icon label-width="120px" v-if="is_view()">
		<el-row class="row_ce">
												<el-col v-if="$check_field('get','user_information') || $check_field('add','user_information') || $check_field('set','user_information')" :xs="24" :sm="12" :lg="8" class="el_form_item_warp">
				<el-form-item label="用户信息" prop="user_information">
																		<div v-if="user_group !== '管理员'">
							{{ get_user_session_user_information(form['user_information']) }}
							<el-select v-if="(form['certification_application_id'] && $check_field('set','user_information')) || (!form['certification_application_id'] && $check_field('add','user_information'))" id="user_information" v-model="form['user_information']" :disabled="disabledObj['user_information_isDisabled']">
								<el-option v-for="o in list_user_user_information" :key="o['username']" :label="o['nickname'] + '-' + o['username']"
										   :value="o['user_id']">
								</el-option>
							</el-select>
							<el-select v-else-if="$check_field('get','user_information')" id="user_information" v-model="form['user_information']" :disabled="true">
								<el-option v-for="o in list_user_user_information" :key="o['username']" :label="o['nickname'] + '-' + o['username']"
										   :value="o['user_id']">
								</el-option>
							</el-select>
						</div>
						<el-select v-else id="user_information" v-model="form['user_information']" :disabled="disabledObj['user_information_isDisabled']">
							<el-option v-for="o in list_user_user_information" :key="o['username']" :label="o['nickname'] + '-' + o['username']"
									   :value="o['user_id']">
							</el-option>
						</el-select>
																			</el-form-item>
			</el-col>
																<el-col v-if="$check_field('get','user_name') || $check_field('add','user_name') || $check_field('set','user_name')" :xs="24" :sm="12" :lg="8" class="el_form_item_warp">
				<el-form-item label="用户姓名" prop="user_name">
												<el-input id="user_name" v-model="form['user_name']" placeholder="请输入用户姓名"
							v-if="(form['certification_application_id'] && $check_field('set','user_name')) || (!form['certification_application_id'] && $check_field('add','user_name'))" :disabled="disabledObj['user_name_isDisabled']">
									</el-input>
					<div v-else-if="$check_field('get','user_name')">
						{{form['user_name']}}
									</div>
														</el-form-item>
			</el-col>
																<el-col v-if="$check_field('get','contact_phone') || $check_field('add','contact_phone') || $check_field('set','contact_phone')" :xs="24" :sm="12" :lg="8" class="el_form_item_warp">
				<el-form-item label="联系电话" prop="contact_phone">
												<el-input id="contact_phone" v-model="form['contact_phone']" placeholder="请输入联系电话"
							v-if="(form['certification_application_id'] && $check_field('set','contact_phone')) || (!form['certification_application_id'] && $check_field('add','contact_phone'))" :disabled="disabledObj['contact_phone_isDisabled']">
									</el-input>
					<div v-else-if="$check_field('get','contact_phone')">
						{{form['contact_phone']}}
									</div>
														</el-form-item>
			</el-col>
																<el-col v-if="$check_field('get','application_date') || $check_field('add','application_date') || $check_field('set','application_date')" :xs="24" :sm="12" :lg="8" class="el_form_item_warp">
				<el-form-item label="申请日期" prop="application_date">
								<el-date-picker :disabled="disabledObj['application_date_isDisabled']" v-if="(form['certification_application_id'] && $check_field('set','application_date')) || (!form['certification_application_id'] && $check_field('add','application_date'))" id="application_date"
						v-model="form['application_date']" type="date" placeholder="选择日期" value-format="yyyy-MM-dd">
					</el-date-picker>
					<div v-else-if="$check_field('get','application_date')">{{form['application_date']}}</div>
										</el-form-item>
			</el-col>
																<el-col v-if="$check_field('get','authentication_type') || $check_field('add','authentication_type') || $check_field('set','authentication_type')" :xs="24" :sm="12" :lg="8" class="el_form_item_warp">
				<el-form-item label="认证类型" prop="authentication_type">
								<el-select id="authentication_type" v-model="form['authentication_type']"
						v-if="(form['certification_application_id'] && $check_field('set','authentication_type')) || (!form['certification_application_id'] && $check_field('add','authentication_type'))">
						<el-option v-for="o in list_authentication_type" :key="o" :label="o" :value="o">
						</el-option>
					</el-select>
					<div v-else-if="$check_field('get','authentication_type')">{{form['authentication_type']}}</div>
										</el-form-item>
			</el-col>
																<el-col v-if="$check_field('get','application_content') || $check_field('add','application_content') || $check_field('set','application_content')" :xs="24" :sm="12" :lg="8" class="el_form_item_warp">
				<el-form-item label="申请内容" prop="application_content">
								<el-input type="textarea" id="application_content" v-model="form['application_content']" placeholder="请输入申请内容"
						v-if="(form['certification_application_id'] && $check_field('set','application_content')) || (!form['certification_application_id'] && $check_field('add','application_content'))" :disabled="disabledObj['application_content_isDisabled']"></el-input>
					<div v-else-if="$check_field('get','application_content')">{{form['application_content']}}</div>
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
				<el-form-item v-if="$check_action('/certification_application/view','set') || $check_action('/certification_application/view','add')">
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
				field: "certification_application_id",
				url_add: "~/api/certification_application/add?",
				url_set: "~/api/certification_application/set?",
				url_get_obj: "~/api/certification_application/get_obj?",
				url_get_list: "~/api/certification_application/get_list?",
				url_upload: "~/api/certification_application/upload?",

				query: {
					"certification_application_id": 0,
					like: 0,
				},
				rules: {
																																																														},
				form: {
								"user_information": 0, // 用户信息
										"user_name":  '', // 用户姓名
										"contact_phone":  '', // 联系电话
										"application_date":  '', // 申请日期
										"authentication_type":  '', // 认证类型
										"application_content":  '', // 申请内容
										"examine_state": "未审核",
							"examine_reply": "",
							"certification_application_id": 0, // ID
													"create_by": this.$store.state.user.user_id,
						},
				disabledObj:{
								"user_information_isDisabled": false,
										"user_name_isDisabled": false,
										"contact_phone_isDisabled": false,
										"application_date_isDisabled": false,
										"authentication_type_isDisabled": false,
										"application_content_isDisabled": false,
										},


							// 用户列表
				list_user_user_information: [],
						// 用户组
				group_user_user_information: "",
																																					// 认证类型选项列表
				list_authentication_type: ['攻略作者','同人画师','视频作者','考据作者','coser','手工作者'],
														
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
			 * 获取普通用户用户列表
			 */
			async get_list_user_user_information() {
                var json = await this.$get("~/api/user/get_list?user_group=普通用户");
                if(json.result && json.result.list){
                    this.list_user_user_information = json.result.list;
                }
                else if(json.error){
                    console.error(json.error);
                }
			},
					/**
			 * 获取普通用户用户组
			 */
			async get_group_user_user_information() {
							this.form["user_information"] = this.$store.state.user.user_id;
							var json = await this.$get("~/api/user_group/get_obj?name=普通用户");
				if(json.result && json.result.obj){
					this.group_user_user_information = json.result.obj;
				}
				else if(json.error){
					console.error(json.error);
				}
			},
			get_user_session_user_information(id){
				var _this = this;
				var user_id = {"user_id":id}
				var url = "~/api/"+_this.group_user_user_information.source_table+"/get_obj?"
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
												_this.form["user_information"] = id
									_this.disabledObj['user_information' + '_isDisabled'] = true
						for (var i=0;i<arr.length;i++){
						  if (arr[i]!=='examine_state' && arr[i]!=='examine_reply') {
							for (var j = 0; j < arrForm.length; j++) {
							  if (arr[i] === arrForm[j]) {
								if (arr[i] !== "user_information" && arr[i] !== "create_by") {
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
					get_user_user_information(id){
				var obj = this.list_user_user_information.getObj({"user_id":id});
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
								        if (this.form["application_date"] && JSON.stringify(this.form["application_date"]).indexOf("-")===-1){
          this.form["application_date"] = this.$toTime(parseInt(this.form["application_date"]),"yyyy-MM-dd")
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

																														if(json.result.obj["application_date"]=="0000-00-00"){
				  json.result.obj["application_date"] = null;
				}
				if(parseInt(json.result.obj["application_date"]) > 9999){
					json.result.obj["application_date"] = this.$toTime(parseInt(json.result.obj["application_date"]),"yyyy-MM-dd")
				}
																							


			},

																																																async submit(param, func){
								if (!param) {
					param = this.form;
				}
				if(!this.form.certification_application_id){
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
						if(!this.form.certification_application_id){
										  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  											let message_inform = {
								title: '认证申请',
								type: '消息',
								content: this.$store.state.user.username + '-' + this.$store.state.user.nickname + '提交了一条认证申请数据',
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
																																															if (!param.application_date){
					return "申请日期不能为空";
				}
																																									var application_content_SensitiveWords = await this.filterSensitiveWords(param.application_content)
			if(application_content_SensitiveWords.length > 0){
				return '申请内容中包含敏感词: ' + application_content_SensitiveWords.join(',')
			}
								return null;
			},

			is_view(){
				// var bl = this.user_group == "管理员";
				var bl = false;

				if(!bl){
					bl = this.$check_action('/certification_application/table','add');
					console.log(bl ? "你有表格添加权限视作有添加权限" : "你没有表格添加权限");
				}
				if(!bl){
					bl = this.$check_action('/certification_application/table','set');
					console.log(bl ? "你有表格添加权限视作有修改权限" : "你没有表格修改权限");
				}
				if(!bl){
					bl = this.$check_action('/certification_application/view','add');
					console.log(bl ? "你有视图添加权限视作有添加权限" : "你没有视图添加权限");
				}
				if(!bl){
					bl = this.$check_action('/certification_application/view','set');
					console.log(bl ? "你有视图修改权限视作有修改权限" : "你没有视图修改权限");
				}
				if(!bl){
					bl = this.$check_action('/certification_application/view','get');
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
																																	},
		created() {
					this.get_list_user_user_information();
					this.get_group_user_user_information();
																						if(!this.query.certification_application_id){
					this.form["authentication_type"] = this.list_authentication_type[0];
				}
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
