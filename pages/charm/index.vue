<template>
  <view class="page">
    <!-- 状态栏占位 -->
    <view class="status-bar" :style="{ height: statusBarHeight + 'px' }"></view>
    
    <!-- 顶部标题区域 -->
    <view class="header-area">
      <view class="header">
        <view class="back-btn" @click="goBack">
          <image class="back-icon" src="/static/image/返回.png" mode="aspectFit" />
        </view>
        <text class="header-title">魅力南院</text>
        <view class="header-placeholder">
          <text class="nav-dot">···</text>
          <text class="nav-circle">◎</text>
        </view>
      </view>
    </view>

    <!-- 内容区域 -->
    <view class="content">
      <!-- 渐变背景 -->
      <view class="bg-content"></view>

      <!-- 滚动内容 -->
      <scroll-view 
        class="scroll-area" 
        scroll-y="true"
        :style="{ height: scrollViewHeight + 'px' }"
        @scrolltolower="loadMore"
        lower-threshold="50"
      >
        <view class="content-inner">
          <!-- Tab 标签栏 -->
          <view class="tab-bar" v-if="tabList.length > 0">
            <scroll-view scroll-x="true" class="tab-scroll" show-scrollbar="false">
              <view class="tab-list">
                <view 
                  v-for="(tab, index) in tabList" 
                  :key="index"
                  class="tab-item"
                  :class="{ 'tab-active': currentTabIndex === index }"
                  @click="switchTab(index)"
                >
                  <text class="tab-text">{{ tab.name || tab.title }}</text>
                  <view class="tab-line" v-if="currentTabIndex === index"></view>
                </view>
              </view>
            </scroll-view>
          </view>

          <!-- 图片网格 -->
          <view class="image-grid" v-if="currentImages.length > 0">
            <view 
              class="image-item" 
              v-for="(img, index) in currentImages" 
              :key="index"
              @click="previewImage(index)"
            >
              <image 
                class="grid-image" 
                :src="img.imageUrl || img.url || img.src" 
                mode="aspectFill"
                lazy-load
              ></image>
              <view class="image-title" v-if="img.title">
                <text class="title-text">{{ img.title }}</text>
              </view>
            </view>
          </view>
          
          <!-- 加载更多提示 -->
          <view class="load-more" v-if="currentImages.length > 0">
            <text v-if="isLoadingMore" class="load-text">加载中...</text>
            <text v-else-if="!hasMore" class="load-text">没有更多了</text>
            <text v-else class="load-text">上拉加载更多</text>
          </view>
          
          <!-- 空状态 -->
          <view class="empty-state" v-if="currentImages.length === 0 && !isLoading">
            <text class="empty-text">暂无图片数据</text>
          </view>

          <!-- 加载中 -->
          <view class="loading-state" v-if="isLoading">
            <text class="loading-text">加载中...</text>
          </view>
          
          <!-- 底部安全区域占位 -->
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
      bottomSafeHeight: 0,
      scrollViewHeight: 0, // scroll-view 高度
      tabList: [],
      currentTabIndex: 0,
      // 分页相关
      allImages: [], // 全部图片数据
      currentImages: [], // 当前显示的图片
      currentPage: 1,
      pageSize: 10,
      hasMore: true,
      isLoading: false,
      isLoadingMore: false
    }
  },
  onLoad() {
    // 获取系统信息
    const systemInfo = uni.getSystemInfoSync()
    this.statusBarHeight = systemInfo.statusBarHeight || 20
    
    // 计算 scroll-view 高度：屏幕高度 - 状态栏高度 - 标题栏高度（约88rpx=44px）
    const headerHeight = 44 // 标题栏约 44px
    this.scrollViewHeight = systemInfo.windowHeight - (systemInfo.statusBarHeight || 20) - headerHeight
    
    if (systemInfo.safeArea) {
      this.bottomSafeHeight = systemInfo.screenHeight - systemInfo.safeArea.bottom
    }
    
    // 加载分类数据
    this.loadCategoryData()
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

    // 加载分类列表
    async loadCategoryData() {
      this.isLoading = true
      try {
        console.log('开始加载魅力南院分类数据...')
        
        // 调用分类列表接口
        const res = await this.$http.post('/app-api/cms/categoryList/getJsonUrl', { 
          param: 'categoryType=8' 
        })
        console.log('分类接口返回:', res)
        
        // 处理返回数据（可能需要二次请求）
        let data = res
        
        // 如果是URL字符串，二次请求
        if (typeof data === 'string' && data.trim().startsWith('http')) {
          console.log('检测到URL，二次请求:', data)
          const cdnRes = await this.$http.get(data)
          data = cdnRes
        }
        
        // 如果返回对象里的字段是URL
        if (typeof data === 'object' && data !== null) {
          const possibleUrl = data.content || data.data || data.result || data.text || data.url || ''
          if (typeof possibleUrl === 'string' && possibleUrl.trim().startsWith('http')) {
            console.log('从字段检测到URL:', possibleUrl)
            const cdnRes = await this.$http.get(possibleUrl)
            data = cdnRes
          }
        }
        
        // 提取分类列表
        let list = []
        if (Array.isArray(data)) {
          list = data
        } else if (typeof data === 'object' && data !== null) {
          list = data.children || data.data || data.result || data.list || []
        }
        
        console.log('分类列表:', list)
        
        // 格式化 tab 数据，过滤掉"最新"
        this.tabList = list
          .filter(item => {
            const name = item.name || item.title || item.categoryName || ''
            return name !== '最新'
          })
          .map(item => ({
            id: item.id || item.categoryId,
            name: item.name || item.title || item.categoryName,
            param: item.param || '',
            ...item
          }))
        
        // 如果有分类，加载第一个分类的图片
        if (this.tabList.length > 0) {
          await this.loadTabImages(0)
        }
        
      } catch (err) {
        console.error('加载分类数据失败:', err)
        uni.showToast({ title: '加载失败', icon: 'none' })
      } finally {
        this.isLoading = false
      }
    },

    // 切换 tab
    async switchTab(index) {
      if (this.currentTabIndex === index) return
      this.currentTabIndex = index
      // 重置分页状态
      this.currentPage = 1
      this.hasMore = true
      this.allImages = []
      await this.loadTabImages(index)
    },

    // 加载指定 tab 的图片
    async loadTabImages(index) {
      this.isLoading = true
      this.currentImages = []
      
      try {
        const tab = this.tabList[index]
        if (!tab || !tab.param) {
          console.warn('当前 tab 没有 param 参数')
          return
        }
        
        console.log(`加载 tab[${index}] 图片, param:`, tab.param)
        
        // 调用详情接口获取图片列表
        const res = await this.$http.post('/app-api/cms/categoryDetail/getJsonUrl', { 
          param: tab.param 
        })
        console.log('图片接口返回:', res)
        
        // 处理返回数据（可能需要二次请求）
        let data = res
        
        // 如果是URL字符串，二次请求
        if (typeof data === 'string' && data.trim().startsWith('http')) {
          console.log('检测到URL，二次请求:', data)
          const cdnRes = await this.$http.get(data)
          data = cdnRes
        }
        
        // 如果返回对象里的字段是URL
        if (typeof data === 'object' && data !== null) {
          const possibleUrl = data.content || data.data || data.result || data.text || data.url || ''
          if (typeof possibleUrl === 'string' && possibleUrl.trim().startsWith('http')) {
            console.log('从字段检测到URL:', possibleUrl)
            const cdnRes = await this.$http.get(possibleUrl)
            data = cdnRes
          }
        }
        
        // 提取图片列表
        let list = []
        if (Array.isArray(data)) {
          list = data
        } else if (typeof data === 'object' && data !== null) {
          list = data.children || data.data || data.result || data.list || []
        }
        
        console.log('图片列表:', list)
        
        // 格式化图片数据
        this.allImages = list.map(item => ({
          id: item.id,
          title: item.title || item.name,
          imageUrl: item.imageUrl || item.image || item.url || item.src || '',
          ...item
        }))
        
        // 初始显示前10条
        this.currentImages = this.allImages.slice(0, this.pageSize)
        this.hasMore = this.allImages.length > this.pageSize
        this.currentPage = 1
        
      } catch (err) {
        console.error('加载图片数据失败:', err)
        uni.showToast({ title: '加载图片失败', icon: 'none' })
      } finally {
        this.isLoading = false
      }
    },

    // 加载更多数据
    loadMore() {
      console.log('触发触底加载，当前页:', this.currentPage, 'hasMore:', this.hasMore)
      
      if (this.isLoadingMore || !this.hasMore) {
        console.log('跳过加载：isLoadingMore=', this.isLoadingMore, 'hasMore=', this.hasMore)
        return
      }
      
      this.isLoadingMore = true
      
      // 模拟一下加载延迟，让用户体验更好
      setTimeout(() => {
        const startIndex = this.currentPage * this.pageSize
        const endIndex = startIndex + this.pageSize
        const moreData = this.allImages.slice(startIndex, endIndex)
        
        console.log('加载更多数据：start=', startIndex, 'end=', endIndex, 'count=', moreData.length)
        
        if (moreData.length > 0) {
          this.currentImages = [...this.currentImages, ...moreData]
          this.currentPage++
          this.hasMore = this.currentImages.length < this.allImages.length
          console.log('加载更多完成，当前显示:', this.currentImages.length, '总共:', this.allImages.length)
        } else {
          this.hasMore = false
          console.log('没有更多数据了')
        }
        
        this.isLoadingMore = false
      }, 300)
    },

    // 预览图片
    previewImage(currentIndex) {
      const urls = this.currentImages
        .map(img => img.imageUrl)
        .filter(url => url)
      
      if (urls.length === 0) return
      
      uni.previewImage({
        current: urls[currentIndex],
        urls: urls
      })
    }
  },
  
  // 页面级触底加载（作为 scroll-view 的备选）
  onReachBottom() {
    console.log('页面触底，触发加载更多')
    this.loadMore()
  }
}
</script>

