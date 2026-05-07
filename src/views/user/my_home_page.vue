<template>
	<div class="my_home_page" id="my_home_page">
    <!-- 用户信息头部 -->
    <div class="user-header">
      <div class="user-header-content">
        <div class="user_info">
          <div class="user_info_left">
            <img class="user_avatar" :src="userInfo.avatar?$fullUrl(userInfo.avatar):'http://192.168.1.4:5000/upload/default_avatar.jpg'" />
            <div class="user_name">
              <div class="user_name_item name">{{userInfo.nickname}}</div>
              <div class="user_name_item">账号: {{userInfo.username}}</div>
              <div class="">邮箱: {{userInfo.email}}</div>
            </div>
          </div>
          <div class="user_info_center">
            <div class="user_num_item">
              <div class="user_num">{{myFollow.length}}</div>
              <div class="user_num_name">关注</div>
            </div>
            <div class="user_num_item">
              <div class="user_num">{{followSelf.length}}</div>
              <div class="user_num_name">粉丝</div>
            </div>
          </div>
          <div v-if="now_follower_id != $store.state.user.user_id" class="user_info_right">
            <el-button type="primary" @click="myAttention(userInfo)">{{followState?'已关注':'+ 关注'}}</el-button>
            <el-button type="primary" plain @click="sendMessage(userInfo)">发私信</el-button>
          </div>
        </div>
      </div>
    </div>

    <!-- 主内容区域 -->
    <div class="main-content">
      <!-- 左侧导航 -->
      <div class="left-sidebar">
        <div class="nav-menu">
          <div
            v-for="item in menuList"
            :key="item.name"
            :class="['nav-item', { active: activeName === item.name }]"
            @click="handleNavClick(item)"
          >
            <i :class="item.icon"></i>
            <span>{{ item.label }}</span>
          </div>
        </div>
      </div>

      <!-- 右侧内容 -->
      <div class="right-content">
        <!-- 动态 -->
        <div v-show="activeName === '动态'" class="content-panel">
          <div class="panel-header">
            <i class="el-icon-document"></i>
            <span>我的动态</span>
          </div>
          <div class="panel-body">
            <template v-if="dynamicList.length > 0">
              <div v-for="(item) in dynamicList" :key="item.community_post_id">
                <div v-if="item.type === 'community_postProducts'" @click="goPage(item)" class="dynamic">
                  <div class="dynamic_content_title">
                    <div class="title_content">{{item.post_title}}</div>
                    <div class="title_time">{{$toTime(item.create_time,"yyyy-MM-dd hh:mm:ss")}}</div>
                  </div>
                  <div class="dynamic_content">
                    <img v-if="item.cover_image" class="dynamic_img" :src="$fullUrl(item.cover_image)" alt="">
                    <div class="dynamic_info">
                      <div class="dynamic_sum">
                        <div class="dynamic_btn">
                          <el-button @click.stop="add_praise(item)" type="primary" size="small" plain v-if="$check_action('/community_post/details','set') && !item.praised">
                            <i class="el-icon-thumb" style="font-size: 14px"></i>
                            <span>点赞</span>
                          </el-button>
                          <el-button @click.stop="add_praise(item)" type="primary" size="small" plain v-if="$check_action('/community_post/details','set') && item.praised">
                            <i class="el-icon-thumb" style="font-size: 14px"></i>
                            <span>已点赞</span>
                          </el-button>
                          <el-button @click.stop="add_collect(item)" type="primary" size="small" v-if="$check_action('/community_post/details','set') && !item.collected">
                            <i class="el-icon-star-off" style="font-size: 14px"></i>
                            <span>收藏</span>
                          </el-button>
                          <el-button @click.stop="add_collect(item)" type="primary" size="small" v-if="$check_action('/community_post/details','set') && item.collected">
                            <i class="el-icon-star-on" style="font-size: 14px"></i>
                            <span>已收藏</span>
                          </el-button>
                        </div>
                        <div class="dynamic_statistics">
                          <div class="dynamic_statistics_item">点击数: {{item.hits}}</div>
                          <div class="">点赞数: {{item.praise_len}}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </template>
            <div v-else class="empty-tip">
              <i class="el-icon-folder-opened"></i>
              <p>当前没有动态</p>
              <span>快去发布你的第一条动态吧</span>
            </div>
          </div>
        </div>

        <!-- 关注 -->
        <div v-show="activeName === '关注'" class="content-panel">
          <div class="panel-header">
            <i class="el-icon-link"></i>
            <span>我的关注</span>
          </div>
          <div class="panel-body">
            <template v-if="myFollow.length > 0">
              <div v-for="item in myFollow" :key="item.follow_id" class="attention">
                <div class="attention_user">
                  <img class="attention_img" :src="item.followed_avatar?$fullUrl(item.followed_avatar):'http://192.168.1.4:5000/upload/default_avatar.jpg'" alt="" />
                  <div class="attention_info">
                    <div class="attention_name">{{item.followed_nickname}}</div>
                    <div class="attention_time">关注于 {{$toTime(item.create_time, 'yyyy-MM-dd')}}</div>
                  </div>
                </div>
                <div class="attention_actions">
                  <el-button v-if="now_follower_id == $store.state.user.user_id" type="info" size="small" plain @click="cancelAttention(item)">已关注</el-button>
                  <el-button type="primary" size="small" plain @click="goFollowPage(item, 'follow')">查看主页</el-button>
                </div>
              </div>
            </template>
            <div v-else class="empty-tip">
              <i class="el-icon-user"></i>
              <p>你还没有关注任何人</p>
              <span>去发现更多有趣的用户吧</span>
            </div>
          </div>
        </div>

        <!-- 粉丝 -->
        <div v-show="activeName === '粉丝'" class="content-panel">
          <div class="panel-header">
            <i class="el-icon-user-solid"></i>
            <span>我的粉丝</span>
          </div>
          <div class="panel-body">
            <template v-if="followSelf.length > 0">
              <div v-for="item in followSelf" :key="item.follow_id" class="attention">
                <div class="attention_user">
                  <img class="attention_img" :src="item.follower_avatar?$fullUrl(item.follower_avatar):'http://192.168.1.4:5000/upload/default_avatar.jpg'" alt="" />
                  <div class="attention_info">
                    <div class="attention_name">{{item.follower_nickname}}</div>
                    <div class="attention_time">粉丝于 {{$toTime(item.create_time, 'yyyy-MM-dd')}}</div>
                  </div>
                </div>
                <div class="attention_actions">
                  <el-button v-if="now_follower_id == $store.state.user.user_id" type="primary" size="small" plain @click="attention(item)">{{item.isFollow?'互相关注':'+ 关注'}}</el-button>
                  <el-button type="primary" size="small" plain @click="goFollowPage(item, 'follower')">查看主页</el-button>
                </div>
              </div>
            </template>
            <div v-else class="empty-tip">
              <i class="el-icon-user"></i>
              <p>暂未拥有粉丝</p>
              <span>创作更多优质内容来吸引粉丝吧</span>
            </div>
          </div>
        </div>

        <!-- 我的账户 -->
        <div v-show="activeName === '我的账户'" class="content-panel">
          <div class="panel-header">
            <i class="el-icon-wallet"></i>
            <span>我的账户</span>
          </div>
          <div class="panel-body">
            <div class="wallet-container">
              <div class="wallet-balance-card">
                <div class="balance-icon">
                  <i class="el-icon-wallet"></i>
                </div>
                <div class="balance-info">
                  <div class="balance-label">账户余额</div>
                  <div class="balance-amount">￥{{ beforeBalance }}</div>
                </div>
              </div>
              <div class="recharge-section">
                <div class="recharge-title">选择充值金额</div>
                <div class="recharge-options">
                  <span
                    v-for="(item, index) in priceArr"
                    :key="item"
                    :class="['recharge-option', { active: chooseIdx === index }]"
                    @click="changePrice(index)"
                  >{{ item }}元</span>
                </div>
                <div class="recharge-input-wrap">
                  <input
                    @input="justicInput"
                    v-model="priceInput"
                    type="number"
                    class="recharge-input"
                    placeholder="请输入其他充值金额"
                  />
                </div>
                <el-button type="primary" class="recharge-btn" @click="recharged">
                  <i class="el-icon-top"></i>
                  立即充值
                </el-button>
              </div>
            </div>
          </div>
        </div>

        <!-- 个人中心 -->
        <div v-show="activeName === '个人中心'" class="content-panel">
          <div class="panel-header">
            <i class="el-icon-s-tools"></i>
            <span>个人中心</span>
          </div>
          <div class="panel-body">
            <div class="center-menu-grid">
              <div class="menu-card" @click="goToInfo">
                <div class="menu-card-icon" style="background: linear-gradient(135deg, #4a90e2 0%, #67b26f 100%);">
                  <i class="el-icon-user"></i>
                </div>
                <div class="menu-card-content">
                  <div class="menu-card-title">个人资料</div>
                  <div class="menu-card-desc">查看和编辑个人信息</div>
                </div>
                <i class="el-icon-arrow-right menu-card-arrow"></i>
              </div>
              <div class="menu-card" @click="goToPassword">
                <div class="menu-card-icon" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
                  <i class="el-icon-lock"></i>
                </div>
                <div class="menu-card-content">
                  <div class="menu-card-title">修改密码</div>
                  <div class="menu-card-desc">设置账户安全密码</div>
                </div>
                <i class="el-icon-arrow-right menu-card-arrow"></i>
              </div>
              <div class="menu-card" @click="goToCollect">
                <div class="menu-card-icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
                  <i class="el-icon-star-off"></i>
                </div>
                <div class="menu-card-content">
                  <div class="menu-card-title">收藏记录</div>
                  <div class="menu-card-desc">管理我的收藏内容</div>
                </div>
                <i class="el-icon-arrow-right menu-card-arrow"></i>
              </div>
              <div class="menu-card" @click="goToPraise">
                <div class="menu-card-icon" style="background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);">
                  <i class="el-icon-thumb"></i>
                </div>
                <div class="menu-card-content">
                  <div class="menu-card-title">点赞记录</div>
                  <div class="menu-card-desc">查看我点赞的内容</div>
                </div>
                <i class="el-icon-arrow-right menu-card-arrow"></i>
              </div>
              <div class="menu-card" v-if="$check_action('/check_in_record/table','get')" @click="goToCheckIn">
                <div class="menu-card-icon" style="background: linear-gradient(135deg, #30cfd0 0%, #330867 100%);">
                  <i class="el-icon-date"></i>
                </div>
                <div class="menu-card-content">
                  <div class="menu-card-title">签到记录</div>
                  <div class="menu-card-desc">每日签到获取奖励</div>
                </div>
                <i class="el-icon-arrow-right menu-card-arrow"></i>
              </div>
              <div class="menu-card" v-if="$check_action('/report_and_feedback/table','get')" @click="goToFeedback">
                <div class="menu-card-icon" style="background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);">
                  <i class="el-icon-question"></i>
                </div>
                <div class="menu-card-content">
                  <div class="menu-card-title">举报反馈</div>
                  <div class="menu-card-desc">反馈问题与建议</div>
                </div>
                <i class="el-icon-arrow-right menu-card-arrow"></i>
              </div>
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
  components: {},
  data() {
    return {
      activeName: '动态',
      userInfo: {},
      dynamicList: [],
      followList: [],
      followSelf: [],
      myFollow: [],
      oneSelf: null,
      followState: false,
      now_follower_id: 0,
      query: {
        orderby: `create_time desc`,
      },
      menuList: [
        { name: '动态', label: '我的动态', icon: 'el-icon-document' },
        { name: '关注', label: '我的关注', icon: 'el-icon-link' },
        { name: '粉丝', label: '我的粉丝', icon: 'el-icon-user-solid' },
        { name: '我的账户', label: '我的账户', icon: 'el-icon-wallet' },
        { name: '个人中心', label: '个人中心', icon: 'el-icon-s-tools' }
      ],
      priceArr: [5, 10, 20, 50, 100, 200],
      chooseIdx: 99,
      beforeBalance: 0,
      priceInput: '',
    }
  },
  watch: {
    '$route.query': {
      handler(newQuery) {
        if(newQuery.follower_id) {
          this.now_follower_id = newQuery.follower_id;
          this.getUserInfo(this.now_follower_id);
          this.getDynamicList(this.now_follower_id);
        }
      },
      immediate: true,
      deep: true
    },
    activeName(newVal) {
      if (newVal === '我的账户') {
        this.getUserBalance();
      }
    }
  },
  mounted() {},
  methods: {
    handleNavClick(item) {
      this.activeName = item.name;
    },
    getUserBalance() {
      let _this = this;
      this.$get('~/api/user/state', null, function(json, status) {
        if (json.result) {
          var user = json.result;
          if (user.obj) {
            user = user.obj;
          }
          _this.$store.commit('user_set', user);
          _this.beforeBalance = Number(user.balance);
        } else if (json.error) {
          _this.$get("quit");
          _this.$store.commit('sign_out');
        }
      });
    },
    justicInput() {
      if (!!this.priceInput) {
        this.chooseIdx = 99;
      }
      if (this.priceInput <= 0) {
        this.priceInput = "";
      }
    },
    changePrice(index) {
      this.chooseIdx = index;
      this.priceInput = '';
    },
    recharged() {
      let moneyNum = this.chooseIdx != 99 ? Number(this.priceArr[this.chooseIdx]) : Number(this.priceInput);
      if (!moneyNum || moneyNum <= 0) {
        this.$message.warning("请选择或输入充值金额");
        return;
      }
      this.$router.push({ path: '/pay/detail', query: { moneyNow: moneyNum } });
    },
    goToInfo() {
      this.$router.push('/user/info');
    },
    goToPassword() {
      this.$router.push('/user/password');
    },
    goToCollect() {
      this.$router.push('/user/collect');
    },
    goToPraise() {
      this.$router.push('/user/praise');
    },
    goToCheckIn() {
      this.$router.push('/check_in_record/table');
    },
    goToFeedback() {
      this.$router.push('/report_and_feedback/table');
    },
    sendMessage() {
      if (!this.user_group) {
        this.$message.warning("用户未登录!");
        return;
      }
      this.$prompt('请输入私信内容', '发私信', {
        confirmButtonText: '发送',
        cancelButtonText: '取消',
      }).then(({ value }) => {
        let message_inform = {
          title: '你收到一条来自' + this.$store.state.user.nickname + '的私信',
          type: '私信',
          content: value,
          state: 1,
          user_id: this.now_follower_id
        }
        this.$post("~/api/message_inform/add", message_inform);
        this.$message.success("发送成功");
      }).catch(() => {});
    },
    async getUserInfo(userId) {
      let res = await this.$get("~/api/user/get_obj", { user_id: userId });
      this.userInfo = res.result.obj;
      this.getFollowList();
    },
    async getFollowList() {
      let res = await this.$get('~/api/follow/get_list', this.query);
      this.followList = res.result.list;
      this.myFollow = res.result.list.filter(item => item.follower_id == this.now_follower_id);
      this.oneSelf = res.result.list.filter(item => item.follower_id == this.$store.state.user.user_id && item.followed_id == this.now_follower_id)[0];
      this.followSelf = res.result.list.filter(item => item.followed_id == this.now_follower_id).map(item => {
        let isFollow = this.myFollow.some(item2 => item2.follower_id === item.followed_id && item2.followed_id === item.follower_id);
        return {
          ...item,
          isFollow: isFollow
        }
      });

      if (this.oneSelf) {
        this.followState = true;
      } else {
        this.followState = false;
      }
    },
    async getDynamicList(userId) {
      let params3 = Object.assign({}, this.query, { create_by: userId });
      let community_postProducts = await this.$get('~/api/community_post/get_list', params3);
      let community_postProductsList = await Promise.all(community_postProducts.result.list.map(async (item) => {
        const new_community_postItem = {
          ...item,
          type: 'community_postProducts',
        };
        await this.checkCollect(new_community_postItem);
        await this.checkPraise(new_community_postItem);
        return new_community_postItem;
      }));
      this.dynamicList = [...community_postProductsList];
    },
    async attention(obj) {
      let param = {
        follower_id: this.$store.state.user.user_id,
        follower_avatar: this.$store.state.user.avatar,
        follower_nickname: this.$store.state.user.nickname,
        followed_id: obj.follower_id || obj.user_id,
        followed_avatar: obj.follower_avatar || obj.avatar,
        followed_nickname: obj.follower_nickname || obj.nickname,
      }
      if (obj.isFollow || this.followState) {
        this.$confirm("不再关注该用户？", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        }).then(async () => {
          let oneself = this.myFollow.find(item => item.followed_id === obj.follower_id && item.follower_id === obj.followed_id);
          let res = await this.$get(`~/api/follow/del?follow_id=${oneself.follow_id}`);
          if (res.result) {
            this.getUserInfo(this.now_follower_id);
            this.getDynamicList(this.now_follower_id);
            this.$message.success("取消关注");
          }
        }).catch(() => {});
      } else {
        let res = await this.$post('~/api/follow/add', param);
        if (res.result) {
          this.getUserInfo(this.now_follower_id);
          this.getDynamicList(this.now_follower_id);
          this.$message.success("关注成功");
        }
      }
    },
    cancelAttention(obj) {
      this.$confirm("不再关注该用户？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(async () => {
        let res = await this.$get(`~/api/follow/del?follow_id=${obj.follow_id}`);
        if (res.result) {
          this.getUserInfo(this.now_follower_id);
          this.getDynamicList(this.now_follower_id);
          this.$message.success("取消关注");
        }
      });
    },
    async myAttention(obj) {
      if (!this.user_group) {
        this.$message.warning("用户未登录!");
        return;
      }
      let param = {
        follower_id: this.$store.state.user.user_id,
        follower_avatar: this.$store.state.user.avatar,
        follower_nickname: this.$store.state.user.nickname,
        followed_id: obj.follower_id || obj.user_id,
        followed_avatar: obj.follower_avatar || obj.avatar,
        followed_nickname: obj.follower_nickname || obj.nickname,
      }
      if (this.followState) {
        this.$confirm("不再关注该用户？", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        }).then(async () => {
          let res = await this.$get(`~/api/follow/del?follow_id=${this.oneSelf.follow_id}`);
          if (res.result) {
            this.getUserInfo(this.now_follower_id);
            this.getDynamicList(this.now_follower_id);
            this.$message.success("取消关注");
          }
        });
      } else {
        let res = await this.$post('~/api/follow/add', param);
        if (res.result) {
          this.getUserInfo(this.now_follower_id);
          this.getDynamicList(this.now_follower_id);
          this.$message.success("关注成功");
        }
      }
    },
    goPage(obj) {
      if (obj.type === 'community_postProducts') {
        this.$router.push('/community_post/details?community_post_id=' + obj.community_post_id);
      }
    },
    goFollowPage(obj, type) {
      if (type === 'follow') {
        this.$router.push('/user/my_home_page?follower_id=' + obj.followed_id);
      } else {
        this.$router.push('/user/my_home_page?follower_id=' + obj.follower_id);
      }
    },
    async checkPraise(obj) {
      if (obj.type === 'community_postProducts') {
        let res = await this.$get('~/api/praise/count', {
          source_table: 'community_post',
          source_field: 'community_post_id',
          source_id: obj.community_post_id,
          user_id: this.$store.state.user.user_id,
        });
        this.$set(obj, 'praised', res.result !== 0);
      }
    },
    async add_praise(obj) {
      if (obj.type === 'community_postProducts') {
        let res = await this.$get("~/api/praise/count", {
          source_table: "community_post",
          source_field: "community_post_id",
          source_id: obj.community_post_id,
          user_id: this.$store.state.user.user_id,
        });
        if (res.result || res.result === 0) {
          let check_praised = res.result ? true : false;
          let param = {
            source_table: "community_post",
            source_field: "community_post_id",
            source_id: obj.community_post_id,
            user_id: this.$store.state.user.user_id,
          }
          if (!check_praised) {
            let praiseRes = await this.$post("~/api/praise/add", param);
            if (praiseRes.result) {
              let praise_len = obj.praise_len += 1;
              let community_postRes = await this.$post("~/api/community_post/set?community_post_id=" + obj.community_post_id, {
                praise_len,
              });
              if (community_postRes.result) {
                console.log("添加点赞数状态：", community_postRes.result);
              } else if (community_postRes.error) {
                console.error(community_postRes.error);
              }
              this.getDynamicList(this.now_follower_id);
              this.$message.success("点赞成功");
            } else if (praiseRes.error) {
              this.$message.error(praiseRes.error.message);
              console.error(praiseRes.error);
            }
          } else {
            let res = await this.$get("~/api/praise/del?", param);
            if (res.result) {
              if (obj.praise_len > 0) {
                obj.praise_len -= 1;
              } else {
                obj.praise_len = 0;
              }
              let praise_len = obj.praise_len;
              let community_postRes = await this.$post("~/api/community_post/set?community_post_id=" + obj.community_post_id, {
                praise_len,
              });
              if (community_postRes.result) {
                console.log("取消点赞数状态：", community_postRes.result);
              } else if (community_postRes.error) {
                console.error(community_postRes.error);
              }
              this.getDynamicList(this.now_follower_id);
              this.$message.success("取消点赞");
            } else if (res.error) {
              this.$message.error(res.error.message);
              console.error(res.error);
            }
          }
        } else if (res.error) {
          this.$message.error(res.error.message);
          console.error(res.error);
        }
      }
    },
    async checkCollect(obj) {
      if (obj.type === 'community_postProducts') {
        let res = await this.$get('~/api/collect/count', {
          source_table: 'community_post',
          source_field: 'community_post_id',
          source_id: obj.community_post_id,
          user_id: this.$store.state.user.user_id,
        });
        this.$set(obj, 'collected', res.result !== 0);
      }
    },
    async add_collect(obj) {
      if (obj.type === 'community_postProducts') {
        let res = await this.$get("~/api/collect/count", {
          source_table: "community_post",
          source_field: "community_post_id",
          source_id: obj.community_post_id,
          user_id: this.$store.state.user.user_id,
        });
        let check_collected = res.result;
        let body = {
          title: obj.post_title,
          img: obj.cover_image,
          source_table: "community_post",
          source_field: "community_post_id",
          source_id: obj.community_post_id,
          user_id: this.$store.state.user.user_id,
        }
        if (!check_collected) {
          await this.$post("~/api/collect/add", body);
          this.$set(obj, 'collected', true);
          this.$message.success("收藏成功");
        } else {
          await this.$get("~/api/collect/del", {
            user_id: this.$store.state.user.user_id,
            source_id: obj.community_post_id,
          });
          this.$set(obj, 'collected', false);
          this.$message.success("取消收藏");
        }
      }
    },
  }
}
</script>

