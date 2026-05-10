<template>
  <view class="page">
    <!-- 状态栏占位 刘海屏全适配 -->
    <view class="status-bar" :style="{ height: statusBarHeight + 'px' }"></view>
    
    <!-- 顶部标题导航栏 -->
    <view class="header-area">
      <view class="header">
        <view class="back-btn" @click="goBack">
          <image class="back-icon" src="/static/image/返回.png" mode="aspectFit" />
        </view>
        <text class="header-title">{{ majorName }}</text>
        <view class="header-placeholder">
        </view>
      </view>
    </view>

    <!-- 内容区域 -->
    <view class="content">
      <!-- 全屏固定背景图 内容滚动背景保持不动 -->
      <image class="bg-content" src="/static/image/contactUs/矩形 214.png" mode="aspectFill" />

      <!-- 滚动内容区 -->
      <scroll-view class="scroll-area" scroll-y="true" enhanced="true" show-scrollbar="false">
        <view class="content-inner">
          <!-- 专业详情主体卡片 -->
          <view class="college-card">
            <!-- 专业名称标题 -->
            <view class="college-header-section" v-if="majorName">
              <text class="college-name-large">{{ majorName }}</text>
            </view>
            
            <!-- 正文内容 -->
            <view class="college-content">
              <!-- 加载中 -->
              <view v-if="loading" class="loading-state">
                <text class="loading-text">加载中...</text>
              </view>
              
              <!-- 空状态 -->
              <view v-else-if="!content" class="empty-state">
                <text class="empty-text">暂无内容</text>
              </view>
              
              <!-- 富文本内容 -->
              <rich-text v-else :nodes="content"></rich-text>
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
      majorName: '',
      majorParam: '',
      content: ''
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
    
    // 获取传递的专业名称
    this.majorName = decodeURIComponent(options.title || '')
    // 获取传递的参数
    this.majorParam = decodeURIComponent(options.param || '')
    console.log('专业详情页名称:', this.majorName, '参数:', this.majorParam)
    
    // 加载专业详情数据
    this.loadMajorData()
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
    
    async loadMajorData() {
      this.loading = true
      
      try {
        // 调用专业详情接口
        // 优先使用传入的参数，否则使用默认的参数构建方式
        let paramValue = ''
        if (this.majorParam) {
          paramValue = this.majorParam
          console.log('使用传入的参数:', paramValue)
        } else {
          paramValue = `categoryType=1&categoryId=${this.getMajorId(this.majorName)}`
          console.log('使用默认构建的参数:', paramValue)
        }
        
        const requestData = { param: paramValue }
        console.log('专业详情请求参数:', requestData)
        
        const res = await this.$http.post('/app-api/cms/ducoment/get_json_url', requestData)
        console.log('专业详情原始数据:', res)
        
        // 处理返回数据
        let data = res
        
        // 如果是字符串，尝试解析为JSON或作为URL
        if (typeof data === 'string') {
          if (data.trim().startsWith('http')) {
            console.log('专业详情：检测到URL链接，需要二次请求:', data)
            try {
              const cdnRes = await this.$http.get(data)
              console.log('专业详情：CDN返回的数据:', cdnRes)
              data = cdnRes
            } catch (cdnErr) {
              console.error('专业详情：请求CDN链接失败:', cdnErr)
              this.content = '<p style="color: #999; text-align: center;">加载内容失败，请重试</p>'
              return
            }
          } else {
            try {
              data = JSON.parse(data)
              console.log('专业详情：解析JSON字符串成功:', data)
            } catch (e) {
              console.error('专业详情：解析JSON失败:', e)
              this.content = this.formatRichText(data)
              return
            }
          }
        }
        
        // 如果返回的是对象，检查里面的字段是否是URL
        if (typeof data === 'object' && data !== null) {
          let possibleUrl = data.content || data.data || data.result || data.text || data.url || ''
          
          if (typeof possibleUrl === 'string' && possibleUrl.trim().startsWith('http')) {
            console.log('专业详情：从对象字段检测到URL链接:', possibleUrl)
            try {
              const cdnRes = await this.$http.get(possibleUrl)
              console.log('专业详情：CDN返回的数据:', cdnRes)
              data = cdnRes
            } catch (cdnErr) {
              console.error('专业详情：请求CDN链接失败:', cdnErr)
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
        
        console.log('专业详情提取的content:', contentHtml ? contentHtml.substring(0, 200) + '...' : '空')
        
        // 处理富文本内容
        if (contentHtml) {
          this.content = this.formatRichText(contentHtml)
        } else {
          this.content = '<p style="color: #999; text-align: center;">暂无内容</p>'
        }
      } catch (error) {
        console.error('获取专业详情失败:', error)
        this.content = '<p style="color: #999; text-align: center;">加载失败，请重试</p>'
      } finally {
        this.loading = false
      }
    },
    
    // 根据专业名称获取ID（简化版）
    getMajorId(name) {
      // 专业名称到ID的映射表
      const majorMap = {
        '计算机科学与技术': 1,
        '软件工程': 2,
        '土木工程': 3,
        '机械设计制造及其自动化': 4,
        '电气工程及其自动化': 5,
        '工商管理': 6,
        '会计学': 7,
        '食品科学与工程': 8
      }
      return majorMap[name] || 1
    },
    
    // 格式化富文本（处理样式）
    formatRichText(html) {
      if (!html) return ''
      
      // 确保是字符串
      let content = String(html)
      
      // 处理图片自适应
      content = content.replace(/<img/gi, '<img style="max-width: 100%; height: auto;"')
      
      // 强制应用的段落样式
      const forceStyle = 'font-family: HarmonyOS Sans SC, HarmonyOS Sans SC; font-weight: 400; font-size: 13px; color: #1A1A1A; line-height: 21px; letter-spacing: 1px; text-indent: 2em; text-align: justify; margin: 10rpx 0;'
      
      // 处理 p 标签
      content = content.replace(/<p[^>]*>/gi, `<p style="${forceStyle}">`)
      // 处理 div 标签
      content = content.replace(/<div[^>]*>/gi, `<div style="${forceStyle}">`)
      // 处理 span 标签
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
  padding: 28rpx 32rpx 0rpx;
}

/* 专业详情主体卡片 */
.college-card {
  width: 100%;
  background: #FFFFFF;
  border-radius: 20rpx;
  padding: 40rpx 32rpx;
  box-sizing: border-box;
  min-height: 80vh;
  margin-bottom: 24rpx;
}

/* 专业名称标题 */
.college-header-section {
  margin-bottom: 30rpx;
  padding-bottom: 20rpx;
  border-bottom: 1rpx solid #EEEEEE;
  text-align: center;
}

.college-name-large {
  display: block;
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-weight: 600;
  font-size: 40rpx;
  color: #1C56BB;
  line-height: 52rpx;
}

/* 正文内容 */
.college-content {
  width: 100%;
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