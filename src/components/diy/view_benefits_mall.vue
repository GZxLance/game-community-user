<template>
	<el-main class="bg edit_wrap">
		<el-form ref="form" :model="form" :rules="rules" status-icon label-width="120px" v-if="is_view()">
		<el-row class="row_ce">
												<el-col v-if="$check_field('get','product_name') || $check_field('add','product_name') || $check_field('set','product_name')" :xs="24" :sm="12" :lg="8" class="el_form_item_warp">
				<el-form-item label="商品名称" prop="product_name">
												<el-input id="product_name" v-model="form['product_name']" placeholder="请输入商品名称"
							v-if="(form['benefits_mall_id'] && $check_field('set','product_name')) || (!form['benefits_mall_id'] && $check_field('add','product_name'))" :disabled="disabledObj['product_name_isDisabled']">
									</el-input>
					<div v-else-if="$check_field('get','product_name')">
						{{form['product_name']}}
									</div>
														</el-form-item>
			</el-col>
																<el-col v-if="$check_field('get','number_of_exchange_coins') || $check_field('add','number_of_exchange_coins') || $check_field('set','number_of_exchange_coins')" :xs="24" :sm="12" :lg="8" class="el_form_item_warp">
				<el-form-item label="兑换币数" prop="number_of_exchange_coins">
								<el-input-number id="number_of_exchange_coins" v-model.number="form['number_of_exchange_coins']"
						v-if="(form['benefits_mall_id'] && $check_field('set','number_of_exchange_coins')) || (!form['benefits_mall_id'] && $check_field('add','number_of_exchange_coins'))" :disabled="disabledObj['number_of_exchange_coins_isDisabled']"></el-input-number>
					<span v-else-if="$check_field('get','number_of_exchange_coins')">{{form['number_of_exchange_coins']}}</span>
														</el-form-item>
			</el-col>
																<el-col v-if="$check_field('get','publication_date') || $check_field('add','publication_date') || $check_field('set','publication_date')" :xs="24" :sm="12" :lg="8" class="el_form_item_warp">
				<el-form-item label="发布日期" prop="publication_date">
								<el-date-picker :disabled="disabledObj['publication_date_isDisabled']" v-if="(form['benefits_mall_id'] && $check_field('set','publication_date')) || (!form['benefits_mall_id'] && $check_field('add','publication_date'))" id="publication_date"
						v-model="form['publication_date']" type="date" placeholder="选择日期" value-format="yyyy-MM-dd">
					</el-date-picker>
					<div v-else-if="$check_field('get','publication_date')">{{form['publication_date']}}</div>
										</el-form-item>
			</el-col>
																<el-col v-if="$check_field('get','cover_image') || $check_field('add','cover_image') || $check_field('set','cover_image')" :xs="24" :sm="12" :lg="8" class="el_form_item_warp">
				<el-form-item label="封面图片" prop="cover_image">
								<el-upload :disabled="disabledObj['cover_image_isDisabled']" class="avatar-uploader" drag
						accept="image/gif, image/jpeg, image/png, image/jpg" action="" :http-request="upload_cover_image"
						:show-file-list="false" v-if="(form['benefits_mall_id'] && $check_field('set','cover_image')) || (!form['benefits_mall_id'] && $check_field('add','cover_image'))">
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
																<el-col v-if="$check_field('get','redemption_instructions') || $check_field('add','redemption_instructions') || $check_field('set','redemption_instructions')" :xs="24" :sm="12" :lg="8" class="el_form_item_warp">
				<el-form-item label="兑换须知" prop="redemption_instructions">
								<el-input type="textarea" id="redemption_instructions" v-model="form['redemption_instructions']" placeholder="请输入兑换须知"
						v-if="(form['benefits_mall_id'] && $check_field('set','redemption_instructions')) || (!form['benefits_mall_id'] && $check_field('add','redemption_instructions'))" :disabled="disabledObj['redemption_instructions_isDisabled']"></el-input>
					<div v-else-if="$check_field('get','redemption_instructions')">{{form['redemption_instructions']}}</div>
										</el-form-item>
			</el-col>
									
	
	
	
		
		
						<el-col :xs="24" :sm="12" :lg="8" class="el_form_item_warp" v-if="!form['source_user_id'] && 0 > 0 && $check_option('/benefits_mall/view','can_limits')">
			  <el-form-item label="兑换限次">
				<el-input id="limit_times" v-model="form['redemption_history_limit_times']" placeholder="兑换限制次数，0为不限"
						  v-if="$check_action('/benefits_mall/view','set')"
				></el-input>
				<div v-else-if="$check_action('/benefits_mall/view','get')" v-html="form['redemption_history_limit_times']"></div>
			  </el-form-item>
			</el-col>
			
	
	
		
		</el-row>
					<el-col :xs="24" :sm="12" :lg="8" class="el_form_btn_warp">
				<el-form-item v-if="$check_action('/benefits_mall/view','set') || $check_action('/benefits_mall/view','add')">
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
				field: "benefits_mall_id",
				url_add: "~/api/benefits_mall/add?",
				url_set: "~/api/benefits_mall/set?",
				url_get_obj: "~/api/benefits_mall/get_obj?",
				url_get_list: "~/api/benefits_mall/get_list?",
				url_upload: "~/api/benefits_mall/upload?",

				query: {
					"benefits_mall_id": 0,
					like: 0,
				},
				rules: {
																																																					},
				form: {
								"product_name":  '', // 商品名称
										"number_of_exchange_coins":  0, // 兑换币数
										"publication_date":  '', // 发布日期
										"cover_image":  '', // 封面图片
										"redemption_instructions":  '', // 兑换须知
												"benefits_mall_id": 0, // ID
													"redemption_history_limit_times": 0, // 兑换限制次数
										"create_by": this.$store.state.user.user_id,
						},
				disabledObj:{
								"product_name_isDisabled": false,
					          			"number_of_exchange_coins_isDisabled": false,
										"publication_date_isDisabled": false,
										"cover_image_isDisabled": false,
										"redemption_instructions_isDisabled": false,
										},


																																			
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
						        if (this.form["publication_date"] && JSON.stringify(this.form["publication_date"]).indexOf("-")===-1){
          this.form["publication_date"] = this.$toTime(parseInt(this.form["publication_date"]),"yyyy-MM-dd")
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

																						if(json.result.obj["publication_date"]=="0000-00-00"){
				  json.result.obj["publication_date"] = null;
				}
				if(parseInt(json.result.obj["publication_date"]) > 9999){
					json.result.obj["publication_date"] = this.$toTime(parseInt(json.result.obj["publication_date"]),"yyyy-MM-dd")
				}
																							


			},

																																									async submit(param, func){
								if (!param) {
					param = this.form;
				}
				if(!this.form.benefits_mall_id){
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
						if(!this.form.benefits_mall_id){
										  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  				  		  		  											let message_inform = {
								title: '福利商城',
								type: '消息',
								content: this.$store.state.user.username + '-' + this.$store.state.user.nickname + '提交了一条福利商城数据',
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
																																		if (!param.publication_date){
					return "发布日期不能为空";
				}
																																									var redemption_instructions_SensitiveWords = await this.filterSensitiveWords(param.redemption_instructions)
			if(redemption_instructions_SensitiveWords.length > 0){
				return '兑换须知中包含敏感词: ' + redemption_instructions_SensitiveWords.join(',')
			}
								return null;
			},

			is_view(){
				// var bl = this.user_group == "管理员";
				var bl = false;

				if(!bl){
					bl = this.$check_action('/benefits_mall/table','add');
					console.log(bl ? "你有表格添加权限视作有添加权限" : "你没有表格添加权限");
				}
				if(!bl){
					bl = this.$check_action('/benefits_mall/table','set');
					console.log(bl ? "你有表格添加权限视作有修改权限" : "你没有表格修改权限");
				}
				if(!bl){
					bl = this.$check_action('/benefits_mall/view','add');
					console.log(bl ? "你有视图添加权限视作有添加权限" : "你没有视图添加权限");
				}
				if(!bl){
					bl = this.$check_action('/benefits_mall/view','set');
					console.log(bl ? "你有视图修改权限视作有修改权限" : "你没有视图修改权限");
				}
				if(!bl){
					bl = this.$check_action('/benefits_mall/view','get');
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
