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
        <text class="header-title">学校概况</text>
        <view class="header-placeholder"></view>
      </view>
    </view>

    <!-- 内容区域 -->
    <scroll-view class="content" scroll-y="true">
      <!-- 核心自适应容器 -->
      <view class="content-body">

        <!-- 背景图：全屏 + 自适应内容高度 -->
        <image class="bg-content" src="/static/image/contactUs/矩形 214.png" />

        <!-- 顶部固定图 -->
        <image class="bg-image" src="https://cdn.gxhuizhao.com/20260414/50328ede-c2b7-43f1-9bac-e37bc94d52a1_1776158689090.png" mode="widthFix" />
        <image class="bg-sign" src="/static/image/profile/组 435.png" mode="widthFix" />

        <!-- 文字内容区 -->
        <view class="content-mask">
          <!-- 关键:这里加一个占位块,把文字挤到顶部大图下方 -->
          <view class="top-placeholder"></view>

          <view class="content-container">
            <!-- 加载中 -->
            <view v-if="loading" class="loading-state">
              <text class="loading-text">加载中...</text>
            </view>
            
            <!-- 空状态 -->
            <view v-else-if="contentList.length === 0" class="empty-state">
              <text class="empty-text">暂无数据</text>
            </view>
            
            <view v-for="(item, index) in contentList" :key="index" class="content-section">
              <image v-if="item.image" class="section-title" :src="item.image" mode="widthFix" />
              <view class="section-content">
                <rich-text class="content-rich" :nodes="item.content"></rich-text>
              </view>
            </view>
          </view>
        </view>
      </view>
    </scroll-view>
    
    <!-- 自定义Tabbar -->
    <custom-tabbar :current="1"></custom-tabbar>
  </view>
</template>