<style scoped>
/* --- 基础布局 --- */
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
  padding: 10rpx 32rpx 28rpx;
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
  filter: brightness(0) invert(1);
}

.header-placeholder {
  width: 100rpx;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 20rpx;
}

.header-placeholder text {
  color: #FFFFFF;
  font-size: 28rpx;
}

.header-title {
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-weight: 500;
  font-size: 32rpx;
  color: #FFFFFF;
  line-height: 38rpx;
  text-align: center;
}

/* --- 内容区 --- */
.content {
  flex: 1;
  border-radius: 40rpx 40rpx 0 0;
  overflow: hidden;
  position: relative;
  background: #FFFFFF;
}

.bg-content {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  background: #FFFFFF;
}

.scroll-area {
  position: relative;
  z-index: 1;
  width: 100%;
}

.content-inner {
  padding: 40rpx 32rpx 0;
}

/* --- Tab 标签栏 --- */
.tab-bar {
  margin-bottom: 40rpx;
}

.tab-scroll {
  width: 100%;
}

.tab-list {
  display: flex;
  flex-direction: row;
  gap: 40rpx;
  padding: 0 8rpx;
}

.tab-item {
  position: relative;
  padding: 16rpx 0;
  flex-shrink: 0;
}

.tab-text {
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-weight: 400;
  font-size: 28rpx;
  color: #666666;
  line-height: 36rpx;
}

.tab-active .tab-text {
  font-weight: 600;
  color: #1C56BB;
}

.tab-line {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 40rpx;
  height: 4rpx;
  background: #1C56BB;
  border-radius: 2rpx;
}

/* --- 图片网格 --- */
.image-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
}

.image-item {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  border-radius: 16rpx;
  overflow: hidden;
  background: #FFFFFF;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
}

.grid-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image-title {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 16rpx 12rpx;
  background: linear-gradient(to top, rgba(0,0,0,0.6), transparent);
}

.title-text {
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-weight: 400;
  font-size: 24rpx;
  color: #FFFFFF;
  line-height: 32rpx;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* --- 状态提示 --- */
.empty-state,
.loading-state {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 100rpx 0;
}

.empty-text,
.loading-text {
  font-size: 28rpx;
  color: #999999;
}

/* --- 底部安全区域 --- */
.bottom-safe-area {
  width: 100%;
  flex-shrink: 0;
  margin-top: 46rpx;
}

/* --- 加载更多提示 --- */
.load-more {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 30rpx 0;
}

.load-text {
  font-size: 24rpx;
  color: #666666;
}
</style>
