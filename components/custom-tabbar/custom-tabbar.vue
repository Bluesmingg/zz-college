<template>
  <view class="custom-tabbar">
    <view 
      class="tab-item"
      :class="{ 'side-item': index === 0 || index === 3 }"
      v-for="(item, index) in tabList"
      :key="index"
      @click="switchTab(index, item.pagePath)"
    >
      <image 
        class="tab-icon"
        :src="current === index ? item.selectedIconPath : item.iconPath"
        mode="aspectFit"
      />
      <text 
        class="tab-text"
        :class="{ active: current === index }"
      >{{ item.text }}</text>
    </view>
  </view>
</template>

<script>
export default {
  name: 'CustomTabbar',
  props: {
    current: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      tabList: [
        {
          pagePath: '/pages/index/index',
          iconPath: '/static/image/home.png',
          selectedIconPath: '/static/image/home-select.png',
          text: '首页'
        },
        {
          pagePath: '/pages/school/info',
          iconPath: '/static/image/major.png',
          selectedIconPath: '/static/image/major-select.png',
          text: '走进南院'
        },
        {
          pagePath: '/pages/admission-query/index',
          iconPath: '/static/image/status.png',
          selectedIconPath: '/static/image/status-select.png',
          text: '录取查询'
        },
        {
          pagePath: '/pages/contact/index',
          iconPath: '/static/image/mine.png',
          selectedIconPath: '/static/image/mine-select.png',
          text: '联系我们'
        }
      ]
    }
  },
  methods: {
    switchTab(index, path) {
      if (this.current === index) return
      uni.switchTab({
        url: path,
        fail: (err) => {
          console.error('切换tab失败:', err)
        }
      })
    }
  }
}
</script>

<style scoped>
.custom-tabbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: calc(120rpx + env(safe-area-inset-bottom));
  background: #ffffff;
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding-bottom: env(safe-area-inset-bottom);
  z-index: 9999;
}

.tab-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  height: 120rpx;
  padding-top: 16rpx;
}

.side-item {
  background-color: #ffffff;
}

.tab-icon {
  width: 56rpx;
  height: 56rpx;
  margin-bottom: 8rpx; /* 文字距离图片间距4px = 8rpx */
}

.tab-text {
  font-size: 24rpx; /* 12px = 24rpx */
  line-height: 28rpx; /* 14px = 28rpx */
  color: #8E8D8D;
  font-weight: 400;
  font-family: 'HarmonyOS Sans SC-Regular', 'HarmonyOS Sans SC', sans-serif;
}

.tab-text.active {
  color: #262525;
  font-weight: 600;
}
</style>
