<template>
  <b-carousel
    id="carousel"
    v-model="slide"
    :interval="4000"
    controls
    indicators
    background="#ababab"
    style="text-shadow: 1px 1px 2px #333"
    @sliding-start="onSlideStart"
    @sliding-end="onSlideEnd"
  >
    <b-carousel-slide
      v-for="(o, i) in list"
      :key="i"
    >
      <template #img>
        <a v-if="o[vm.url]" target="_blank" :href="o[vm.url]">
          <div class="swiper-imgs" :style="{backgroundImage: 'url(' + $fullUrl(o[vm.img]) + ')'}"></div>
        </a>
        <div v-else class="swiper-imgs" :style="{backgroundImage: 'url(' + $fullUrl(o[vm.img]) + ')'}"></div>
        <!-- <img
          class="d-block w-100"
          style="max-height:300px"
          :src="$fullUrl(fullImg(o[vm.img]))"
          :alt="o[vm.title]"
        /> -->
      </template>
    </b-carousel-slide>
  </b-carousel>
</template>

<script>
import mixin from "@/mixins/component.js";
export default {
  mixins: [mixin],
  props: {
    list: {
      type: Array,
      default: function () {
        return [];
      },
    },
    vm: {
      type: Object,
      default: function () {
        return {
          img: "img",
          title: "title",
          url: "url",
        };
      },
    },
  },
  data() {
    return {
      slide: 0,
      sliding: null,
    };
  },
  methods: {
    onSlideStart(slide) {
      this.sliding = true;
    },
    onSlideEnd(slide) {
      this.sliding = false;
    },
    // fullImg(img){
    //   return "/api/img/slide/"+img;
    // },
  },
};
</script>

<style scoped>
/* 轮播图容器 - 占满父容器宽度 */
:deep(.carousel) {
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
}

/* 轮播图片 - 16:9比例，cover模式不拉伸 */
:deep(.swiper-imgs) {
  width: 100%;
  height: calc(100vw * 9 / 16);
  max-height: 450px;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center center;
}

/* 轮播控件 */
:deep(.carousel-control-prev),
:deep(.carousel-control-next) {
  width: 5%;
  opacity: 0.6;
}
:deep(.carousel-control-prev:hover),
:deep(.carousel-control-next:hover) {
  opacity: 1;
}
:deep(.carousel-indicators) {
  bottom: 10px;
}
:deep(.carousel-indicators li) {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

/* 移动端适配 */
@media (max-width: 996px) {
  :deep(.swiper-imgs) {
    height: calc(100vw * 9 / 16);
    max-height: none;
  }
}
</style>
