<template>
  <div class="page_header">
    <transition name="fade">
      <div v-show="visible" class="header_warp">
        <div class="container">
          <div class="row">
            <div class="col-12">
              <div class="my_header">

                <div class="conton-top">
                  <router-link to="/">
                    <div class="logo">
                      <img src="/logo.png" alt="" class="logo-icon">
                      <span class="logo-text">Lance游戏玩家社区</span>
                    </div>
                  </router-link>

                  <div ref="nav_target" class="nav_inline">
                    <ul class="nav_ul_inline">
                      <li class="nav_li_inline" :class="{active:$route.path==='/'}">
                        <router-link to="/" class="nav_a_inline">首页</router-link>
                      </li>
                      <li class="nav_li_inline" v-if="$check_action('/notice/list','get')" :class="{active:$route.path==='/notice/list'}">
                        <router-link to="/notice/list" class="nav_a_inline">通知公告</router-link>
                      </li>
                      <li class="nav_li_inline" v-if="$check_action('/article/list','get')" :class="{active:$route.path==='/article/list'}">
                        <router-link to="/article/list" class="nav_a_inline">游戏资讯</router-link>
                      </li>
                      <li class="nav_li_inline" v-if="$check_action('/goods/list','get') || $check_action('/cart/list','get') || $check_action('/order/list','get') || $check_action('/benefits_mall/list','get')">
                        <el-dropdown>
                          <span class="el-dropdown-link nav_a_inline">
                            官方商城<i class="el-icon-arrow-down el-icon--right"></i>
                          </span>
                          <el-dropdown-menu slot="dropdown">
                            <div class="dro">
                              <li class="dro_li" :class="{active:$route.path==='/goods/list'}">
                                <router-link to="/goods/list" class="nav_a_inline">道具商城</router-link>
                              </li>
                              <li class="dro_li" :class="{active:$route.path==='/cart/list'}">
                                <router-link to="/cart/list" class="nav_a_inline">我的购物车</router-link>
                              </li>
                              <li class="dro_li" :class="{active:$route.path==='/order/list'}">
                                <router-link to="/order/list" class="nav_a_inline">我的订单</router-link>
                              </li>
                              <li class="dro_li" :class="{active:$route.path==='/benefits_mall/list'}">
                                <router-link to="/benefits_mall/list" class="nav_a_inline">福利商城</router-link>
                              </li>
                            </div>
                          </el-dropdown-menu>
                        </el-dropdown>
                      </li>
                      <li v-if="o.table_name !== 'benefits_mall' && o.table_name !== 'goods' && o.table_name !== 'cart' && o.table_name !== 'order' && nav_top && i < top_max && $check_action(o.path, 'get')" v-for="(o,i) in nav_top" v-bind:key="i" class="nav_li_inline" :class="{active:$route.path===o.path}">
                        <router-link :to="o.path" class="nav_a_inline">{{o.page_title}}</router-link>
                      </li>
                      <li v-if="nav_top.length > top_max" class="nav_li_inline">
                        <div ref="more" class="more" @click="change()">
                          <span class="more_text">更多</span>
                          <span class="caret" v-bind:style="{transform: 'rotate('+ angle1 +'deg)'}"/>
                        </div>
                        <div v-show="show" class="dropdown">
                          <div v-if="i >= top_max && o.table_name !== 'benefits_mall' && o.table_name !== 'goods' && o.table_name !== 'cart' && o.table_name !== 'order'" class="item" v-for="(o,i) in nav_top">
                            <router-link :to="o.path" class="nav_a_inline">{{o.page_title}}</router-link>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>

                  <div ref="search" class="search-box">
                    <input class="search-txt" v-model.trim="search_val" type="text" placeholder="输入关键词">
                    <div class="search-btn" @click="submit_search">
                      <svg viewBox="0 0 16 16" width="1em" height="1em"
                           focusable="false" role="img" aria-label="search"
                           xmlns="http://www.w3.org/2000/svg" fill="currentColor"
                           class="bi-search b-icon bi">
                        <g>
                          <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"></path>
                        </g>
                      </svg>
                    </div>
                  </div>

                  <div class="user" v-if="!user.user_id">
                    <router-link class="ml" :to="o.url" v-for="(o, i) in not_login_dropdown" :key="i">
                      {{ o.name }}
                    </router-link>
                  </div>
                  <div ref="my" v-else class="user">
                    <el-badge :value="msgSum" :hidden="msgSum!=0?false:true" :max="99" class="" style="margin-right: 30px;" v-if="messageInformListAll.length > 0">
                      <i class="el-icon-bell" @click="drawer = true" style="font-size: 24px;font-weight: 700;"></i>
                    </el-badge>
                    <div ref="own" class="own" @click="my()">
                      <div class="user_pr">
                        <div class="img_box">
                          <img class="user_img" style="width: 40px;" :src="$fullUrl(user_avatar)" alt="">
                        </div>
                        <div class="own_text">{{ user_nickname }}    <span class="caret" v-bind:style="{transform: 'rotate('+ angle2 +'deg)'}"/></div>
                      </div>
                    </div>
                    <div v-show="my_show" class="dropdown">
                      <div class="my_item" v-for="(o,i) in my_nav">
                        <router-link :to="o.url">{{o.name}}</router-link>
                      </div>
                      <div class="my_item" v-if="my_home_page_auth">
                        <router-link :to="'/user/my_home_page?follower_id=' + user.user_id">我的主页</router-link>
                      </div>
                      <div class="my_item" @click="sign_out()">
                        <router-link to="/">退出</router-link>
                      </div>
                    </div>
                  </div>

                </div>

                <div ref="mini" class="mini_nav" @click="open_mini()">
                  <div ref="mini" class="mini">
                    <span class="mini_text">菜单</span>
                    <span class="caret" v-bind:style="{transform: 'rotate('+ angle3 +'deg)'}"/>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>
    <el-drawer
      title="通知中心"
      :size="400"
      :visible.sync="drawer"
      :modal="false">
      <div style="padding: 0 20px">
        <div style="padding-top: 5px">
          <el-badge v-for="(item,index) in messageTypeList" :key="index" :is-dot="isRead(item)" class="" style="margin-right: 10px;">
            <el-button size="mini" @click="handleClick(item)">{{item}}</el-button>
          </el-badge>
        </div>
        <div style="display: flex;justify-content: flex-end;">
          <el-button type="text" @click="readAll">全部已读</el-button>
          <el-button type="text" @click="clearAll">清除</el-button>
        </div>
        <div style="height: 80vh;overflow: auto;padding: 10px">
          <div v-for="item in messageInformList" :key="item.message_inform_id" @click="setState(item)" style="margin-bottom: 10px;">
            <el-badge :is-dot="item.state==1?true : false" class="item">
              <span style="font-size: 14px;font-weight: 700;">{{item.title}}</span>
            </el-badge>
            <span style="font-size: 14px;color: #999;white-space: pre-line;">{{item.content}}</span>
            <div style="font-size: 14px;color: #999;">{{ $toTime( item.create_time,"yyyy-MM-dd hh:mm:ss") }}</div>
          </div>
        </div>
      </div>
    </el-drawer>
  </div>