<script>
export default {
  data() {
    return {
      statusBarHeight: 0,
      loading: false,
      contentList: [],
      // 默认标题图片
      defaultImages: [
        '/static/image/profile/组 392.png',
      ]
    }
  },
  onLoad() {
    const systemInfo = uni.getSystemInfoSync()
    this.statusBarHeight = systemInfo.statusBarHeight || 20
    
    // 加载学校概况数据
    this.loadSchoolInfo()
  },
  methods: {
    async loadSchoolInfo() {
      this.loading = true
      
      try {
        console.log('开始请求学校概况数据...')
        
        const res = await this.$http.get('/app-api/cms/introduction/getJsonUrl', {}, {
          header: { 
            'tenant-id': 167,
            'Authorization': uni.getStorageSync('USER_TOKEN') || ''
          }
        })
        
        console.log('学校概况原始数据:', res)
        
        // 处理返回数据：可能是JSON字符串、对象或URL链接
        let data = res
        
        // 如果是字符串，尝试解析为JSON或作为URL
        if (typeof data === 'string') {
          // 检查是否是URL链接（以http开头）
          if (data.trim().startsWith('http')) {
            console.log('学校概况：检测到URL链接，需要二次请求:', data)
            // 请求CDN链接获取真正的JSON数据
            try {
              const cdnRes = await this.$http.get(data)
              console.log('学校概况：CDN返回的数据:', cdnRes)
              data = cdnRes
            } catch (cdnErr) {
              console.error('学校概况：请求CDN链接失败:', cdnErr)
              uni.showToast({ title: '加载失败', icon: 'none' })
              return
            }
          } else {
            // 尝试解析为JSON
            try {
              data = JSON.parse(data)
              console.log('学校概况：解析JSON字符串成功:', data)
            } catch (e) {
              console.error('学校概况：解析JSON失败:', e)
              uni.showToast({ title: '数据格式错误', icon: 'none' })
              return
            }
          }
        }
        
        // 如果返回的是对象，检查里面的字段是否是URL
        if (typeof data === 'object' && data !== null) {
          let possibleUrl = data.content || data.data || data.result || data.text || data.url || ''
          
          if (typeof possibleUrl === 'string' && possibleUrl.trim().startsWith('http')) {
            console.log('学校概况：从对象字段检测到URL链接:', possibleUrl)
            try {
              const cdnRes = await this.$http.get(possibleUrl)
              console.log('学校概况：CDN返回的数据:', cdnRes)
              data = cdnRes
            } catch (cdnErr) {
              console.error('学校概况：请求CDN链接失败:', cdnErr)
              uni.showToast({ title: '加载失败', icon: 'none' })
              return
            }
          }
        }
        
        // 提取content字段
        let contentHtml = ''
        if (typeof data === 'object' && data !== null) {
          contentHtml = data.content || data.data || data.result || data.text || ''
        } else if (typeof data === 'string') {
          contentHtml = data
        }
        
        console.log('学校概况：提取的 content:', contentHtml ? contentHtml.substring(0, 200) + '...' : '空')
        
        // 处理富文本样式
        if (contentHtml) {
          contentHtml = this.formatRichText(contentHtml)
          
          // 将内容分割成多个段落（按标题或段落分隔）
          // 或者作为单个内容项显示
          this.contentList = [{
            image: this.defaultImages[0] || '',
            content: contentHtml
          }]
        } else {
          this.contentList = []
        }
      } catch (error) {
        console.error('获取学校概况失败:', error)
        uni.showToast({ title: '加载失败', icon: 'none' })
      } finally {
        this.loading = false
      }
    },
    
    goBack() {
      uni.navigateBack({
        fail: () => {
          uni.switchTab({
            url: '/pages/index/index'
          })
        }
      })
    },
    
    // 格式化富文本（处理样式）
    formatRichText(html) {
      if (!html) return ''
      
      // 确保是字符串
      let content = String(html)
      
      // 处理图片自适应
      content = content.replace(/<img/gi, '<img style="max-width: 100%; height: auto;"')
      
      // 强制应用的段落样式（覆盖已有样式）
      const forceStyle = 'font-family: HarmonyOS Sans SC, HarmonyOS Sans SC; font-weight: 400; font-size: 13px; color: #1A1A1A; line-height: 21px; letter-spacing: 1px; text-indent: 2em; text-align: justify; margin: 10rpx 0;'
      
      // 处理 p 标签 - 强制替换所有内联样式
      content = content.replace(/<p[^>]*>/gi, `<p style="${forceStyle}">`)
      // 处理 div 标签
      content = content.replace(/<div[^>]*>/gi, `<div style="${forceStyle}">`)
      // 处理 span 标签 - 同样强制样式
      content = content.replace(/<span[^>]*>/gi, `<span style="font-family: HarmonyOS Sans SC, HarmonyOS Sans SC; font-size: 13px; color: #1A1A1A;">`)
      // 处理 strong/b 标签
      content = content.replace(/<strong[^>]*>/gi, '<strong style="font-weight: 700; color: #1A1A1A;">')
      content = content.replace(/<b[^>]*>/gi, '<b style="font-weight: 700;">')
      
      // 处理标题样式
      content = content.replace(/<h1/gi, '<h1 style="font-family: HarmonyOS Sans SC, HarmonyOS Sans SC; font-weight: 700; font-size: 36rpx; color: #1C56BB; line-height: 48rpx; margin: 20rpx 0 10rpx;"')
      content = content.replace(/<h2/gi, '<h2 style="font-family: HarmonyOS Sans SC, HarmonyOS Sans SC; font-weight: 600; font-size: 32rpx; color: #1C56BB; line-height: 44rpx; margin: 18rpx 0 10rpx;"')
      content = content.replace(/<h3/gi, '<h3 style="font-family: HarmonyOS Sans SC, HarmonyOS Sans SC; font-weight: 500; font-size: 30rpx; color: #1C56BB; line-height: 40rpx; margin: 16rpx 0 10rpx;"')
      
      // 处理列表样式
      content = content.replace(/<ul/gi, '<ul style="margin: 10rpx 0 10rpx 40rpx; padding: 0; list-style-type: disc;"')
      content = content.replace(/<ol/gi, '<ol style="margin: 10rpx 0 10rpx 40rpx; padding: 0; list-style-type: decimal;"')
      content = content.replace(/<li/gi, '<li style="font-family: HarmonyOS Sans SC, HarmonyOS Sans SC; font-size: 26rpx; color: #1A1A1A; line-height: 38rpx; margin: 5rpx 0;"')
      
      // 处理链接样式
      content = content.replace(/<a /gi, '<a style="color: #1C56BB; text-decoration: underline;"')
      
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
  padding-bottom: calc(120rpx + env(safe-area-inset-bottom));
}

/* 状态栏占位 */
.status-bar {
  width: 100%;
  background: #164596;
  flex-shrink: 0;
}

/* 顶部标题区域 */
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

.header-title {
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-weight: 500;
  font-size: 32rpx;
  color: #FFFFFF;
  line-height: 38rpx;
  text-align: center;
}

/* 内容区域 */
.content {
  flex: 1;
  overflow: hidden;
  position: relative;
}

/* 核心自适应容器 */
.content-body {
  position: relative;
  width: 100%;
  min-height: 100%;
}

/* 背景图 */
.bg-content {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

/* 顶部固定图 */
.bg-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1;
}

.bg-sign {
  position: absolute;
  top: 18rpx;
  width: 550rpx;
  z-index: 2;

  /* 下面这两行是居中关键 */
  left: 50%;
  transform: translateX(-50%);
}

/* 文字内容区 */
.content-mask {
  position: relative;
  z-index: 3;
  padding: 40rpx 32rpx;
}

/* 占位块 - 把文字挤到顶部大图下方 */
.top-placeholder {
  height: 400rpx;
}

/* 内容容器 */
.content-container {
  background: transparent;
  border-radius: 20rpx;
  padding: 32rpx;
  margin-top: 20rpx;
}

/* 加载中 */
.loading-state {
  display: flex;
  justify-content: center;
  padding: 60rpx 0;
}

.loading-text {
  font-size: 28rpx;
  color: #999999;
}

/* 空状态 */
.empty-state {
  display: flex;
  justify-content: center;
  padding: 60rpx 0;
}

.empty-text {
  font-size: 28rpx;
  color: #999999;
}

/* 内容区块 */
.content-section {
  margin-bottom: 40rpx;
}

.content-section:last-child {
  margin-bottom: 0;
}

/* 区块标题图 */
.section-title {
  width: 100%;
  height: 80rpx;
  margin-bottom: 20rpx;
}

/* 区块内容 */
.section-content {
  width: 100%;
}

/* 富文本内容 */
.content-rich {
  width: 100%;
}
</style>