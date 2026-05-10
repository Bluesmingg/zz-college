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
        <text class="header-title">南院人物</text>
        <view class="header-placeholder">
          <text class="nav-dot">···</text>
          <text class="nav-circle">◎</text>
        </view>
      </view>
    </view>

    <!-- 内容区域 -->
    <view class="content">
      <!-- 全屏渐变背景 (覆盖刘海+底部，固定不动) -->
      <view class="bg-content"></view>

      <!-- 滚动内容 -->
      <scroll-view class="scroll-area" scroll-y="true">
        <view class="content-inner">
          <!-- 人物卡片列表 -->
          <view class="person-list" v-if="personList.length > 0">
            <view 
              class="person-card" 
              v-for="(person, index) in personList" 
              :key="index"
              @click="goToPersonDetail(person)"
            >
              <!-- 左侧文字区域 -->
              <view class="text-wrap">
                <view class="name-row">
                  <!-- 左侧标号图标 -->
                  <image class="title-mark" src="/static/image/标号.png" mode="aspectFit"></image>
                  <!-- 人物名字 -->
                  <text class="person-name">{{ person.title }}</text>
                </view>
                <!-- 人物简介 -->
                <text class="person-desc">{{ person.remark || '点击查看详情' }}</text>
              </view>

              <!-- 人物头像 -->
              <view class="avatar-wrapper">
                <image 
                  class="person-avatar" 
                  :src="person.imageUrl" 
                  mode="aspectFill"
                ></image>
              </view>
            </view>
          </view>
          
          <!-- 空状态 -->
          <view class="empty-state" v-if="personList.length === 0">
            <text class="empty-text">暂无人物数据</text>
          </view>
          
          <!-- 加载更多提示 -->
          <view class="load-more" v-if="personList.length > 0">
            <text v-if="showLoading" class="load-text">加载中...</text>
            <text v-else-if="!hasMore" class="load-text">没有更多了</text>
            <text v-else class="load-text">上拉加载更多</text>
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
      bottomSafeHeight: 0,
      personList: [],
      // 分页相关
      currentPage: 1,
      pageSize: 15, // 每次加载15条
      hasMore: true,
      isLoadingMore: false,
      // 分类参数
      categoryType: null,
      categoryId: null,
      // loading防抖
      loadingTimer: null,
      showLoading: false
    }
  },
  onLoad() {
    // 获取系统信息，全面适配刘海屏和底部安全区
    const systemInfo = uni.getSystemInfoSync()
    
    // 1. 刘海屏/状态栏高度适配
    this.statusBarHeight = systemInfo.statusBarHeight || 20
    
    // 2. 底部安全区域适配
    if (systemInfo.safeArea) {
      this.bottomSafeHeight = systemInfo.screenHeight - systemInfo.safeArea.bottom
    } else {
      this.bottomSafeHeight = 0
    }
    
    // 获取缓存的人物数据
    this.loadPeopleData()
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

    // loading防抖：延迟500ms显示，避免一闪而过
    setLoadingWithDebounce(loading) {
      if (loading) {
        // 开启loading时，延迟500ms才显示
        this.loadingTimer = setTimeout(() => {
          this.showLoading = true
        }, 500)
      } else {
        // 关闭loading时，立即关闭并清除定时器
        if (this.loadingTimer) {
          clearTimeout(this.loadingTimer)
          this.loadingTimer = null
        }
        this.showLoading = false
      }
    },

    // 解析 param 字符串，提取 categoryType 和 categoryId
    parseParam(paramStr) {
      if (!paramStr) return null
      const result = {}
      const pairs = paramStr.split('&')
      pairs.forEach(pair => {
        const [key, value] = pair.split('=')
        if (key && value) {
          result[key] = value
        }
      })
      return result
    },

    // 获取分类参数（从首页接口）
    async getCategoryParams() {
      try {
        // 获取首页接口
        const rlt = await this.$http.get('/app-api/cms/home/get_json_url', {}, {
          header: { 'tenant-id': 167 }
        })
        const jsonUrl = typeof rlt === 'string' ? rlt : rlt.url
        
        if (!jsonUrl) {
          console.error('首页接口返回为空')
          return null
        }
        
        const res = await this.$http.get(jsonUrl, {}, {
          header: { 'tenant-id': 167 }
        })
        
        // 获取 personList[0].param
        if (res.personList && res.personList.length > 0) {
          const param = res.personList[0].param || ''
          console.log('从首页获取到 personList[0].param:', param)
          return this.parseParam(param)
        }
        
        return null
      } catch (err) {
        console.error('获取分类参数失败:', err)
        return null
      }
    },

    async loadPeopleData(isLoadMore = false) {
      // 使用防抖loading，避免一闪而过
      this.setLoadingWithDebounce(true)
      
      try {
        // 如果没有分类参数，先从首页获取
        if (!this.categoryType || !this.categoryId) {
          const params = await this.getCategoryParams()
          if (params && params.categoryType && params.categoryId) {
            this.categoryType = parseInt(params.categoryType)
            this.categoryId = parseInt(params.categoryId)
            console.log('解析分类参数:', 'categoryType=', this.categoryType, 'categoryId=', this.categoryId)
          } else {
            console.error('无法获取分类参数')
            uni.showToast({ title: '获取分类信息失败', icon: 'none' })
            return
          }
        }
        
        console.log('开始加载南院人物数据... pageNo:', this.currentPage)
        
        // 调用 cms/ducoment/page 接口获取人物列表
        const res = await this.$http.post('/app-api/cms/ducoment/page', {
          pageNo: this.currentPage,
          pageSize: this.pageSize,
          categoryType: this.categoryType,
          categoryId: this.categoryId,
          title: '',
          remark: ''
        })
        console.log('南院人物接口返回:', res)
        
        // 从 pageResult.list 提取人物列表
        let list = []
        let total = 0
        if (res && res.pageResult && res.pageResult.list) {
          list = res.pageResult.list
          total = res.pageResult.total || 0
        } else if (res && res.data && res.data.pageResult) {
          list = res.data.pageResult.list || []
          total = res.data.pageResult.total || 0
        }
        
        console.log('南院人物列表:', list, '总数:', total)
        
        // 格式化数据 - 使用 filePath 作为头像地址
        const formattedList = list.map(item => ({
          id: item.id,
          title: item.title || item.name || '',
          imageUrl: item.filePath || item.imageUrl || item.image || item.imagePath,
          remark: item.remark || item.summary || item.desc || '点击查看详情',
          content: item.content || '',
          param: item.param || '',
          createTime: item.createTime,
          ...item
        }))
        
        if (isLoadMore) {
          // 加载更多：追加数据
          this.personList = [...this.personList, ...formattedList]
        } else {
          // 首次加载
          this.personList = formattedList
        }
        
        this.hasMore = this.personList.length < total
        
        console.log('人物列表当前显示:', this.personList.length, '总数:', total, 'hasMore:', this.hasMore)
        
      } catch (err) {
        console.error('加载人物数据失败:', err)
        uni.showToast({ title: '加载失败', icon: 'none' })
      } finally {
        // 关闭防抖loading
        this.setLoadingWithDebounce(false)
      }
    },
    
    // 加载更多数据
    loadMore() {
      if (this.showLoading || !this.hasMore) {
        console.log('跳过加载：showLoading=', this.showLoading, 'hasMore=', this.hasMore)
        return
      }
      
      // 页码+1，然后加载下一页
      this.currentPage++
      this.loadPeopleData(true)
    },
    goToPersonDetail(person) {
      uni.navigateTo({
        url: `/pages/people/detail?title=${encodeURIComponent(person.title)}&imageUrl=${encodeURIComponent(person.imageUrl)}&remark=${encodeURIComponent(person.remark || '')}&param=${encodeURIComponent(person.param || '')}`
      })
    }
  },
  
  // 页面卸载时清理定时器
  onUnload() {
    if (this.loadingTimer) {
      clearTimeout(this.loadingTimer)
      this.loadingTimer = null
    }
  },
  
  // 触底加载更多（页面级）
  onReachBottom() {
    console.log('页面触底，触发加载更多')
    this.loadMore()
  }
}
</script>

