<template>
  <view class="page">
    <!-- 状态栏占位 -->
    <view class="status-bar" :style="{ height: statusBarHeight + 'px' }"></view>
    
    <!-- 顶部标题导航栏 -->
    <view class="header-area">
      <view class="header">
        <view class="back-btn" @click="goBack">
          <image class="back-icon" src="/static/image/返回.png" mode="aspectFit" />
        </view>
        <text class="header-title">招生简章</text>
        <view class="header-placeholder"></view>
      </view>
    </view>

    <!-- 内容区域 -->
    <view class="content">
      <!-- 全屏固定背景图 -->
      <image class="bg-content" src="/static/image/contactUs/矩形 214.png" mode="aspectFill" />

      <!-- 滚动内容区 -->
      <scroll-view class="scroll-area" scroll-y="true" enhanced="true" show-scrollbar="false">
        <view class="content-inner">
          <!-- 内容主体卡片 -->
          <view class="detail-card">
            <!-- 标题区域 -->
            <view class="title-section" v-if="title">
              <text class="main-title">{{ title }}</text>
              <text class="sub-date" v-if="date">{{ formatDate(date) }}</text>
            </view>
            
            <!-- 内容区 -->
            <view class="detail-content">
              <!-- 加载中 -->
              <view v-if="loading" class="loading-state">
                <text class="loading-text">加载中...</text>
              </view>
              
              <!-- 空状态 -->
              <view v-else-if="!content" class="empty-state">
                <text class="empty-text">暂无内容</text>
              </view>
              
              <!-- 富文本内容 - 用严格容器包裹 -->
              <view v-else class="rich-text-wrapper" @click="onContentClick">
                <rich-text :nodes="content"></rich-text>
                <!-- 点击提示 -->
                <view v-if="imageUrls.length > 0" class="image-hint">
                  <text class="hint-text">点击图片可放大查看</text>
                </view>
              </view>
            </view>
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
      loading: false,
      title: '',
      date: '',
      param: '',
      content: '',
      imageUrls: [] // 存储所有图片URL用于预览
    }
  },
  onLoad(options) {
    // 获取系统信息
    const systemInfo = uni.getSystemInfoSync()
    this.statusBarHeight = systemInfo.statusBarHeight || 20
    if (systemInfo.safeArea) {
      this.bottomSafeHeight = systemInfo.screenHeight - systemInfo.safeArea.bottom
    } else {
      this.bottomSafeHeight = 0
    }
    
    // 获取传递的参数
    this.title = decodeURIComponent(options.title || '')
    this.date = decodeURIComponent(options.date || '')
    this.param = decodeURIComponent(options.param || '')
    
    console.log('详情页参数:', { title: this.title, date: this.date, param: this.param })
    
    // 加载详情内容
    if (this.param) {
      this.loadContent()
    }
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
    
    // 点击内容区域 - 预览图片
    onContentClick() {
      if (this.imageUrls.length > 0) {
        uni.previewImage({
          urls: this.imageUrls,
          current: this.imageUrls[0],
          showmenu: true // 允许长按保存图片
        })
      }
    },
    
    // 格式化日期
    formatDate(dateStr) {
      if (!dateStr) return ''
      // 如果是时间戳
      if (!isNaN(dateStr) && dateStr.length === 13) {
        const date = new Date(parseInt(dateStr))
        return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0')
      }
      // 如果已经是格式化好的日期，直接返回
      return dateStr
    },
    
    async loadContent() {
      this.loading = true
      
      try {
        const requestData = { param: this.param }
        console.log('招生简章详情请求参数:', requestData)
        
        const res = await this.$http.post('/app-api/cms/ducoment/get_json_url', requestData)
        console.log('招生简章详情原始数据:', res)
        
        // 处理返回数据：可能是JSON字符串、对象或URL链接
        let data = res
        
        // 如果是字符串，尝试解析为JSON或作为URL
        if (typeof data === 'string') {
          // 检查是否是URL链接（以http开头）
          if (data.trim().startsWith('http')) {
            console.log('招生简章详情：检测到URL链接，需要二次请求:', data)
            // 请求CDN链接获取真正的JSON数据
            try {
              const cdnRes = await this.$http.get(data)
              console.log('招生简章详情：CDN返回的数据:', cdnRes)
              
              // 处理返回数据
              if (typeof cdnRes === 'string') {
                try {
                  data = JSON.parse(cdnRes)
                } catch (e) {
                  data = { content: cdnRes }
                }
              } else {
                data = cdnRes
              }
            } catch (cdnErr) {
              console.error('招生简章详情：请求CDN链接失败:', cdnErr)
              this.content = '<p style="color: #999; text-align: center;">加载内容失败，请重试</p>'
              return
            }
          } else {
            // 尝试解析为JSON
            try {
              data = JSON.parse(data)
              console.log('招生简章详情：解析JSON字符串成功:', data)
            } catch (e) {
              console.error('招生简章详情：解析JSON失败:', e)
              // 如果不是JSON字符串，直接作为内容显示
              this.content = this.formatRichText(data)
              return
            }
          }
        }
        
        // 如果返回的是对象，检查里面的字段是否是URL
        if (typeof data === 'object' && data !== null) {
          let possibleUrl = data.content || data.data || data.result || data.text || data.url || ''
          
          if (typeof possibleUrl === 'string' && possibleUrl.trim().startsWith('http')) {
            console.log('招生简章详情：从对象字段检测到URL链接:', possibleUrl)
            try {
              const cdnRes = await this.$http.get(possibleUrl)
              console.log('招生简章详情：CDN返回的数据:', cdnRes)
              
              // 处理返回数据
              if (typeof cdnRes === 'string') {
                try {
                  data = JSON.parse(cdnRes)
                } catch (e) {
                  data = { content: cdnRes }
                }
              } else {
                data = cdnRes
              }
            } catch (cdnErr) {
              console.error('招生简章详情：请求CDN链接失败:', cdnErr)
              this.content = '<p style="color: #999; text-align: center;">加载内容失败，请重试</p>'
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
        
        console.log('招生简章详情提取的content:', contentHtml ? contentHtml.substring(0, 200) + '...' : '空')
        
        // 处理富文本内容
        if (contentHtml) {
          this.content = this.formatRichText(contentHtml)
        } else {
          this.content = '<p style="color: #999; text-align: center;">暂无内容</p>'
        }
      } catch (error) {
        console.error('获取招生简章详情失败:', error)
        this.content = '<p style="color: #999; text-align: center;">加载失败，请重试</p>'
      } finally {
        this.loading = false
      }
    },
    
    // 格式化富文本（处理样式）
    formatRichText(html) {
      if (!html) return ''
      
      // 确保是字符串
      let content = String(html)
      
      // 提取所有图片URL用于预览
      this.imageUrls = []
      const imgRegex = /<img[^>]+src="([^"]+)"/gi
      let match
      while ((match = imgRegex.exec(content)) !== null) {
        if (match[1] && !this.imageUrls.includes(match[1])) {
          this.imageUrls.push(match[1])
        }
      }
      
      // 处理图片自适应 - 严格限制在容器内
      // 先把图片包裹在一个有宽度限制的div里，添加data-src属性用于点击识别
      content = content.replace(/<img([^>]*)>/gi, (match, attrs) => {
        // 提取src
        const srcMatch = attrs.match(/src="([^"]+)"/)
        const src = srcMatch ? srcMatch[1] : ''
        // 移除图片上原有的style属性
        attrs = attrs.replace(/style="[^"]*"/gi, '')
        return `<div style="max-width: 100%; overflow: hidden;" data-img-src="${src}"><img${attrs} style="max-width: 100% !important; width: 100% !important; height: auto !important; display: block;"></div>`
      })
      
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
/* 基础页面布局 */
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

/* 固定背景图 内容滚动背景保持不动 */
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
  padding: 28rpx 32rpx;
}

/* 白色盒子样式（参考招生章程） */
.detail-card {
  width: 100%;
  max-width: 100%;
  background: #FFFFFF;
  border-radius: 20rpx;
  padding: 36rpx 20rpx;
  margin: 40rpx 0;
  box-sizing: border-box;
  min-height: 80vh;
  margin-bottom: 24rpx;
  overflow: hidden; /* 确保内容不会溢出 */
}

/* 标题区域 */
.title-section {
  margin-bottom: 30rpx;
  padding-bottom: 20rpx;
  border-bottom: 1rpx solid #EEEEEE;
}

.main-title {
  display: block;
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-weight: 600;
  font-size: 36rpx;
  color: #1A1A1A;
  line-height: 48rpx;
  margin-bottom: 16rpx;
}

.sub-date {
  display: block;
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-weight: 400;
  font-size: 24rpx;
  color: #999999;
  line-height: 34rpx;
}

/* 内容区 */
.detail-content {
  width: 100%;
  overflow: hidden; /* 防止内容溢出白色卡片 */
}

/* 富文本包装器 - 严格限制内容 */
.rich-text-wrapper {
  width: 100%;
  max-width: 100%;
  overflow: hidden;
  box-sizing: border-box;
}

.rich-text-wrapper rich-text {
  display: block;
  width: 100%;
}

/* 图片点击提示 */
.image-hint {
  margin-top: 20rpx;
  padding: 16rpx 0;
  text-align: center;
  border-top: 1rpx solid #EEEEEE;
}

.hint-text {
  font-size: 24rpx;
  color: #999999;
}

/* 加载状态 */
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

/* 底部安全区域 */
.bottom-safe-area {
  width: 100%;
  flex-shrink: 0;
}
</style>