</template>

<script>

  import mixin from "@/mixins/component.js";

  const OFFSET_HEIGHT = 60;
  export default {

    mixins: [mixin],

    data() {
      return {
              drawer: false,
        messageType: "通知",
        messageInformList: [],
        messageInformListAll: [],
        messageTypeList: [],
        msgList: [],
        msgSum: 0,
        getMessageInformListTimer: null,
              top_max: 15,
        angle1: 0,
        angle2: 0,
        angle3: 0,
        visible: true,
        show: false,
        my_show: false,
        nav_top: [],
        my_cart:[
          {
            name: "我的购物车",
            url: "/cart/list",
          },
          {
            name: "我的订单",
            url: "/order/list",
          },
        ],
        my_nav: [],
        not_login_dropdown: [{
          name: "登录",
          url: "/account/login",
        },
        {
          name: "注册",
          url: "/account/register",
        },
        ],
        showInput: false,
        search_val: "",
        logo: "",

        user_nickname:'',
        user_avatar:'',
        my_home_page_auth_list: [
          "forum",
          "community_post",
        ],
      };
    },
    computed: {
      my_home_page_auth() {
        return this.my_home_page_auth_list.some(item =>
          this.$check_action('/' + item + '/list', 'get')
        );
      }
    },
    updated(){
      this.up_gd()
    },

    methods: {
        async getMessageInformList() {
        if(this.user.user_group == '管理员') {
          let list = await this.$get("~/api/message_inform/get_list",{type: '消息'})
          this.msgList = list.result.list
        }
        let listAll = await this.$get("~/api/message_inform/get_list?user_id=" + this.user.user_id + "&like=0")
        this.messageInformListAll = [...listAll.result.list,...this.msgList]
        this.msgSum = 0
        this.messageInformListAll.forEach(item => {
          if(item.state == 1) {
            this.msgSum++
          }
        })
        let arr = this.messageInformListAll.map(item => {
          return item.type
        })
        this.messageTypeList = [...new Set(arr)]

        let list = await this.$get("~/api/message_inform/get_list?user_id=" + this.user.user_id + "&like=0",{type: this.messageType})
        if(this.messageType == '消息') {
          this.messageInformList = this.msgList
        }else {
          this.messageInformList = list.result.list
        }
        this.handleClick(this.messageTypeList[0])
      },

      async handleClick(type) {
        this.messageType = type
        if(type == '消息') {
          this.messageInformList = this.msgList
          return
        }
        let res = await this.$get("~/api/message_inform/get_list?user_id=" + this.user.user_id + "&like=0", {
          type,
        })
        this.messageInformList = res.result.list
      },

      isRead(type) {
        let state = false
        let list = this.messageInformListAll.filter(item => {
          return item.type == type
        })
        if(list.length == 0) {
          state = false
          return state
        }
        list.forEach(item => {
          if(item.state == 1) {
            state = true
          }
        });
        return state
      },

      readAll() {
        this.messageInformList.forEach(async item => {
          await this.$post('~/api/message_inform/set?message_inform_id=' + item.message_inform_id,{state: 0})
        })
        this.getMessageInformList()
      },

      clearAll() {
        this.messageInformList.forEach(async item => {
          await this.$get('~/api/message_inform/del?message_inform_id=' + item.message_inform_id)
        })
        this.getMessageInformList()
      },

      async setState(item) {
        await this.$post('~/api/message_inform/set?message_inform_id=' + item.message_inform_id,{state: 0})
        this.getMessageInformList()
      },
        up_gd(){
        if (this.$store.state.user){
          let avatar = this.$store.state.user.avatar
          this.user_avatar = avatar
          let u_nickname = this.$store.state.user.nickname
          this.user_nickname = u_nickname
        }
      },

      async get_user_GD(){
       let sd = await this.$get("~/api/user/get_list?")

        let userD = sd.result.list

        let userG = this.$store.state.user.user_group

        for (let i = 0; i < userD.length; i++) {
          const dara = userD[i];

          if (dara.user_group === userG) {
           sessionStorage.setItem('avatar',dara.avatar)
            sessionStorage.setItem('nickname',dara.nickname)
            return
          }
        }

      },


      to_admin() {
        this.$router.push("/user_center/index");
      },

      // 获取导航栏
      async get_nav_top() {
        var auth = this.$store.state.web.auth;

        if (auth.length > 0) {
          var arr = [];
          for (var i = 0; i < auth.length; i++) {
            var o = auth[i];
            if (o["position"] == "top") {
              arr.push(o);
            }
          }
          this.nav_top = arr;
        } else {
          var user_group = this.$store.state.user.user_group || $.db.get("user_group") || "游客";
          var res = await this.$get("~/api/auth/get_list?like=0", {
            user_group,
            "get": 1,
            "position": "top",
            "page": ""
          });
          if (res.result && res.result.list) {
            this.nav_top = res.result.list;
          }
        }
      },

      sign_out() {
        this.$store.commit("sign_out");
        this.$get("~/api/user/quit?", {}, (res) => {
          console.log(res);
        })
        sessionStorage.removeItem('nickname');
        sessionStorage.removeItem('avatar');
        sessionStorage.removeItem('user_id');
        location.reload();
      },

      submit_search() {
        if (this.search_val.trim() === '') {
          return;
        }
        this.$router.push("/search?word=" + this.search_val);
      },

      change() {
        var _this = this;

        _this.show = !_this.show;
        var angle = _this.angle1;
        angle = angle + 180;
        if (angle === 360) {
          _this.angle1 = 0;
        } else {
          _this.angle1 = angle;
        }
      },

      my() {
        var _this = this;
        if (_this.angle3 === 180) {
          _this.$refs.nav_target.style.display = 'none';
          _this.$refs.search.style.display = 'none';
          _this.angle3 = 0;
        }
        _this.my_show = !_this.my_show;
        var angle = _this.angle2;
        angle = angle + 180;
        if (angle === 360) {
          _this.angle2 = 0
        } else {
          _this.angle2 = angle;
        }
      },

      open_mini() {
        var _this = this;
        if (_this.my_show) {
          _this.my_show = false;
        }
        var angle = _this.angle3;
        angle = angle + 180;
        if (angle === 360) {
          _this.$refs.nav_target.style.display = 'none';
          _this.$refs.search.style.display = 'none';
          _this.angle3 = 0;
        } else {
          _this.$refs.nav_target.style.display = 'flex';
          _this.$refs.search.style.display = 'flex';
          _this.angle3 = angle;
        }
      },

      // 滚动隐藏
      handleScroll() {
        const offsetTop = window.pageYOffset || document.documentElement.scrollTop;
        this.visible = offsetTop < OFFSET_HEIGHT;
      },

      keep(width) {
        var _this = this;
        var display = _this.$refs.nav_target.style.display;
        if (width >= 960 && display === 'none') {
          _this.$refs.nav_target.style.display = 'flex';
          this.$refs.search.style.display = 'flex';
        }
      },
      isInNavTop(table_name) {
        return this.nav_top.some(item => item.table_name === table_name);
      },
      getTablePath(table_name) {
        const matchedItem = this.nav_top.find(item => item.table_name === table_name);
        return matchedItem ? matchedItem.path : null;
      },
      getPageTitle(table_name) {
        const matchedItem = this.nav_top.find(item => item.table_name === table_name);
        return matchedItem ? matchedItem.page_title : null;
      },
          },

    created() {
      this.get_nav_top();
      this.logo = document.logo
      if(!this.user.user_id) {
        this.$get_auth('游客')
      }
    },

    mounted() {
        this.get_user_GD()
      this.getMessageInformListTimer && clearTimeout(this.getMessageInformListTimer)
    this.getMessageInformListTimer = setTimeout(() => {
      this.getMessageInformList()
    },500)
  
      window.onresize = () => {
        return (() => {
          this.keep(document.body.clientWidth);
        })();
      };
      window.addEventListener('scroll', this.handleScroll);
      document.addEventListener('mouseup', (e) => {
        const _this = this;
        let tree = _this.$refs.more;
        let my = _this.$refs.my;
        if (tree) {
          if (!tree.contains(e.target)) {
            _this.show = false;
            _this.angle1 = 0;
          }
        }
        if (my) {
          if (!my.contains(e.target)) {
            _this.my_show = false;
            _this.angle2 = 0;
          }
        }
      });
    },

    destroyed() {
      window.removeEventListener('scroll', this.handleScroll);
    },

  };

