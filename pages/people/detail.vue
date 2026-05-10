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
        <text class="header-title">人物介绍</text>
        <view class="header-placeholder">
        </view>
      </view>
    </view>

    <!-- 内容区域 -->
    <view class="content">
      <!-- 内容区 -->
      <view class="content-inner">
        <!-- 人物介绍主体卡片 -->
        <view class="person-card">
            <!-- 人物名称标签 -->
            <view class="person-header-section" v-if="personData.title">
              <text class="person-name-large">{{ personData.title }}</text>
              <text class="person-remark" v-if="personData.remark">{{ personData.remark }}</text>
            </view>

            <!-- 正文内容区 -->
            <view class="person-content">
              <!-- 加载中 -->
              <view v-if="loading" class="loading-state">
                <text class="loading-text">加载中...</text>
              </view>

              <!-- 空状态 -->
              <view v-else-if="!personData.content" class="empty-state">
                <text class="empty-text">暂无内容</text>
              </view>

              <!-- 内容区:头像左上,文字环绕 -->
              <view v-else class="content-with-avatar">
                <!-- 人物头像 -->
                <image
                  v-if="personData.imageUrl"
                  class="person-avatar-left"
                  :src="personData.imageUrl"
                  mode="aspectFill"
                />
                <!-- 富文本内容 -->
                <rich-text class="content-text" :nodes="fullContent"></rich-text>
              </view>
            </view>
          </view>

          <!-- 底部安全区域占位 -->
          <view class="bottom-safe-area" :style="{ height: bottomSafeHeight + 'px' }"></view>
        </view>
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

      personData: {
        title: '',
        imageUrl: '',
        remark: '',
        content: ''
      }
    }
  },
  computed: {
    fullContent() {
      if (!this.personData.content) return ''
      return this.formatRichText(this.personData.content)
    }
  },
  async onLoad(options) {
    // 获取系统信息
    const systemInfo = uni.getSystemInfoSync()
    this.statusBarHeight = systemInfo.statusBarHeight || 20
    if (systemInfo.safeArea) {
      this.bottomSafeHeight = systemInfo.screenHeight - systemInfo.safeArea.bottom
    } else {
      this.bottomSafeHeight = 0
    }

    // 获取传递的param
    const param = decodeURIComponent(options.param || '')
    
    // 获取基本信息（从列表页传递）
    if (options.title) {
      this.personData.title = decodeURIComponent(options.title)
    }
    if (options.imageUrl) {
      this.personData.imageUrl = decodeURIComponent(options.imageUrl)
    }
    if (options.remark) {
      this.personData.remark = decodeURIComponent(options.remark)
    }
    
    console.log('人物详情页参数:', { param, title: this.personData.title })
    
    // 如果有param，调接口获取详情内容
    if (param) {
      await this.loadPersonDetail(param)
    }
  },
  
  methods: {
    async loadPersonDetail(param) {
      this.loading = true
      try {
        console.log('调人物详情接口，参数:', param)
        
        const res = await this.$http.post('/app-api/cms/ducoment/get_json_url', { param })
        console.log('人物详情接口返回:', res)
        
        // 处理返回数据（可能需要二次请求）
        let data = res
        
        // 如果是URL字符串，二次请求
        if (typeof res === 'string' && res.trim().startsWith('http')) {
          console.log('检测到URL，二次请求:', res)
          const cdnRes = await this.$http.get(res)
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
        
        // 提取内容
        let contentHtml = ''
        if (typeof data === 'object' && data !== null) {
          contentHtml = data.content || data.data || data.result || data.text || ''
        } else if (typeof data === 'string') {
          contentHtml = data
        }
        
        console.log('提取的内容:', contentHtml ? contentHtml.substring(0, 200) : '空')
        
        if (contentHtml) {
          this.personData.content = contentHtml
        }
      } catch (err) {
        console.error('加载人物详情失败:', err)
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


    // 格式化富文本(处理样式)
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
  height: 100vh;
  min-height: 100vh;
  background: #164596;
  display: flex;
  flex-direction: column;
  padding-bottom: calc(120rpx + env(safe-area-inset-bottom));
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
  flex: 1;
  margin: 0 20rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.content {
  flex: 1;
  border-radius: 40rpx 40rpx 0 0;
  overflow-y: auto;
  position: relative;
  background: linear-gradient(to bottom, #C3ECFF, #01B3FF);
}

.content-inner {
  position: relative;
  z-index: 1;
  padding: 28rpx 32rpx 24rpx;
}

/* 人物介绍主体卡片 */
.person-card {
  width: 100%;
  background: #FFFFFF;
  border-radius: 20rpx;
  padding: 40rpx 32rpx;
  box-sizing: border-box;
  margin-bottom: 24rpx;
}

/* 人物名称标签 */
.person-header-section {
  margin-bottom: 30rpx;
  padding-bottom: 20rpx;
  border-bottom: 1rpx solid #EEEEEE;
  text-align: center;
}

.person-name-large {
  display: block;
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-weight: 600;
  font-size: 40rpx;
  color: #1C56BB;
  line-height: 52rpx;
  margin-bottom: 10rpx;
}

.person-remark {
  display: block;
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-weight: 400;
  font-size: 26rpx;
  color: #666666;
  line-height: 36rpx;
}

/* 内容区:头像左上,文字环绕 */
.content-with-avatar {
  width: 100%;
  overflow: hidden;
}

.person-avatar-left {
  float: left;
  width: 200rpx;
  height: 240rpx;
  border-radius: 12rpx;
  margin-right: 20rpx;
  margin-bottom: 10rpx;
}

.content-text {
  line-height: 1.8;
}

/* 正文内容 */
.person-content {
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