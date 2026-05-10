<template>
  <view class="page">
    <!-- 1. 刘海屏/状态栏占位 (动态高度) -->
    <view class="status-bar" :style="{ height: statusBarHeight + 'px' }"></view>
    
    <!-- 顶部标题区域 -->
    <view class="header-area">
      <view class="header">
        <view class="back-btn" @click="goBack">
          <image class="back-icon" src="/static/image/返回.png" mode="aspectFit" />
        </view>
        <text class="header-title">院系专业</text>
        <view class="header-placeholder"></view>
      </view>
    </view>

    <!-- 内容区域 -->
    <view class="content">
      <!-- 全屏背景图 (覆盖刘海+底部，固定不动) -->
      <image class="bg-content" src="/static/image/bg-content.png" mode="widthFix" />

      <!-- 滚动内容 -->
      <scroll-view class="scroll-area" scroll-y="true">
        <view class="content-inner">
          <!-- 院系专业列表 -->
          <view class="college-list">
            <!-- 空状态 -->
            <view class="empty-state" v-if="collegeList.length === 0">
              <text class="empty-text">暂无数据</text>
            </view>
            <view class="college-item" v-for="(college, index) in collegeList" :key="index">
              <!-- 学院头部 (点击展开) -->
              <view class="college-header" @click="toggleExpand(index)">
                <view class="title-left">
                  <image class="title-mark" src="/static/image/标号.png" mode="aspectFit"></image>
                  <text class="college-title">{{ college.title }}</text>
                </view>
                <view class="detail-right" @click.stop="goToCollegeDetail(college, index)">
                  <text class="detail-text">详情</text>
                  <image 
                    class="expand-icon" 
                    src="/static/image/展开.png" 
                    mode="aspectFit"
                  ></image>
                </view>
              </view>

              <!-- 专业列表 -->
              <view class="major-wrap" v-show="college.isExpanded">
                <view 
                  class="major-tag" 
                  v-for="(major, majorIdx) in college.children" 
                  :key="majorIdx"
                  :class="{ active: major.isActive }"
                >
                  {{ major.title }}
                </view>
                <view class="empty-tip" v-if="!college.children || college.children.length === 0">
                  <text class="empty-text">暂无专业数据</text>
                </view>
              </view>
            </view>
          </view>
          
          <!-- 2. 底部安全区域占位 (适配iPhone小黑条) -->
          <view class="bottom-safe-area" :style="{ height: bottomSafeHeight + 'px' }"></view>
        </view>
      </scroll-view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      statusBarHeight: 0,
      bottomSafeHeight: 0, // 底部安全区域高度
      collegeList: [] // 院系列表数据
    }
  },
  onLoad() {
    // 获取系统信息，全面适配刘海屏和底部安全区
    const systemInfo = uni.getSystemInfoSync()
    
    // 1. 刘海屏/状态栏高度适配
    this.statusBarHeight = systemInfo.statusBarHeight || 20
    
    // 2. 底部安全区域适配 (如iPhone的小黑条)
    // 计算方式：屏幕总高度 - 安全区域底部坐标
    if (systemInfo.safeArea) {
      this.bottomSafeHeight = systemInfo.screenHeight - systemInfo.safeArea.bottom
    } else {
      this.bottomSafeHeight = 0
    }
    
    // 3. 加载院系列表数据
    this.loadCollegeList()
  },
  methods: {
    goBack() {
      uni.navigateBack({
        fail: () => {
          uni.switchTab({
            url: '/pages/index/index'
          })
        }
      })
    },
    toggleExpand(index) {
      this.collegeList[index].isExpanded = !this.collegeList[index].isExpanded
    },
    async loadCollegeList() {
      try {
        console.log('开始加载院系列表...')
        
        // 先获取 JSON URL
        const rlt = await this.$http.get('/app-api/cms/home/get_json_url', {})
        console.log('获取到 URL:', rlt)
        
        // 再用 URL 获取数据
        const jsonUrl = typeof rlt === 'string' ? rlt : rlt.url
        if (!jsonUrl) {
          console.error('URL 为空')
          return
        }
        
        const res = await this.$http.get(jsonUrl, {})
        console.log('首页数据:', res)
        
        // 绑定院系列表数据 (collegeList)
        // college.title = 学院名称, college.children = 专业列表
        if (res.collegeList && res.collegeList.length > 0) {
          this.collegeList = res.collegeList.map((college, index) => ({
            ...college,
            isExpanded: index === 0 // 第一个默认展开
          }))
          console.log('院系列表加载完成:', this.collegeList.length)
        }
        
      } catch (error) {
        console.error('加载院系列表失败:', error)
        uni.showToast({
          title: '加载失败',
          icon: 'none'
        })
      }
    },
    
    goToCollegeDetail(college, index) {
      console.log('点击详情:', college, index)
      // 将完整的 college 对象存储到本地，避免 URL 长度限制
      uni.setStorageSync('currentCollege', college)
      uni.navigateTo({
        url: `/pages/college/detail?id=${index}`,
        success: () => {
          console.log('跳转成功')
        },
        fail: (err) => {
          console.error('跳转失败:', err)
          uni.showToast({
            title: '页面跳转失败',
            icon: 'none'
          })
        }
      })
    }
  }
}
</script>