<style scoped>
/* --- 基础布局 (完全参考提供的代码) --- */
.page {
  width: 100%;
  min-height: 100vh;
  background: #164596; /* 参考代码的顶部背景色 */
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

/* --- 核心：内容区样式 1:1参考 --- */
.content {
  flex: 1;
  border-radius: 40rpx 40rpx 0 0; /* 参考代码的顶部圆角 */
  overflow: hidden; /* 参考代码：确保圆角生效 */
  position: relative;
  background: transparent;
}

/* 渐变背景：绝对定位，覆盖从上到下 */
.bg-content {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  background: linear-gradient(to bottom, #C3ECFF, #01B3FF);
}

.scroll-area {
  position: relative;
  z-index: 1; /* 参考代码：滚动区在背景图上方 */
  width: 100%;
  height: 100%;
}

/* 内容区内边距：上边距82rpx，下边距46rpx */
.content-inner {
  padding: 82rpx 32rpx 0rpx;
}

/* --- 人物列表样式 (保留你的需求) --- */
.person-list {
  display: flex;
  flex-direction: column;
  gap: 94rpx; /* 你的需求：94rpx间距 */
}

.person-card {
  width: 100%;
  height: 188rpx; /* 你的需求：卡片高度 */
  background: #FFF9F2; /* 你的需求：卡片背景色 */
  border-radius: 32rpx; /* 你的需求：卡片圆角 */
  padding: 30rpx 24rpx 30rpx 0;
  box-sizing: border-box;
  position: relative;
  overflow: visible;
}

.text-wrap {
  width: 100%;
  padding-right: 200rpx;
  box-sizing: border-box;
}

.name-row {
  display: flex;
  align-items: center;
  gap: 8rpx;
  margin-bottom: 20rpx;
}

.title-mark {
	margin-left: -12rpx;
  width: 32rpx;
  height: 32rpx;
  flex-shrink: 0;
}

/* 你的需求：名字样式 */
.person-name {
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-weight: 700;
  font-size: 32rpx;
  color: #1C56BB;
  line-height: 38rpx;
}

/* 你的需求：简介样式 */
.person-desc {
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-weight: 400;
  font-size: 24rpx;
  color: #1A1A1A;
  line-height: 28rpx;
  padding-left: 24rpx;
}

/* 头像渐变色背景容器 */
.avatar-wrapper {
  position: absolute;
  right: 24rpx;
  top: -52rpx;
  width: 176rpx;
  height: 226rpx;
  border-radius: 16rpx;
  background: linear-gradient(to bottom, #C3ECFF, #01B3FF);
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

/* 你的需求：头像样式 */
.person-avatar {
  width: 100%;
  height: 100%;
  border-radius: 16rpx;
  object-fit: cover;
}

/* 空状态 */
.empty-state {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 100rpx 0;
}

.empty-text {
  font-size: 28rpx;
  color: #999999;
}

/* 底部安全区域占位视图 */
.bottom-safe-area {
  width: 100%;
  flex-shrink: 0;
  margin-top: 46rpx; /* 你的需求：下边距46rpx */
}

/* 加载更多提示 */
.load-more {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 30rpx 0;
}

.load-text {
  font-size: 24rpx;
  color: #999999;
}
</style>
