<template>
  <view class="page">
    <!-- 状态栏占位 -->
    <view class="status-bar" :style="{ height: statusBarHeight + 'px' }"></view>
    
    <!-- 顶部导航 -->
    <view class="header-area">
      <view class="header">
        <view class="back-btn" @click="goBack">
          <image class="back-icon" src="/static/image/返回.png" mode="aspectFit" />
        </view>
        <text class="header-title">学院概况</text>
        <view class="header-placeholder"></view>
      </view>
    </view>

    <!-- 内容区 -->
    <view class="content">
      <!-- 背景图 -->
      <image class="bg-content" src="/static/image/contactUs/矩形 214.png" mode="aspectFill" />

      <scroll-view class="scroll-area" scroll-y="true">
        <view class="content-inner">
          <view class="college-card">
            <!-- 左上角学院标题 -->
            <view class="college-title">{{ collegeTitle }}</view>
            
            <!-- Tab -->
            <view class="tab-bar">
              <view class="tab-item" :class="{ active: activeTab === 'overview' }" @click="activeTab = 'overview'">
                <text class="tab-text">学院概况</text>
                <view class="tab-line" v-if="activeTab === 'overview'"></view>
              </view>
              <view class="tab-item" :class="{ active: activeTab === 'majors' }" @click="activeTab = 'majors'">
                <text class="tab-text">开设专业</text>
                <view class="tab-line" v-if="activeTab === 'majors'"></view>
              </view>
            </view>
            
            <!-- 学院概况 -->
            <view v-if="activeTab === 'overview'" class="tab-pane">
              <view v-if="loading" class="loading">加载中...</view>
              <view v-else-if="!overviewContent" class="empty">暂无内容</view>
              <rich-text v-else :nodes="overviewContent"></rich-text>
            </view>
            
            <!-- 开设专业 -->
            <view v-else class="tab-pane">
              <view v-if="majorList.length === 0" class="empty">暂无专业数据</view>
              <view v-else class="major-list">
                <view v-for="(major, index) in majorList" :key="index" class="major-row" @click="goToMajorDetail(major)">
                  <text class="major-title">{{ major.title }}</text>
                 <image
                   class="expand-icon" 
                   src="/static/image/展开.png" 
                   mode="aspectFit"
                 ></image>
                </view>
              </view>
            </view>
          </view>
          
          <view class="bottom-safe" :style="{ height: bottomSafeHeight + 'px' }"></view>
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
      bottomSafeHeight: 0,
      collegeTitle: '',
      collegeId: '',
      collegeParam: '',
      activeTab: 'overview',
      loading: false,
      overviewContent: '',
      majorList: []
    }
  },
  onLoad(options) {
    const systemInfo = uni.getSystemInfoSync()
    this.statusBarHeight = systemInfo.statusBarHeight || 20
    this.bottomSafeHeight = systemInfo.safeArea ? systemInfo.screenHeight - systemInfo.safeArea.bottom : 0
    
    // 优先从 storage 读取（从 pages/major/index 进入时使用）
    const college = uni.getStorageSync('currentCollege')
    console.log('从storage读取college:', college)
    
    if (college && college.title) {
      // 从 storage 读取
      this.collegeTitle = college.title
      this.majorList = college.children || []
      this.collegeParam = college.param || ''
      console.log('使用storage数据:', this.collegeTitle, this.majorList.length, this.collegeParam)
    } else {
      // 从 URL 参数读取（从首页进入时使用）
      this.collegeTitle = decodeURIComponent(options.title || '')
      try {
        this.majorList = JSON.parse(decodeURIComponent(options.children || '[]'))
      } catch (e) {
        this.majorList = []
      }
      this.collegeParam = decodeURIComponent(options.param || '')
      console.log('使用URL参数:', this.collegeTitle, this.majorList.length, this.collegeParam)
    }
    
    // 根据学院名称获取ID（备用）
    this.collegeId = this.getCollegeId(this.collegeTitle)
    
    // 加载学院概况
    this.loadOverview()
    
    // 清空storage，避免下次进入时读取到旧数据
    uni.removeStorageSync('currentCollege')
  },
  methods: {
    goBack() {
      uni.navigateBack({ fail: () => uni.switchTab({ url: '/pages/index/index' }) })
    },
    
    async loadOverview() {
      this.loading = true
      try {
        // 构建请求参数 - 使用学院自己的 param
        let param = ''
        if (this.collegeParam) {
          param = this.collegeParam
          console.log('使用学院param:', param)
        } else {
          // 备用：使用学院ID
          param = `categoryType=9&categoryId=${this.collegeId}`
          console.log('使用默认参数:', param)
        }
        
        console.log('学院概况请求参数:', param)
        
        const res = await this.$http.post('/app-api/cms/categoryDetail/getJsonUrl', { param })
        console.log('学院概况返回:', res)
        
        let data = res
        
        // 如果是URL，二次请求
        if (typeof data === 'string' && data.trim().startsWith('http')) {
          console.log('检测到URL，二次请求:', data)
          const cdnRes = await this.$http.get(data)
          data = cdnRes
        }
        
        // 处理对象中的URL字段
        if (typeof data === 'object' && data !== null) {
          const possibleUrl = data.content || data.data || data.result || data.text || data.url || ''
          if (typeof possibleUrl === 'string' && possibleUrl.trim().startsWith('http')) {
            console.log('从字段检测到URL，二次请求:', possibleUrl)
            const cdnRes = await this.$http.get(possibleUrl)
            data = cdnRes
          }
        }
        
        // 提取content
        let contentHtml = ''
        if (typeof data === 'object' && data !== null) {
          contentHtml = data.content || data.data || data.result || data.text || ''
        } else if (typeof data === 'string') {
          contentHtml = data
        }
        
        console.log('提取到的内容:', contentHtml ? contentHtml.substring(0, 200) : '空')
        
        this.overviewContent = this.formatRichText(contentHtml)
      } catch (error) {
        console.error('获取学院概况失败:', error)
        this.overviewContent = ''
      } finally {
        this.loading = false
      }
    },
    
    // 学院名称到ID的映射
    getCollegeId(title) {
      const collegeMap = {
        '交通运输学院': 1,
        '土木与建筑工程学院': 2,
        '商学院': 3,
        '智能制造学院': 4,
        '信息工程学院': 5,
        '艺术学院': 6,
        '食品与质量工程学院': 7,
        '数字经济学院': 8
      }
      return collegeMap[title] || 1
    },
    
    goToMajorDetail(major) {
      uni.navigateTo({
        url: `/pages/college/major-detail?title=${encodeURIComponent(major.title)}&college=${encodeURIComponent(this.collegeTitle)}&param=${encodeURIComponent(major.param || '')}`
      })
    },
    
    formatRichText(html) {
      if (!html) return ''
      let content = String(html)
      
      content = content.replace(/<img/gi, '<img style="max-width: 100%; height: auto;"')
      
      const forceStyle = 'font-family: HarmonyOS Sans SC, HarmonyOS Sans SC; font-weight: 400; font-size: 13px; color: #1A1A1A; line-height: 21px; letter-spacing: 1px; text-indent: 2em; text-align: justify; margin: 10rpx 0;'
      
      content = content.replace(/<p[^>]*>/gi, `<p style="${forceStyle}">`)
      content = content.replace(/<div[^>]*>/gi, `<div style="${forceStyle}">`)
      content = content.replace(/<span[^>]*>/gi, '<span style="font-family: HarmonyOS Sans SC, HarmonyOS Sans SC; font-size: 13px; color: #1A1A1A;">')
      content = content.replace(/<strong[^>]*>/gi, '<strong style="font-weight: 700; color: #1A1A1A;">')
      content = content.replace(/<b[^>]*>/gi, '<b style="font-weight: 700;">')
      
      return content
    }
  }
}
</script>