</script>

<style scoped="scoped">
  /* 下拉菜单样式 */
  .nav_li_inline >>> .el-dropdown-menu {
    padding: 0;
  }

  .nav_li_inline >>> .el-dropdown-menu .dro {
    display: flex;
    flex-direction: column;
    background: #fff;
  }

  .nav_li_inline >>> .el-dropdown-menu .dro .dro_li {
    float: none;
    display: flex;
    align-items: center;
    padding: 0;
    text-align: left;
  }

  .nav_li_inline >>> .el-dropdown-menu .dro .dro_li a {
    flex: 1;
    display: block;
    padding: 0 15px;
    white-space: nowrap;
    width: 100%;
    height: 40px;
    font-size: 14px;
    line-height: 40px;
    color: #333;
  }

  .nav_li_inline >>> .el-dropdown-menu .dro .dro_li a:hover {
    background-color: #f5f5f5;
    color: #4a90e2;
  }

  .header_warp {
    background-color: #4a90e2;
    height: 4rem !important;
    color: white;
    font-weight: 600;
    box-shadow: 0 0.1rem 0.3rem rgba(0, 0, 0, 0.15);
  }

  .my_header {
    display: block;
    height: 4rem;
  }

  .my_header .active {
    background-color: transparent;
  }

  .conton-top {
    display: flex;
    align-items: center;
    height: 4rem;
  }

  .logo {
    height: 4rem;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }

  .logo-icon {
    height: 2rem;
    width: auto;
  }

  .logo-text {
    font-size: 1.1rem;
    font-weight: 600;
    white-space: nowrap;
  }

  /* 内联导航 - 关键修改 */
  .nav_inline {
    flex: 1;
    display: flex;
    align-items: center;
    overflow: hidden;
    margin: 0 10px;
  }

  .nav_ul_inline {
    display: flex;
    align-items: center;
    list-style: none;
    margin: 0;
    padding: 0;
    flex-wrap: nowrap;
  }

  .nav_li_inline {
    flex-shrink: 0;
  }

  .nav_a_inline {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 4rem;
    padding: 0 12px;
    color: rgba(255,255,255,0.85);
    text-decoration: none;
    font-size: 0.9rem;
    white-space: nowrap;
    transition: color 0.2s, background-color 0.2s;
  }

  .nav_a_inline:hover {
    color: #fff;
    background-color: rgba(255,255,255,0.1);
  }

  .nav_li_inline.active .nav_a_inline {
    color: #fff;
    border-bottom: 2px solid #fff;
  }

  .caret {
    margin-left: 0.5rem;
    display: inline-block;
    width: 0;
    height: 0;
    vertical-align: middle;
    border-top: 4px dashed;
    border-right: 4px solid transparent;
    border-left: 4px solid transparent;
    transition: transform 0.2s;
  }

  .fade-enter-active,
  .fade-leave-active {
    transition: all 0.5s;
  }

  .fade-enter,
  .fade-leave-to {
    transform: translateY(-60px);
  }

  .more {
    height: 4rem;
    display: flex;
    align-items: center;
    padding: 0 12px;
    cursor: pointer;
    color: rgba(255,255,255,0.85);
    font-size: 0.9rem;
  }

  .more:hover {
    color: #fff;
  }

  .dropdown {
    position: absolute;
    top: 4rem;
    left: 0;
    height: auto;
    background-color: white;
    width: 8rem;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.15);
    display: flex;
    border-radius: 0.3rem;
    flex-direction: column;
    font-size: 0.8rem;
    z-index: 100;
  }

  .dropdown .my_item a {
    color: #000 !important;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 3rem;
  }

  .dropdown .my_item a:hover {
    border-radius: 0.3rem;
    color: #fff !important;
  }

  .dropdown .my_item div {
    color: #000 !important;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 3rem;
    cursor: pointer;
  }

  .dropdown .my_item div:hover {
    border-radius: 0.3rem;
    color: #fff !important;
  }

  .dropdown .my_item:hover {
    background-color: #4a90e2;
  }

  .dropdown .item a {
    color: #000 !important;
    margin: auto;
    height: 3rem;
    width: 100%;
  }

  .dropdown .item a:hover {
    border-radius: 0.3rem;
    color: #fff !important;
    background-color: #4a90e2;
  }

  .user {
    position: relative;
    height: 4rem;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
    margin-left: auto;
    margin-right: 0.5rem;
  }

  .own:hover {
    color: #909399;
    cursor: pointer;
  }

  .search-box {
    height: 4rem;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    flex-shrink: 0;
  }

  .search_pic {
    width: 1rem;
    height: 1rem;
  }

  .user_pr {
    display: flex;
}

