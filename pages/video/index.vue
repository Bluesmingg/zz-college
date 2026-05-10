<template>
  <view class="video-page">
    <!-- 状态栏占位 -->
    <view class="status-bar" :style="{ height: statusBarHeight + 'px' }"></view>

    <!-- 顶部标题栏 -->
    <view class="header">
      <view class="back-btn" @click="goBack">
        <image class="back-icon" src="/static/image/返回.png" mode="aspectFit" />
      </view>
      <text class="header-title">专业视频</text>
      <view class="header-placeholder"></view>
    </view>

    <!-- 内容区域 -->
    <view class="content">
      <scroll-view class="scroll-area" scroll-y="true" show-scrollbar="false">
        <view class="content-inner">
          <!-- Tab 切换栏 -->
          <scroll-view class="tab-scroll" scroll-x="true" show-scrollbar="false" v-if="tabList.length > 0">
            <view class="tab-container">
              <view
                v-for="(tab, index) in tabList"
                :key="index"
                class="tab-item"
                :class="{ active: activeTabIndex === index }"
                @click="switchTab(index)"
              >
                <text class="tab-text">{{ tab.title }}</text>
              </view>
            </view>
          </scroll-view>

          <!-- 视频列表：当前 tab 的 children -->
          <view class="video-list" v-if="currentVideoList.length > 0">
            <view
              v-for="(video, index) in currentVideoList"
              :key="index"
              class="video-card"
              :class="{ large: index === 0 }"
              @click="handleVideoClick(video)"
            >
              <view class="video-cover">
                <image :src="video.imageUrl || '/static/image/default-video.png'" class="cover-img" mode="aspectFill" />
                <view class="play-mask">
                  <image class="play-icon" src="/static/image/播放.png" />
                </view>
              </view>
              <view class="video-title-row">
                <image class="video-icon" src="/static/image/视频.png" />
                <text class="video-title">{{ video.title }}</text>
              </view>
            </view>
          </view>
          
          <!-- 空状态 -->
          <view class="empty-state" v-else>
            <text class="empty-text">暂无视频</text>
          </view>
        </view>
      </scroll-view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      statusBarHeight: 20,
      activeTabIndex: 0,
      tabList: [], // videoList 作为 tab 数据源
      currentVideoList: [] // 当前选中 tab 的 children
    }
  },
  onLoad() {
    const systemInfo = uni.getSystemInfoSync()
    this.statusBarHeight = systemInfo.statusBarHeight || 20
    this.fetchData()
  },
  methods: {
    goBack() {
      uni.navigateBack({
        fail: () => {
          uni.switchTab({ url: '/pages/index/index' })
        }
      })
    },
    async fetchData() {
      try {
        // 获取首页接口数据中的 videoList
        const rlt = await this.$http.get('/app-api/cms/home/get_json_url', {}, {
          header: { 'tenant-id': 167 }
        })
        const jsonUrl = typeof rlt === 'string' ? rlt : rlt.url
        
        if (jsonUrl) {
          const res = await this.$http.get(jsonUrl, {}, {
            header: { 'tenant-id': 167 }
          })
          console.log('视频页面数据:', res)
          
          // videoList 结构: [{ title, imageUrl, children: [...] }]
          if (res.videoList && res.videoList.length > 0) {
            this.tabList = res.videoList
            // 默认显示第一个 tab 的 children
            this.currentVideoList = res.videoList[0].children || []
            console.log('Tab 列表:', this.tabList.length, '当前视频数:', this.currentVideoList.length)
          }
        }
      } catch (err) {
        console.error('加载失败:', err)
        uni.showToast({ title: '加载失败', icon: 'none' })
      }
    },
    switchTab(index) {
      this.activeTabIndex = index
      // 切换 tab 时更新当前视频列表
      this.currentVideoList = this.tabList[index].children || []
    },
    handleVideoClick(video) {
      // 打印完整视频对象，方便调试
      console.log('点击视频对象:', JSON.stringify(video, null, 2))
      
      // 从 content 中提取视频 URL
      let videoUrl = ''
      if (video.content && video.content.includes('<video')) {
        // 从富文本中提取视频 src
        const match = video.content.match(/src=["']([^"']+)["']/)
        if (match) videoUrl = match[1]
        console.log('从 content 提取视频URL:', videoUrl)
      }
      
      // 如果没有从 content 提取到，尝试其他字段
      if (!videoUrl) {
        videoUrl = video.videoUrl || video.cdnUrl || video.filePath || video.url || ''
        console.log('从字段提取视频URL:', videoUrl)
      }
      
      // 打印最终使用的 URL
      console.log('最终视频URL:', videoUrl)
      
      if (videoUrl) {
        uni.navigateTo({
          url: `/pages/video/player?url=${encodeURIComponent(videoUrl)}&title=${encodeURIComponent(video.title || '视频播放')}`
        })
      } else {
        console.error('视频地址无效，视频对象:', video)
        uni.showToast({ title: '视频地址无效', icon: 'none' })
      }
    }
  }
}
</script>

