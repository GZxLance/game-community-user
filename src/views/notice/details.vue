<template>
  <div class="page_notice" id="notice_list">
    <div class="warp">
      <div class="container">
        <div class="row">
          <div class="col-12">
            <!-- 自定义公告详情容器 -->
            <div class="ndc-wrapper">
              <div class="ndc-header">
                <span class="ndc-badge">公告</span>
              </div>
              
              <div class="ndc-body">
                <h1 class="ndc-title">{{ obj.title }}</h1>
                <div class="ndc-meta">
                  <span class="ndc-time">发布时间：{{ $toTime(obj.create_time, "yyyy-MM-dd hh:mm:ss") }}</span>
                </div>
                
                <div class="ndc-content" v-html="obj.content"></div>
              </div>
              
              <div class="ndc-footer">
                <button class="ndc-back-btn" @click="$router.back()">
                  返回列表
                </button>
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
      url_get_obj: "~/api/notice/get_obj?",
      field: "notice_id",
      query: {
        notice_id: 0,
      },
      obj: {},
    };
  },
  methods: {
    get_obj_after(json) {
      console.log(JSON.stringify(json));
    },
  },
};
</script>

<style scoped>
/* 重置，避免全局样式影响 */
.ndc-wrapper * {
  box-sizing: border-box;
}

/* 主容器 */
.ndc-wrapper {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
}

/* 头部 */
.ndc-header {
  padding: 20px;
  background: linear-gradient(135deg, #4a90e2, #5c9fe8);
}

.ndc-badge {
  display: inline-block;
  padding: 6px 16px;
  background: rgba(255,255,255,0.2);
  color: #fff;
  border-radius: 4px;
  font-size: 14px;
}

/* 主体内容 */
.ndc-body {
  padding: 30px;
}

.ndc-title {
  font-size: 22px;
  font-weight: 600;
  color: #1a1a1a;
  margin: 0 0 16px 0;
  line-height: 1.5;
  text-align: center;
}

.ndc-meta {
  text-align: center;
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px dashed #e0e0e0;
}

.ndc-time {
  font-size: 13px;
  color: #999;
}

/* 内容区域 - 浅蓝色背景 */
.ndc-content {
  background: linear-gradient(180deg, #f5f9ff 0%, #edf4fc 100%);
  padding: 24px 28px;
  border-radius: 6px;
  border: 1px solid #d0e2f7;
  min-height: 200px;
  color: #444;
  line-height: 1.9;
  font-size: 15px;
}

.ndc-content /deep/ p {
  margin-bottom: 16px;
}

.ndc-content /deep/ p:last-child {
  margin-bottom: 0;
}

.ndc-content /deep/ img {
  max-width: 100%;
  height: auto;
  border-radius: 4px;
}

/* 底部 */
.ndc-footer {
  padding: 20px;
  display: flex;
  justify-content: center;
  border-top: 1px solid #eee;
  background: #fafafa;
}

.ndc-back-btn {
  padding: 10px 32px;
  background: #4a90e2;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.2s;
}

.ndc-back-btn:hover {
  background: #3a7fd5;
}

.ndc-back-btn:active {
  background: #2a6fc5;
}

@media (max-width: 576px) {
  .ndc-header {
    padding: 16px;
  }
  
  .ndc-body {
    padding: 20px;
  }
  
  .ndc-title {
    font-size: 18px;
  }
  
  .ndc-content {
    padding: 18px 20px;
    font-size: 14px;
  }
  
  .ndc-footer {
    padding: 16px;
  }
}
</style>
