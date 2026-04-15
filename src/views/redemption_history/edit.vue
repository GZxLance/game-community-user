<template>
	<div class="diy_edit page_redemption_history" id="redemption_history_edit">
		<div class='warp'>
			<div class='container'>
				<div class='row diy_edit_content_box'>
					<div class="form-item col-12 col-md-6" v-for="([key, item], index) in Object.entries(extra_info)" v-if="extra_info">
						<div class="diy_title">
							<span>{{ key }}</span>
						</div>
						<div class="diy_field diy_text">
							<span>{{ item }}</span>
						</div>
					</div>
								<div v-if="$check_field('set','product_name') || $check_field('add','product_name') || $check_field('get','product_name')" class="form-item col-12 col-md-6">
						<div class="diy_title">
							<span>
								商品名称:
							</span>
						</div>
								<!-- 文本 -->
									<div class="diy_field diy_text">
							<div class="input-block" v-if="(form['product_name'] && $check_field('set','product_name')) || (!form['product_name'] && $check_field('add','product_name'))">
								<input type="text" id="form_product_name" v-model="form['product_name']" placeholder="请输入商品名称" v-if="(form['product_name'] && $check_field('set','product_name')) || (!form['product_name'] && $check_field('add','product_name'))"  :disabled="disabledObj['product_name_isDisabled']"/>
															</div>
							<span v-else-if="$check_field('get','product_name')">{{ form['product_name'] }}</span>
						</div>
												</div>
													<div v-if="$check_field('set','number_of_exchange_coins') || $check_field('add','number_of_exchange_coins') || $check_field('get','number_of_exchange_coins')" class="form-item col-12 col-md-6">
						<div class="diy_title">
							<span>
								兑换币数:
							</span>
						</div>
								<!-- 数字 -->
						<div class="diy_field diy_number">
							<div class="input-block" v-if="(form['number_of_exchange_coins'] && $check_field('set','number_of_exchange_coins')) || (!form['number_of_exchange_coins'] && $check_field('add','number_of_exchange_coins'))">
								<input type="number" id="form_number_of_exchange_coins" v-model.number="form['number_of_exchange_coins']" placeholder="请输入兑换币数" :disabled="disabledObj['number_of_exchange_coins_isDisabled']" />
															</div>
							<span v-else-if="$check_field('get','number_of_exchange_coins')">{{ form['number_of_exchange_coins'] }}</span>
						</div>
									</div>
											<div v-if="$check_field('set','user_information') || $check_field('add','user_information') || $check_field('get','user_information')" class="form-item col-12 col-md-6">
						<div class="diy_title">
							<span>
								用户信息:
							</span>
						</div>
						<div class="diy_field diy_down">
							<select id="form_user_information" :disabled="disabledObj['user_information_isDisabled']" v-model="form['user_information']" v-if="(form['user_information'] && $check_field('set','user_information')) || (!form['user_information'] && $check_field('add','user_information'))" >
								<option v-for="o in list_user_user_information" :value="o['user_id']">
									{{o['nickname'] + '-' + o['username']}}
								</option>
							</select>
							<span v-else-if="$check_field('get','user_information')">{{ get_user_info("user_information", form['user_information']) }}</span>
						</div>
					</div>
									<div v-if="$check_field('set','user_name') || $check_field('add','user_name') || $check_field('get','user_name')" class="form-item col-12 col-md-6">
						<div class="diy_title">
							<span>
								用户姓名:
							</span>
						</div>
								<!-- 文本 -->
									<div class="diy_field diy_text">
							<div class="input-block" v-if="(form['user_name'] && $check_field('set','user_name')) || (!form['user_name'] && $check_field('add','user_name'))">
								<input type="text" id="form_user_name" v-model="form['user_name']" placeholder="请输入用户姓名" v-if="(form['user_name'] && $check_field('set','user_name')) || (!form['user_name'] && $check_field('add','user_name'))"  :disabled="disabledObj['user_name_isDisabled']"/>
															</div>
							<span v-else-if="$check_field('get','user_name')">{{ form['user_name'] }}</span>
						</div>
												</div>
													<div v-if="$check_field('set','contact_phone') || $check_field('add','contact_phone') || $check_field('get','contact_phone')" class="form-item col-12 col-md-6">
						<div class="diy_title">
							<span>
								联系电话:
							</span>
						</div>
								<!-- 文本 -->
									<div class="diy_field diy_text">
							<div class="input-block" v-if="(form['contact_phone'] && $check_field('set','contact_phone')) || (!form['contact_phone'] && $check_field('add','contact_phone'))">
								<input type="text" id="form_contact_phone" v-model="form['contact_phone']" placeholder="请输入联系电话" v-if="(form['contact_phone'] && $check_field('set','contact_phone')) || (!form['contact_phone'] && $check_field('add','contact_phone'))"  :disabled="disabledObj['contact_phone_isDisabled']"/>
															</div>
							<span v-else-if="$check_field('get','contact_phone')">{{ form['contact_phone'] }}</span>
						</div>
												</div>
													<div v-if="$check_field('set','redemption_date') || $check_field('add','redemption_date') || $check_field('get','redemption_date')" class="form-item col-12 col-md-6">
						<div class="diy_title">
							<span>
								兑换日期:
							</span>
						</div>
								<!-- 日期 -->
						<div class="diy_field diy_date">
							<input type="date" :disabled="disabledObj['redemption_date_isDisabled']" id="form_redemption_date" v-model="form['redemption_date']" placeholder="请输入兑换日期" v-if="(form['redemption_date'] && $check_field('set','redemption_date')) || (!form['redemption_date'] && $check_field('add','redemption_date'))"/>
							<span v-else-if="$check_field('get','redemption_date')">{{ form['redemption_date'] }}</span>
						</div>
									</div>
													<div v-if="$check_field('set','redemption_notes') || $check_field('add','redemption_notes') || $check_field('get','redemption_notes')" class="form-item col-12 col-md-6">
						<div class="diy_title">
							<span>
								兑换备注:
							</span>
						</div>
								<!-- 多文本 -->
						<div class="diy_field diy_desc">
							<textarea id="form_redemption_notes" v-model="form['redemption_notes']" v-if="(form['redemption_notes'] && $check_field('set','redemption_notes')) || (!form['redemption_notes'] && $check_field('add','redemption_notes'))" :disabled="disabledObj['redemption_notes_isDisabled']" />
							<span v-else-if="$check_field('get','redemption_notes')">{{ form['redemption_notes'] }}</span>
						</div>
									</div>
					




				</div>
				<div class="diy_edit_submit_box row">
					<div class="col-12">
						<div class="btn_box">
							<button class="btn_submit" @click="submit()">提交</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
	import mixin from "@/mixins/page.js";
							              								export default {
		mixins: [mixin],
		components: {
																																							},
		data() {
			return {
				url_get_obj: "~/api/redemption_history/get_obj?",
				url_add: "~/api/redemption_history/add?",
				url_set: "~/api/redemption_history/set?",
				url_upload: "~/api/redemption_history/upload?",
				url_get_list: "~/api/redemption_history/get_list?",
																		// 登录权限
				oauth: {
					"signIn": true,
					"user_group": []
				},

				// 查询条件
				query: {
						"product_name": "",
							"number_of_exchange_coins": 0,
							"user_information": 0,
							"user_name": "",
							"contact_phone": "",
							"redemption_date": "",
							"redemption_notes": "",
						"redemption_history_id": 0,
				},

				obj: {
						"product_name":  '', // 商品名称
							"number_of_exchange_coins":  0, // 兑换币数
							"user_information": 0, // 用户信息
							"user_name":  '', // 用户姓名
							"contact_phone":  '', // 联系电话
							"redemption_date": new Date().getTime(),
							"redemption_notes":  '', // 兑换备注
						"redemption_history_id": 0,
					"create_by": this.$store.state.user.user_id,
				},

				// 表单字段
				form: {
						"product_name":  '', // 商品名称
							"number_of_exchange_coins":  0, // 兑换币数
							"user_information": 0, // 用户信息
							"user_name":  '', // 用户姓名
							"contact_phone":  '', // 联系电话
							"redemption_date": new Date().getTime(),
							"redemption_notes":  '', // 兑换备注
						"redemption_history_id": 0,
					},
				disabledObj:{
						"product_name_isDisabled": false,
									"user_information_isDisabled": false,
							"user_name_isDisabled": false,
							"contact_phone_isDisabled": false,
							"redemption_date_isDisabled": false,
							"redemption_notes_isDisabled": false,
					},

												// 用户列表
				list_user_user_information: [],
														
				// ID字段
				field: "redemption_history_id",

											extra_info: {},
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
																																																																												formatDateValue(value) {
		  const date = new Date(value);
		  return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
		},
		  
		async submit(param, func){
					if (!param) {
				param = this.form;
			}
			param.create_by = this.$store.state.user.user_id;
													if(this.extra_info && Object.keys(this.extra_info).length > 0){
					param.extra = JSON.stringify(this.extra_info);
				}
			var pm = this.events("submit_before", Object.assign({}, param)) || param;
			var msg = await this.events("submit_check", pm);
			var ret;
			if (msg) {
				this.$toast(msg, 'danger');
			} else {
																																													if(pm["redemption_date"]){
				pm["redemption_date"] = this.$toTime(pm["redemption_date"], "yyyy-MM-dd");
			}
													let submitForm = JSON.parse(JSON.stringify(pm));
					ret = this.events("submit_main", submitForm, func);
			}
			return ret;
		},

		submit_after(json, func) {
		if(!this.form.redemption_history_id){
																																																																																									  																																					setTimeout(() => {
				this.$toast("提交成功", 'success');
				this.$router.go(-1);
			}, 1000);
		}
		else{
			this.$toast("提交成功", 'success');
			this.$router.go(-1);
		}
	},
		
      /**
       * 提交前验证事件
       * @param {Object} 请求参数
       * @return {String} 验证成功返回null, 失败返回错误提示
       */
      async submit_check(param) {
																																	if (!param.redemption_date){
			return "兑换日期不能为空";
		}
														var redemption_notes_SensitiveWords = await this.filterSensitiveWords(param.redemption_notes)
		if(redemption_notes_SensitiveWords.length > 0){
			return '兑换备注中包含敏感词: ' + redemption_notes_SensitiveWords.join(',')
		}
	        return null;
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
					async get_user_session_user_information(){
				var _this = this;
				var json = await this.$get("~/api/user_group/get_obj?name=普通用户");
				if(json.result && json.result.obj){
					var source_table = json.result.obj.source_table;
					var user_id = _this.$store.state.user.user_id;
					if (user_id){
						var url = "~/api/"+source_table+"/get_obj?"
						this.$get(url, {"user_id":_this.$store.state.user.user_id}, function(res) {
							if (res.result && res.result.obj) {
								var arr = []
								for (let key in res.result.obj) {
									arr.push(key)
								}
								var arrForm = []
								for (let key in _this.form) {
									arrForm.push(key)
								}
								_this.form["user_information"] = user_id
								_this.disabledObj['user_information' + '_isDisabled'] = true
								for (var i=0;i<arr.length;i++){
                  if (arr[i]!=='examine_state' && arr[i]!=='examine_reply') {
                    for (var j = 0; j < arrForm.length; j++) {
                      if (arr[i] === arrForm[j]) {
                        if (arr[i] !== "user_information" && arr[i] !== "create_by") {
                          _this.form[arrForm[j]] = res.result.obj[arr[i]]
                          _this.disabledObj[arrForm[j] + '_isDisabled'] = true
                          break;
                        }
                      }
                    }
                  }
								}
							}
						});
					}
				}
				else if(json.error){
					console.error(json.error);
				}
			},
	
				
				
				
				
		  		get_user_info(name,id){
				var obj = null;
      				  if (name == 'user_information'){
					  obj = this.list_user_user_information.getObj({"user_id":id});
				  }
          				var ret = "";
				if(obj){
				  ret = obj.nickname+"-"+obj.username;
				}
				return ret;
			},
			/**
			 * 修改文件
			 * @param { Object } files 上传文件对象
			 * @param { String } str 表单的属性名
			 */
			change_file(files, str) {
				var form = new FormData();
				form.append("file", files[0]);
				this.$post("~/api/redemption_history/upload?", form, (res) => {
					if (res.result) {
						this.form[str] = res.result.url;
					} else if (res.error) {
						this.$toast(res.error.message);
					}
				});
			},
			
			/**
			 * 修改文件
			 * @param { Object } files 上传文件对象
			 * @param { String } str 表单的属性名
			 */
			change_file_multiple(files, str) {
				let _this = this;
				var form = new FormData();
				for (var i = 0; i < files.length; i++) {
					form.set("file", files[i]);
					_this.$post("~/api/redemption_history/upload?", form, (res) => {
						if (res.result) {
							if (_this.form[str].length > 0) {
								_this.form[str].push(res.result.url);
							} else {
								_this.form[str] = [res.result.url];
							}
						} else if (res.error) {
							_this.$toast(res.error.message);
						}
					});
				}
			},

			/**
			 * 获取对象后获取缓存表单
			 * @param {Object} json
			 * @param {Object} func
			 */
			get_obj_before(param){
				var extra_info = $.db.get("extra_info");
				if (extra_info) {
					this.extra_info = extra_info;
				}
				$.db.del("extra_info");
				var form = $.db.get("form");
				// if (form) {
        //   delete(form.examine_state)
        //   delete(form.examine_reply)
        //   this.obj = $.push(this.obj ,form);
				// 	this.form = $.push(this.form ,form);
				// }
				// var arr = []
				// for (let key in form) {
				// 	arr.push(key)
				// }
				// for (var i=0;i<arr.length;i++){
				// 	this.disabledObj[arr[i] + '_isDisabled'] = true
				// }
        if (form) {
          var arr = []
          for (let key in form) {
            arr.push(key)
          }
          var arrForm = []
          for (let key in this.form) {
            arrForm.push(key)
          }
          for (var i=0;i<arr.length;i++){
            if (arr[i]!=='examine_state' && arr[i]!=='examine_reply' && arr[i] !== "create_by") {
              for (var j = 0; j < arrForm.length; j++) {
                if (arrForm[j] === arr[i]) {
                  this.form[arrForm[j]] = form[arr[i]]
                  this.obj[arrForm[j]] = form[arr[i]]
                  this.disabledObj[arrForm[j] + '_isDisabled'] = true
                  break;
                }
              }
			  if(arr[i] === "source_table"){
			  	this.form['source_table'] = form[arr[i]]
			  }
			  if(arr[i] === "source_id"){
			  	this.form['source_id'] = form[arr[i]]
			  }
			  if(arr[i] === "source_user_id"){
			  	this.form['source_user_id'] = form[arr[i]]
			  }
            }
          }
        }
																						        if (this.form["redemption_date"] && JSON.stringify(this.form["redemption_date"]).indexOf("-")===-1) {
          this.form["redemption_date"] = this.$toTime(parseInt(this.form["redemption_date"]), "yyyy-MM-dd")
        }
							
        $.db.del("form");
				return param;
			},
										/**
			 * 获取对象后获取缓存表单
			 * @param {Object} json
			 * @param {Object} func
			 */
			get_obj_after(json ,func){
				// var form = $.db.get("form");
				// var obj = Object.assign({} ,form ,this.obj);
				// if (obj) {
        //   delete(obj.examine_state)
        //   delete(obj.examine_reply)
				// 	this.obj = $.push(this.obj ,obj);
				// }
				// if (form) {
        //   delete(form.examine_state)
        //   delete(form.examine_reply)
				// 	this.form = $.push(this.form ,form);
				// }

				if(func){
					func(json);
				}
			},

																																						},
		created() {
													this.get_user_session_user_information();
					this.get_list_user_user_information();
																													},
	}
</script>

<style>
	.diy_compute{
		line-height: 40px;
	}
	.diy_field.diy_img_multiple{
		margin: 0;
	}
	.diy_field.diy_img_multiple div{
		float: left;
		position: relative;
		margin: 0 10px 10px 0;
	}
	.diy_field.diy_img_multiple img{
		height: 100px;
		width: auto;
	}
	.diy_field.diy_img_multiple span{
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



.input-block{
    display: flex;
    align-items: center;
}
.input-block .units{
    font-size: 14px;
    color: #666;
}
</style>