<style scoped>
/* --- 基础布局 (背景覆盖全屏) --- */
.page {
  width: 100%;
  min-height: 100vh;
  background: #164596;
  display: flex;
  flex-direction: column;
  /* 确保页面内容限制在安全区域内 (可选，视需求而定) */
  /* padding-bottom: constant(safe-area-inset-bottom); */
  /* padding-bottom: env(safe-area-inset-bottom); */
}

.status-bar {
  width: 100%;
  background: #164596; /* 保持顶部背景色一致 */
  flex-shrink: 0;
}

.header-area {
  background: #164596;
  flex-shrink: 0;
}

.header {
  padding: 10rpx 32rpx 28rpx; /* 稍微减小顶部padding，因为已有status-bar占位 */
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
}

.back-btn {
  width: 60rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.back-icon {
  width: 40rpx;
  height: 40rpx;
}

.header-placeholder {
  width: 60rpx;
}

.header-title {
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-weight: 500;
  font-size: 32rpx;
  color: #FFFFFF;
  line-height: 38rpx;
  text-align: center;
}

.content {
  flex: 1;
  padding-bottom: 36rpx;
  border-radius: 40rpx 40rpx 0 0;
  overflow: hidden;
  position: relative;
  background: transparent;
}

/* 背景图：绝对定位，覆盖从上到下 (包括刘海区域背景) */
.bg-content {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  object-fit: cover;
}

.scroll-area {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
}

.content-inner {
  padding: 28rpx 32rpx 0rpx; /* 移除底部固定padding，改为动态安全区域 */
}

/* --- 院系列表样式 --- */
.college-list {
  display: flex;
  flex-direction: column;
  gap: 30rpx;
}

.college-item {
  width: 100%;
  background: #FFFFFF;
  border-radius: 20rpx;
  padding: 30rpx 24rpx 30rpx 0;
  box-sizing: border-box;
  backdrop-filter: blur(10rpx);
}

.college-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
}

.title-left {
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.title-mark {
	margin-left: -12rpx;
  width: 32rpx;
  height: 32rpx;
  flex-shrink: 0;
}

.college-title {
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-weight: 700;
  font-size: 28rpx;
  color: #1C56BB;
  line-height: 32rpx;
}

.detail-right {
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.detail-text {
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-weight: 400;
  font-size: 24rpx;
  color: #767676;
  line-height: 28rpx;
  border-radius: 8rpx;
  display: inline-block;
}

.expand-icon {
  width: 24rpx;
  height: 24rpx;
  flex-shrink: 0;
  transition: transform 0.3s ease;
}

.major-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
  padding-left:24rpx;
  margin-top: 24rpx;
  padding-top: 24rpx;
  border-top: 2rpx solid rgba(128, 180, 255, 0.3);
}

.major-tag {
  padding: 8rpx 20rpx;
  background: #FFFFFF;
  border: 1rpx solid #80B4FF;
  border-radius: 30rpx;
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-weight: 400;
  font-size: 24rpx;
  color: #1C56BB;
  line-height: 28rpx;
  white-space: nowrap;
}

.major-tag.active {
  background: #D0D7E3;
  border-color: #B0B8C4;
}

.empty-tip {
  width: 100%;
  text-align: center;
  padding: 20rpx 0;
}

.empty-text {
  font-size: 24rpx;
  color: #999999;
}

/* 空状态 */
.empty-state {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 100rpx 40rpx;
  background: #FFFFFF;
  border-radius: 20rpx;
  min-height: 300rpx;
}

.empty-state .empty-text {
  font-size: 28rpx;
  color: #999999;
}

/* 底部安全区域占位视图 */
.bottom-safe-area {
  width: 100%;
  flex-shrink: 0;
}
</style>