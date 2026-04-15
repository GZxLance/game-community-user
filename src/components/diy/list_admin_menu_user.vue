<template>
  <div class="list_menu diy_menu">
    <router-link
            to="/user_center/index"
            class="menu_item"
            :class="{ selected: this.$route.path=== '/user_center/index'}"
     >
      <span class="left_span">个人首页</span>
      <span class="right_span"><b-icon icon="house-fill"></b-icon></span>
    </router-link>
          <router-link
          to="/regular_user/table"
          class="menu_item"
          :class="{ selected: this.$route.path=== '/regular_user/table'}"
          v-if="$check_action('/regular_user/table','get')">
        <span class="left_span">{{ $page_title("/regular_user/table") || "普通用户" }}</span>
        <span class="right_span"><b-icon icon="house-fill"></b-icon></span>
      </router-link>
              <router-link
          to="/audit_user/table"
          class="menu_item"
          :class="{ selected: this.$route.path=== '/audit_user/table'}"
          v-if="$check_action('/audit_user/table','get')">
        <span class="left_span">{{ $page_title("/audit_user/table") || "审核用户" }}</span>
        <span class="right_span"><b-icon icon="house-fill"></b-icon></span>
      </router-link>
              <router-link
          to="/community_post/table"
          class="menu_item"
          :class="{ selected: this.$route.path=== '/community_post/table'}"
          v-if="$check_action('/community_post/table','get')">
        <span class="left_span">{{ $page_title("/community_post/table") || "社区帖子" }}</span>
        <span class="right_span"><b-icon icon="house-fill"></b-icon></span>
      </router-link>
              <router-link
          to="/post_categories/table"
          class="menu_item"
          :class="{ selected: this.$route.path=== '/post_categories/table'}"
          v-if="$check_action('/post_categories/table','get')">
        <span class="left_span">{{ $page_title("/post_categories/table") || "帖子分类" }}</span>
        <span class="right_span"><b-icon icon="house-fill"></b-icon></span>
      </router-link>
              <router-link
          to="/topic_information/table"
          class="menu_item"
          :class="{ selected: this.$route.path=== '/topic_information/table'}"
          v-if="$check_action('/topic_information/table','get')">
        <span class="left_span">{{ $page_title("/topic_information/table") || "话题信息" }}</span>
        <span class="right_span"><b-icon icon="house-fill"></b-icon></span>
      </router-link>
              <router-link
          to="/game_encyclopedia/table"
          class="menu_item"
          :class="{ selected: this.$route.path=== '/game_encyclopedia/table'}"
          v-if="$check_action('/game_encyclopedia/table','get')">
        <span class="left_span">{{ $page_title("/game_encyclopedia/table") || "游戏百科" }}</span>
        <span class="right_span"><b-icon icon="house-fill"></b-icon></span>
      </router-link>
              <router-link
          to="/game_categories/table"
          class="menu_item"
          :class="{ selected: this.$route.path=== '/game_categories/table'}"
          v-if="$check_action('/game_categories/table','get')">
        <span class="left_span">{{ $page_title("/game_categories/table") || "游戏分类" }}</span>
        <span class="right_span"><b-icon icon="house-fill"></b-icon></span>
      </router-link>
                  <router-link
          to="/benefits_mall/table"
          class="menu_item"
          :class="{ selected: this.$route.path=== '/benefits_mall/table'}"
          v-if="$check_action('/benefits_mall/table','get')">
        <span class="left_span">{{ $page_title("/benefits_mall/table") || "福利商城" }}</span>
        <span class="right_span"><b-icon icon="house-fill"></b-icon></span>
      </router-link>
              <router-link
          to="/redemption_history/table"
          class="menu_item"
          :class="{ selected: this.$route.path=== '/redemption_history/table'}"
          v-if="$check_action('/redemption_history/table','get')">
        <span class="left_span">{{ $page_title("/redemption_history/table") || "兑换记录" }}</span>
        <span class="right_span"><b-icon icon="house-fill"></b-icon></span>
      </router-link>
              <router-link
          to="/report_and_feedback/table"
          class="menu_item"
          :class="{ selected: this.$route.path=== '/report_and_feedback/table'}"
          v-if="$check_action('/report_and_feedback/table','get')">
        <span class="left_span">{{ $page_title("/report_and_feedback/table") || "举报反馈" }}</span>
        <span class="right_span"><b-icon icon="house-fill"></b-icon></span>
      </router-link>
              <router-link
          to="/check_in_record/table"
          class="menu_item"
          :class="{ selected: this.$route.path=== '/check_in_record/table'}"
          v-if="$check_action('/check_in_record/table','get')">
        <span class="left_span">{{ $page_title("/check_in_record/table") || "签到记录" }}</span>
        <span class="right_span"><b-icon icon="house-fill"></b-icon></span>
      </router-link>
              <router-link
          to="/certification_application/table"
          class="menu_item"
          :class="{ selected: this.$route.path=== '/certification_application/table'}"
          v-if="$check_action('/certification_application/table','get')">
        <span class="left_span">{{ $page_title("/certification_application/table") || "认证申请" }}</span>
        <span class="right_span"><b-icon icon="house-fill"></b-icon></span>
      </router-link>
              <router-link
              to="/user/collect"
              class="menu_item"
              :class="{ selected: this.$route.path=== '/user/collect'}"
              v-if="$check_action('/collect/list','get')">
        <span class="left_span">{{$page_title("/collect/list") || "收藏记录"}}</span>
        <span class="right_span"><b-icon icon="house-fill"></b-icon></span>
  </router-link>
  <router-link
      to="/user/praise"
      class="menu_item"
      :class="{ selected: this.$route.path === '/user/praise' }" 
      v-if="$check_action('/praise/list','get')">
      <span class="left_span">{{$page_title("/praise/list") || "点赞记录"}}</span>
      <span class="right_span"><b-icon icon="house-fill"></b-icon></span>
    </router-link>
	<router-link
	            to="/comment/table"
	            class="menu_item"
	            :class="{ selected: this.$route.path=== '/comment/table'}"
	            v-if="$check_action('/comment/table','get')">
	      <span class="left_span">{{$page_title("/comment/table") || "评论管理"}}</span>
	      <span class="right_span"><b-icon icon="house-fill"></b-icon></span>
	</router-link>
  </div>
</template>

<script>
import mixin from "@/mixins/page.js";
export default {
  mixins: [mixin],
  data() {
    return {
    };
  },
  mounted() {
  },
  methods: {
  },

  components: {
  },
};
</script>

<style scoped>
.list_menu {
  flex: 0 0 25%;
  border-bottom: 1px solid #eee;
}
.menu_item {
  display: flex;
  justify-content: space-between;
  padding: 15px 20px;
  border: 1px solid #eee;
  border-bottom: none;
  background-color: #fff;
}
.menu_item.selected {
  background-color: #000;
}
.menu_item.selected span {
  color: #fff ;
}
.content {
  flex: 0 0 74%;
}
</style>
