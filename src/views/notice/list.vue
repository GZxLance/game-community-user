<template>
  <div class="page_notice" id="notice_list">
    <div class="warp">
      <div class="container">
        <div class="row">
          <div class="col-12">
            <!-- 自定义公告容器 -->
            <div class="ntc-wrapper">
              <div class="ntc-header">
                <span class="ntc-title">{{$page_title("/notice/list") || "公告列表"}}</span>
              </div>
              
              <div class="ntc-body">
                <router-link
                  class="ntc-item"
                  v-for="(o, i) in list"
                  :key="i"
                  :to="'/notice/details?' + 'notice_id' + '=' + o.notice_id"
                >
                  <div class="ntc-item-date">
                    <span class="ntc-date">{{ o.create_time | formatDate }}</span>
                  </div>
                  <div class="ntc-item-content">
                    <h3 class="ntc-item-title">{{ o.title }}</h3>
                    <p class="ntc-item-desc ellipsis_2">点击查看详情</p>
                  </div>
                  <div class="ntc-item-arrow">›</div>
                </router-link>
              </div>
              
              <div class="ntc-footer">
                <b-pagination
                  v-model="query.page"
                  :total-rows="count"
                  :per-page="query.size"
                  @change="goToPage"
                />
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
  data() {
    return {
      url_get_list: "~/api/notice/get_list",
      list: [],
      query: {
        title: "",
        page: 1,
        size: 10,
      },
      count_pages: 1,
    };
  },
  methods: {
    get_list_after(json) {
      this.count_pages = Math.ceil(json.result.count / this.query.size);
    },
    goToPage(v){
      this.query.page = v;
      this.goToNew(v)
    }
  },
};
</script>

<style scoped>
/* 重置，避免全局样式影响 */
.ntc-wrapper * {
  box-sizing: border-box;
}

.ntc-wrapper {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
}

/* 头部 */
.ntc-header {
  padding: 16px 20px;
  border-bottom: 1px solid #eee;
  background: #fafafa;
}

.ntc-title {
  font-size: 18px;
  font-weight: 600;
  color: #1a1a1a;
  padding-left: 12px;
  border-left: 4px solid #4a90e2;
}

/* 列表区域 */
.ntc-body {
  padding: 10px 0;
}

/* 单个公告项 */
.ntc-item {
  display: flex;
  align-items: center;
  padding: 16px 20px;
  text-decoration: none;
  border-bottom: 1px solid #f0f0f0;
  transition: background 0.2s;
}

.ntc-item:last-child {
  border-bottom: none;
}

.ntc-item:hover {
  background: #f8fbff;
}

.ntc-item:active {
  background: #e3f2fd;
}

/* 日期区域 */
.ntc-item-date {
  min-width: 80px;
  padding-right: 16px;
  border-right: 1px solid #e0e0e0;
  margin-right: 16px;
}

.ntc-date {
  font-size: 13px;
  color: #4a90e2;
  font-weight: 500;
}

/* 内容区域 */
.ntc-item-content {
  flex: 1;
  min-width: 0;
}

.ntc-item-title {
  font-size: 15px;
  font-weight: 500;
  color: #333;
  margin: 0 0 6px 0;
  line-height: 1.4;
}

.ntc-item-desc {
  font-size: 12px;
  color: #999;
  margin: 0;
}

/* 文字省略 */
.ellipsis_2 {
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  line-clamp: 1;
  -webkit-box-orient: vertical;
}

/* 箭头 */
.ntc-item-arrow {
  font-size: 20px;
  color: #ccc;
  margin-left: 12px;
  transition: color 0.2s, transform 0.2s;
}

.ntc-item:hover .ntc-item-arrow {
  color: #4a90e2;
  transform: translateX(3px);
}

/* 分页 */
.ntc-footer {
  padding: 16px 20px;
  display: flex;
  justify-content: center;
  border-top: 1px solid #eee;
  background: #fafafa;
}

@media (max-width: 576px) {
  .ntc-item-date {
    min-width: 50px;
    padding-right: 12px;
    margin-right: 12px;
  }
  
  .ntc-day {
    font-size: 20px;
  }
  
  .ntc-item {
    padding: 14px 16px;
  }
  
  .ntc-header,
  .ntc-footer {
    padding: 12px 16px;
  }
}
</style>
