<template>
	<div class="page_user user_info" id="user_info">
		<div class="warp">
			<div class="container">
				<div class="row">
					<div class="col-12 col-md-12">
						<div class="card_info">
							<!-- 页面标题 -->
							<div class="card-header">
								<i class="el-icon-user"></i>
								<span>个人资料</span>
							</div>

							<!-- 用户基本信息 -->
							<div class="info-section">
								<div class="section-title">
									<i class="el-icon-info"></i>
									<span>基本信息</span>
								</div>
								<div class="info-grid">
									<!-- 头像 -->
									<div class="info-item avatar-item">
										<div class="info-label">头像</div>
										<div class="info-value">
											<div class="avatar-wrapper">
												<img
													class="user_avatar"
													:src="obj.avatar ? $fullUrl(obj.avatar) : '../../../public/img/default.png'"
													alt=""
												/>
												<div class="avatar-upload" @click="triggerUpload">
													<i class="el-icon-camera"></i>
													<span>更换头像</span>
												</div>
												<input
													type="file"
													ref="avatarInput"
													accept="image/*"
													style="display: none"
													@change="handleAvatarChange"
												/>
											</div>
										</div>
									</div>

									<!-- 账号 -->
									<div class="info-item">
										<div class="info-label">账号</div>
										<div class="info-value">
											<span class="value-text">{{ obj.username }}</span>
										</div>
									</div>

									<!-- 昵称 -->
									<div class="info-item">
										<div class="info-label">昵称</div>
										<div class="info-value">
											<template v-if="!isEditingNickname">
												<span class="value-text">{{ obj.nickname }}</span>
												<el-button type="text" @click="startEditNickname">
													<i class="el-icon-edit"></i> 修改
												</el-button>
											</template>
											<template v-else>
												<el-input
													v-model="editNickname"
													placeholder="请输入昵称"
													size="small"
													style="width: 200px; margin-right: 10px"
												/>
												<el-button type="primary" size="small" @click="saveNickname">保存</el-button>
												<el-button size="small" @click="cancelEditNickname">取消</el-button>
											</template>
										</div>
									</div>

									<!-- 邮箱 -->
									<div class="info-item">
										<div class="info-label">邮箱</div>
										<div class="info-value">
											<span class="value-text">{{ obj.email || '未设置' }}</span>
										</div>
									</div>
								</div>
							</div>

							<!-- 普通用户扩展信息 -->
							<div class="info-section" v-if="showRegularUserInfo">
								<div class="section-title">
									<i class="el-icon-postcard"></i>
									<span>详细信息</span>
								</div>
								<div class="info-grid">
									<!-- 用户姓名 -->
									<div class="info-item">
										<div class="info-label">用户姓名</div>
										<div class="info-value">
											<template v-if="!isEditingUserName">
												<span class="value-text">{{ form_sub.user_name || '未填写' }}</span>
												<el-button type="text" @click="startEditUserName">
													<i class="el-icon-edit"></i> 修改
												</el-button>
											</template>
											<template v-else>
												<el-input
													v-model="editUserName"
													placeholder="请输入用户姓名"
													size="small"
													style="width: 200px; margin-right: 10px"
												/>
												<el-button type="primary" size="small" @click="saveUserName">保存</el-button>
												<el-button size="small" @click="cancelEditUserName">取消</el-button>
											</template>
										</div>
									</div>

									<!-- 用户性别 -->
									<div class="info-item">
										<div class="info-label">用户性别</div>
										<div class="info-value">
											<template v-if="!isEditingGender">
												<span class="value-text">{{ form_sub.user_gender || '未填写' }}</span>
												<el-button type="text" @click="startEditGender">
													<i class="el-icon-edit"></i> 修改
												</el-button>
											</template>
											<template v-else>
												<el-select
													v-model="editGender"
													placeholder="请选择性别"
													size="small"
													style="width: 200px; margin-right: 10px"
												>
													<el-option
														v-for="item in list_user_gender"
														:key="item"
														:label="item"
														:value="item"
													/>
												</el-select>
												<el-button type="primary" size="small" @click="saveGender">保存</el-button>
												<el-button size="small" @click="cancelEditGender">取消</el-button>
											</template>
										</div>
									</div>

									<!-- 联系电话 -->
									<div class="info-item">
										<div class="info-label">联系电话</div>
										<div class="info-value">
											<template v-if="!isEditingPhone">
												<span class="value-text">{{ form_sub.contact_phone || '未填写' }}</span>
												<el-button type="text" @click="startEditPhone">
													<i class="el-icon-edit"></i> 修改
												</el-button>
											</template>
											<template v-else>
												<el-input
													v-model="editPhone"
													placeholder="请输入联系电话"
													size="small"
													type="tel"
													style="width: 200px; margin-right: 10px"
												/>
												<el-button type="primary" size="small" @click="savePhone">保存</el-button>
												<el-button size="small" @click="cancelEditPhone">取消</el-button>
											</template>
										</div>
									</div>

									<!-- 游戏币数 -->
									<div class="info-item">
										<div class="info-label">游戏币数</div>
										<div class="info-value">
											<span class="value-text coins">
												<i class="el-icon-coin"></i>
												{{ form_sub.number_of_game_coins || 0 }}
											</span>
										</div>
									</div>
								</div>
							</div>

							<!-- 操作按钮 -->
							<!-- <div class="action-buttons">
								<el-button type="primary" @click="$router.push('/user/password')">
									<i class="el-icon-lock"></i>
									修改密码
								</el-button>
							</div> -->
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
	data() {
		return {
			url_get_obj: "~/api/user/get_obj?",
			query: {
				user_id: this.$store.state.user.user_id
			},
			form: {},
			form_sub: {
				user_name: '',
				user_gender: '',
				contact_phone: '',
				number_of_game_coins: 0,
				user_id: 0,
				regular_user_id: 0
			},
			source_table: null,
			source_table_name: null,
			source_table_check_url: "",
			source_table_url: "",
			showRegularUserInfo: false,
			list_user_gender: ['男', '女'],
			// 昵称编辑
			isEditingNickname: false,
			editNickname: '',
			// 用户姓名编辑
			isEditingUserName: false,
			editUserName: '',
			// 性别编辑
			isEditingGender: false,
			editGender: '',
			// 电话编辑
			isEditingPhone: false,
			editPhone: '',
		};
	},
	methods: {
		triggerUpload() {
			this.$refs.avatarInput.click();
		},
		async handleAvatarChange(event) {
			const files = event.target.files;
			if (!files || !files[0]) return;

			var _this = this;
			var form = new FormData();
			form.append("file", files[0]);
			var res = await this.$post("~/api/user/upload?", form);

			if (res.result) {
				var avatar = res.result.url;
				this.$post(
					"~/api/user/set?user_id=" + _this.user.user_id,
					{ avatar },
					(res) => {
						this.user.avatar = avatar;
						this.obj.avatar = avatar;
						this.$message.success("头像更新成功");
					}
				);
			} else {
				this.$message.error(res.error.message || "上传失败");
			}
		},
		// 昵称编辑
		startEditNickname() {
			this.editNickname = this.obj.nickname;
			this.isEditingNickname = true;
		},
		saveNickname() {
			if (!this.editNickname || this.editNickname.length < 2 || this.editNickname.length > 12) {
				this.$message.warning("昵称长度应为2-12个字符");
				return;
			}
			var user_id = this.user.user_id;
			var nickname = this.editNickname;
			this.$post(
				"~/api/user/set?user_id=" + user_id,
				{ nickname },
				(res) => {
					if (res.result) {
						this.user.nickname = nickname;
						this.obj.nickname = nickname;
						this.isEditingNickname = false;
						this.$message.success("昵称修改成功");
					} else {
						this.$message.error(res.error.message || "修改失败");
					}
				}
			);
		},
		cancelEditNickname() {
			this.isEditingNickname = false;
			this.editNickname = '';
		},
		// 用户姓名编辑
		startEditUserName() {
			this.editUserName = this.form_sub.user_name;
			this.isEditingUserName = true;
		},
		saveUserName() {
			if (!this.form_sub.regular_user_id) {
				this.$message.warning("用户信息不完整");
				return;
			}
			this.$post(
				"~/api/regular_user/set?regular_user_id=" + this.form_sub.regular_user_id,
				{ user_name: this.editUserName },
				(res) => {
					if (res.result) {
						this.form_sub.user_name = this.editUserName;
						this.isEditingUserName = false;
						this.$message.success("用户姓名修改成功");
					} else {
						this.$message.error(res.error.message || "修改失败");
					}
				}
			);
		},
		cancelEditUserName() {
			this.isEditingUserName = false;
			this.editUserName = '';
		},
		// 性别编辑
		startEditGender() {
			this.editGender = this.form_sub.user_gender;
			this.isEditingGender = true;
		},
		saveGender() {
			if (!this.form_sub.regular_user_id) {
				this.$message.warning("用户信息不完整");
				return;
			}
			this.$post(
				"~/api/regular_user/set?regular_user_id=" + this.form_sub.regular_user_id,
				{ user_gender: this.editGender },
				(res) => {
					if (res.result) {
						this.form_sub.user_gender = this.editGender;
						this.isEditingGender = false;
						this.$message.success("性别修改成功");
					} else {
						this.$message.error(res.error.message || "修改失败");
					}
				}
			);
		},
		cancelEditGender() {
			this.isEditingGender = false;
			this.editGender = '';
		},
		// 电话编辑
		startEditPhone() {
			this.editPhone = this.form_sub.contact_phone;
			this.isEditingPhone = true;
		},
		savePhone() {
			var phone_regular = /^(13[0-9]|14[01456879]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8}$/;
			if (this.editPhone && !phone_regular.test(this.editPhone)) {
				this.$message.warning("请输入正确的手机号码");
				return;
			}
			if (!this.form_sub.regular_user_id) {
				this.$message.warning("用户信息不完整");
				return;
			}
			this.$post(
				"~/api/regular_user/set?regular_user_id=" + this.form_sub.regular_user_id,
				{ contact_phone: this.editPhone },
				(res) => {
					if (res.result) {
						this.form_sub.contact_phone = this.editPhone;
						this.isEditingPhone = false;
						this.$message.success("联系电话修改成功");
					} else {
						this.$message.error(res.error.message || "修改失败");
					}
				}
			);
		},
		cancelEditPhone() {
			this.isEditingPhone = false;
			this.editPhone = '';
		},
		get_obj_before(params) {
			params.user_id = this.$store.state.user.user_id;
			return params;
		},
		async get_obj_after(json, func) {
			let user_group = this.$store.state.user.user_group;
			var jsonGroup = await this.$get("~/api/user_group/get_obj?name=" + user_group);
			if (jsonGroup.result && jsonGroup.result.obj) {
				if (jsonGroup.result.obj.source_table) {
					this.source_table = jsonGroup.result.obj.source_table;
					this.source_table_name = user_group;
					this.source_table_check_url = "/" + this.source_table + "/view";
					this.source_table_url = this.source_table_check_url + "?user_id=" + this.form.user_id;
				}
			}
			// 获取 regular_user 扩展信息
			var user_id = this.form.user_id;
			this.$get(
				"~/api/regular_user/get_obj?",
				{ user_id },
				(res) => {
					if (res.result && res.result.obj) {
						var o = res.result.obj;
						delete o["create_time"];
						delete o["update_time"];
						this.form_sub = Object.assign({}, o);
						this.showRegularUserInfo = true;
					} else {
						this.showRegularUserInfo = false;
					}
				}
			);
		},
	},
};
</script>