<style scoped>
.page {
  width: 100%;
  min-height: 100vh;
  background: #164596;
  display: flex;
  flex-direction: column;
}

.status-bar {
  width: 100%;
  background: #164596;
  flex-shrink: 0;
}

.header-area {
  background: #164596;
  flex-shrink: 0;
}

.header {
  padding: 40rpx 32rpx 28rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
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

.expand-icon {
  width: 32rpx;
  height: 32rpx;
  flex-shrink: 0;
}

.header-title {
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-weight: 500;
  font-size: 32rpx;
  color: #FFFFFF;
  line-height: 38rpx;
  text-align: center;
  flex: 1;
  margin: 0 20rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.content {
  flex: 1;
  border-radius: 40rpx 40rpx 0 0;
  overflow: hidden;
  position: relative;
  background: transparent;
}

.bg-content {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.scroll-area {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
}

.content-inner {
  padding: 28rpx 32rpx 0rpx;
}

.college-card {
  width: 100%;
  background: #FFFFFF;
  border-radius: 20rpx;
  padding: 32rpx;
  box-sizing: border-box;
  min-height: 70vh;
  margin-bottom: 24rpx;
}

.college-title {
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-weight: 600;
  font-size: 36rpx;
  color: #1C56BB;
  line-height: 48rpx;
  margin-bottom: 24rpx;
}

.tab-bar {
  display: flex;
  border-bottom: 1rpx solid #EEEEEE;
  margin-bottom: 24rpx;
}

.tab-item {
  position: relative;
  padding: 20rpx 0;
  margin-right: 48rpx;
}

.tab-text {
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-size: 28rpx;
  color: #666666;
  line-height: 36rpx;
}

.tab-item.active .tab-text {
  color: #1C56BB;
  font-weight: 500;
}

.tab-line {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 4rpx;
  background: #1C56BB;
  border-radius: 2rpx;
}

.tab-pane {
  width: 100%;
}

.loading, .empty {
  text-align: center;
  padding: 60rpx 0;
  font-size: 28rpx;
  color: #999999;
}

.major-list {
  width: 100%;
}

.major-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24rpx 0;
  border-bottom: 1rpx solid #F0F0F0;
}

.major-row:last-child {
  border-bottom: none;
}

.major-row:active {
  opacity: 0.7;
}

.major-title {
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-size: 28rpx;
  color: #333333;
  line-height: 36rpx;
  flex: 1;
}

.arrow {
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-size: 28rpx;
  color: #999999;
  margin-left: 16rpx;
}

.bottom-safe {
  width: 100%;
  flex-shrink: 0;
}
</style>