.img_box {
    width: 50px;
    height: 50px;
}

img.user_img {
    width: 100%;
    object-fit: contain;
}

span.own_text {
    display: block;
    text-align: center;
    line-height: 50px;
    padding-left: 15px;
}

  .search-btn {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 2.5rem;
    height: 2.5rem;
    background: #fff;
    border: 0;
    opacity: 1;
    border-radius: 0 4px 4px 0;
    cursor: pointer;
  }

  .search-txt {
    height: 2.5rem;
    background: #FFFFFF;
    border: 1px solid #ddd;
    opacity: 1;
    border-right: none;
    border-radius: 4px 0 0 4px;
    width: 9.5rem;
  }

  .mini_nav {
    display: none;
  }

  /* 响应式 */
  @media (max-width: 1200px) {
    .search-box {
      width: 10rem;
    }

    .search-txt {
      width: 7.5rem;
    }

    .nav_a_inline {
      padding: 0 8px;
      font-size: 0.85rem;
    }
  }

  @media (max-width: 960px) {
    .nav_inline {
      position: absolute;
      top: 4rem;
      left: 0;
      right: 0;
      background-color: #fff;
      display: none;
      flex-direction: column;
      margin: 0;
      padding: 1rem 0;
      box-shadow: 0 0.3rem 0.5rem rgba(0,0,0,0.1);
      z-index: 99;
    }

    .nav_inline.show {
      display: flex;
    }

    .nav_ul_inline {
      flex-direction: column;
      width: 100%;
    }

    .nav_a_inline {
      height: 3rem;
      color: #333;
      justify-content: flex-start;
      padding: 0 1.5rem;
    }

    .nav_a_inline:hover {
      color: #4a90e2;
      background-color: #f5f5f5;
    }

    .nav_li_inline.active .nav_a_inline {
      color: #4a90e2;
      border-bottom: none;
      border-left: 3px solid #4a90e2;
    }

    .dropdown {
      position: static;
      width: 100%;
      box-shadow: none;
    }

    .search-box {
      position: absolute;
      top: 4rem;
      right: 4rem;
      display: none;
    }

    .search-txt {
      width: 8rem;
    }

    .mini_nav {
      position: absolute;
      right: 0.5rem;
      width: 3rem;
      height: 4rem;
      display: flex;
      justify-content: center;
      align-items: center;
      cursor: pointer;
      color: rgba(255,255,255,0.85);
    }

    .mini_nav:hover {
      color: #fff;
    }

    .user {
      position: absolute;
      right: 4rem;
    }

    .dropdown {
      left: -3rem;
      width: 8rem;
    }

    .user .dropdown {
      left: -4rem;
    }
  }

</style>