<style lang="less" scoped>
.my_home_page {
  min-height: 100vh;
  background: #f0f2f5;

  /* 用户信息头部 */
  .user-header {
    background: linear-gradient(135deg, #4a90e2 0%, #67b26f 100%);
    padding: 45px 0;
    box-shadow: 0 4px 20px rgba(74, 144, 226, 0.3);
    .user-header-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 45px;
    }
    .user_info {
      display: flex;
      align-items: center;
      justify-content: space-between;
      .user_info_left {
        display: flex;
        align-items: center;
        .user_avatar {
          width: 100px !important;
          height: 100px !important;
          border-radius: 50% !important;
          border: 4px solid rgba(255, 255, 255, 0.3);
          margin-right: 24px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }
        .user_name {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.9);
          .user_name_item {
            margin-bottom: 8px;
          }
          .name {
            font-size: 24px;
            font-weight: 700;
            color: #fff;
            margin-bottom: 12px;
          }
        }
      }
      .user_info_center {
        display: flex;
        align-items: center;
        gap: 40px;
        .user_num_item {
          display: flex;
          flex-direction: column;
          align-items: center;
          .user_num {
            font-size: 28px;
            font-weight: 700;
            color: #fff;
            margin-bottom: 8px;
          }
          .user_num_name {
            font-size: 14px;
            color: rgba(255, 255, 255, 0.8);
          }
        }
      }
      .user_info_right {
        .el-button {
          margin-left: 12px;
        }
      }
    }
  }

  /* 主内容区域 */
  .main-content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 40px;
    display: flex;
    gap: 30px;

    /* 左侧导航 */
    .left-sidebar {
      flex: 0 0 260px;
      .nav-menu {
        background: #fff;
        border-radius: 16px;
        padding: 20px 0;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        position: sticky;
        top: 40px;
        .nav-item {
          display: flex;
          align-items: center;
          padding: 16px 28px;
          cursor: pointer;
          transition: all 0.3s ease;
          border-left: 4px solid transparent;
          i {
            font-size: 20px;
            margin-right: 14px;
            color: #909399;
            transition: color 0.3s;
          }
          span {
            font-size: 15px;
            color: #606266;
            transition: color 0.3s;
          }
          &:hover {
            background: #f5f7fa;
            i, span {
              color: #4a90e2;
            }
          }
          &.active {
            background: linear-gradient(90deg, rgba(74, 144, 226, 0.1) 0%, transparent 100%);
            border-left-color: #4a90e2;
            i, span {
              color: #4a90e2;
              font-weight: 600;
            }
          }
        }
      }
    }

    /* 右侧内容 */
    .right-content {
      flex: 1;
      min-width: 0;

      .content-panel {
        background: #fff;
        border-radius: 16px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        overflow: hidden;

        .panel-header {
          display: flex;
          align-items: center;
          padding: 24px 30px;
          border-bottom: 1px solid #ebeef5;
          background: linear-gradient(135deg, #4a90e2 0%, #67b26f 100%);
          i {
            font-size: 22px;
            color: #fff;
            margin-right: 12px;
          }
          span {
            font-size: 18px;
            font-weight: 600;
            color: #fff;
          }
        }

        .panel-body {
          padding: 30px;
          min-height: 400px;
        }
      }

      /* 空状态提示 */
      .empty-tip {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 80px 20px;
        i {
          font-size: 64px;
          color: #dcdfe6;
          margin-bottom: 20px;
        }
        p {
          font-size: 18px;
          color: #606266;
          margin-bottom: 8px;
        }
        span {
          font-size: 14px;
          color: #909399;
        }
      }

      /* 动态列表 */
      .dynamic {
        margin-bottom: 30px;
        padding: 20px;
        background: #f9fafb;
        border-radius: 12px;
        transition: all 0.3s;
        cursor: pointer;
        &:hover {
          background: #f0f2f5;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }
        .dynamic_content_title {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
          .title_content {
            font-size: 16px;
            font-weight: 600;
            color: #303133;
          }
          .title_time {
            font-size: 13px;
            color: #909399;
          }
        }
        .dynamic_content {
          display: flex;
          align-items: start;
          .dynamic_img {
            width: 180px;
            height: 120px;
            border-radius: 8px;
            margin-right: 20px;
            object-fit: cover;
          }
          .dynamic_info {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            min-height: 120px;
            .dynamic_sum {
              display: flex;
              align-items: center;
              justify-content: space-between;
              .dynamic_statistics {
                display: flex;
                align-items: center;
                gap: 16px;
                font-size: 13px;
                color: #909399;
              }
            }
          }
        }
      }

      /* 关注/粉丝列表 */
      .attention {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 20px;
        margin-bottom: 16px;
        background: #f9fafb;
        border-radius: 12px;
        transition: all 0.3s;
        &:hover {
          background: #f0f2f5;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
        }
        .attention_user {
          display: flex;
          align-items: center;
          .attention_img {
            width: 56px;
            height: 56px;
            border-radius: 50%;
            margin-right: 16px;
            object-fit: cover;
            border: 2px solid #e4e8ed;
          }
          .attention_info {
            .attention_name {
              font-size: 15px;
              font-weight: 600;
              color: #303133;
              margin-bottom: 4px;
            }
            .attention_time {
              font-size: 12px;
              color: #909399;
            }
          }
        }
        .attention_actions {
          display: flex;
          gap: 12px;
        }
      }

      /* 钱包样式 */
      .wallet-container {
        .wallet-balance-card {
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, #4a90e2 0%, #67b26f 100%);
          border-radius: 16px;
          padding: 30px;
          margin-bottom: 30px;
          .balance-icon {
            width: 70px;
            height: 70px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-right: 24px;
            i {
              font-size: 32px;
              color: #fff;
            }
          }
          .balance-info {
            .balance-label {
              font-size: 14px;
              color: rgba(255, 255, 255, 0.85);
              margin-bottom: 8px;
            }
            .balance-amount {
              font-size: 36px;
              font-weight: 700;
              color: #fff;
            }
          }
        }
        .recharge-section {
          .recharge-title {
            font-size: 16px;
            font-weight: 600;
            color: #303133;
            margin-bottom: 20px;
          }
          .recharge-options {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            margin-bottom: 20px;
            .recharge-option {
              padding: 12px 28px;
              background: #f5f7fa;
              border-radius: 8px;
              cursor: pointer;
              transition: all 0.3s;
              font-size: 14px;
              color: #606266;
              &:hover {
                background: #ecf5ff;
                color: #409EFF;
              }
              &.active {
                background: #409EFF;
                color: #fff;
                font-weight: 600;
              }
            }
          }
          .recharge-input-wrap {
            margin-bottom: 20px;
            .recharge-input {
              width: 100%;
              padding: 14px 18px;
              border: 1px solid #dcdfe6;
              border-radius: 10px;
              font-size: 15px;
              outline: none;
              transition: border-color 0.3s;
              &:focus {
                border-color: #4a90e2;
              }
            }
          }
          .recharge-btn {
            width: 100%;
            padding: 14px 0;
            font-size: 16px;
            border-radius: 10px;
            background: linear-gradient(135deg, #4a90e2 0%, #67b26f 100%);
            border: none;
            &:hover {
              opacity: 0.9;
            }
          }
        }
      }

      /* 个人中心菜单 */
      .center-menu-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
        .menu-card {
          display: flex;
          align-items: center;
          padding: 24px;
          background: #f9fafb;
          border-radius: 14px;
          cursor: pointer;
          transition: all 0.3s ease;
          &:hover {
            background: #f0f2f5;
            transform: translateY(-3px);
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
            .menu-card-arrow {
              transform: translateX(4px);
            }
          }
          .menu-card-icon {
            width: 56px;
            height: 56px;
            border-radius: 14px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-right: 18px;
            i {
              font-size: 24px;
              color: #fff;
            }
          }
          .menu-card-content {
            flex: 1;
            .menu-card-title {
              font-size: 16px;
              font-weight: 600;
              color: #303133;
              margin-bottom: 6px;
            }
            .menu-card-desc {
              font-size: 13px;
              color: #909399;
            }
          }
          .menu-card-arrow {
            font-size: 18px;
            color: #c0c4cc;
            transition: transform 0.3s;
          }
        }
      }
    }
  }
}
</style>