<style scoped>
.container {
	min-height: 800px;
	background: #f0f2f5;
	padding: 20px 0;
}

.card_info {
	background: #fff;
	border-radius: 16px;
	box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
	overflow: hidden;
}

.card-header {
	display: flex;
	align-items: center;
	padding: 20px 24px;
	background: linear-gradient(135deg, #4a90e2 0%, #67b26f 100%);
	i {
		font-size: 20px;
		color: #fff;
		margin-right: 10px;
	}
	span {
		font-size: 16px;
		font-weight: 600;
		color: #fff;
	}
}

.info-section {
	padding: 30px;
	border-bottom: 1px solid #ebeef5;
	&:last-of-type {
		border-bottom: none;
	}
}

.section-title {
	display: flex;
	align-items: center;
	margin-bottom: 24px;
	padding-bottom: 16px;
	border-bottom: 2px solid #f0f2f5;
	i {
		font-size: 18px;
		color: #4a90e2;
		margin-right: 10px;
	}
	span {
		font-size: 16px;
		font-weight: 600;
		color: #303133;
	}
}

.info-grid {
	display: grid;
	grid-template-columns: repeat(2, 1fr);
	gap: 24px;
}

.info-item {
	.info-label {
		font-size: 13px;
		color: #909399;
		margin-bottom: 10px;
	}
	.info-value {
		display: flex;
		align-items: center;
		gap: 12px;
		.value-text {
			font-size: 15px;
			color: #303133;
			&.coins {
				color: #E6A23C;
				font-weight: 600;
				i {
					margin-right: 6px;
				}
			}
		}
	}
}

.avatar-item {
	grid-column: span 2;
}

.avatar-wrapper {
	display: flex;
	align-items: flex-end;
	gap: 20px;
	.user_avatar {
		width: 100px;
		height: 100px;
		border-radius: 50%;
		border: 4px solid #f0f2f5;
		object-fit: cover;
	}
	.avatar-upload {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 12px 20px;
		background: #f5f7fa;
		border-radius: 8px;
		cursor: pointer;
		transition: all 0.3s;
		i {
			font-size: 24px;
			color: #4a90e2;
			margin-bottom: 6px;
		}
		span {
			font-size: 13px;
			color: #606266;
		}
		&:hover {
			background: #ecf5ff;
			i, span {
				color: #4a90e2;
			}
		}
	}
}

.action-buttons {
	padding: 24px 30px;
	background: #fafafa;
	display: flex;
	gap: 16px;
	.el-button {
		padding: 12px 24px;
		border-radius: 8px;
		i {
			margin-right: 8px;
		}
	}
}
</style>