<style scoped>
/* 基础样式 */
.video-page {
  width: 100%;
  min-height: 100vh;
  background: #164596;
  display: flex;
  flex-direction: column;
}
.status-bar { background: #164596; }
.header {
  padding: 20rpx 32rpx 40rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.back-btn { width: 60rpx; height: 60rpx; display: flex; align-items: center; justify-content: center; }
.back-icon { width: 40rpx; height: 40rpx; }
.header-placeholder { width: 60rpx; }
.header-title {
  font-family: HarmonyOS Sans SC;
  font-weight: 500;
  font-size: 32rpx;
  color: #fff;
}

/* 内容区域：白色背景 */
.content {
  flex: 1;
  border-radius: 40rpx 40rpx 0 0;
  background: #fff;
  overflow: hidden;
}
.scroll-area { height: 100%; }
.content-inner { padding: 28rpx 32rpx 60rpx; }

/* Tab 样式：精准调整上下间距 */
.tab-scroll {
  margin-bottom: 30rpx; /* 距离下方30rpx */
}
.tab-container { display: inline-flex; gap: 40rpx; }
.tab-item { padding: 10rpx 0; position: relative; }
.tab-text { font-size: 28rpx; color: #1C56BB; font-weight: 500; white-space: nowrap; }
.tab-item.active .tab-text { font-weight: 700; }
.tab-item.active::after {
  content: ''; position: absolute; bottom: 0; left: 0;
  width: 100%; height: 4rpx; background: #1C56BB; border-radius: 2rpx;
}

/* 核心布局：统一列表，无冲突 */
.video-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 30rpx 0;
}
/* 默认小卡片：两列 */
.video-card {
  width: 48%;
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}
/* 第一个大卡片：100% 宽度 */
.video-card.large {
  width: 100% !important;
}
/* 封面高度：第一个396rpx，其余210rpx */
.video-cover {
  width: 100%;
  height: 210rpx;
  border-radius: 20rpx;
  overflow: hidden;
  position: relative;
}
.video-card.large .video-cover {
  height: 396rpx !important;
}
.cover-img { width: 100%; height: 100%; display: block; }
.play-mask {
  position: absolute; top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0,0,0,0.2); display: flex; align-items: center; justify-content: center;
}
.play-icon { width: 70rpx; height: 70rpx; }

/* 标题 + 图标 */
.video-title-row {
  display: flex;
  align-items: flex-start;
  gap: 10rpx;
}
.video-icon {
  width: 32rpx;
  height: 32rpx;
  flex-shrink: 0;
  margin-top: 2rpx;
}
/* 指定文字样式 */
.video-title {
  flex: 1;
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-weight: 400;
  font-size: 28rpx;
  color: #3D3D3D;
  line-height: 32rpx;
  word-break: break-all;
}

/* 空状态 */
.empty-state {
  width: 100%;
  height: 400rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.empty-text {
  font-size: 28rpx;
  color: #999999;
}
</style>
