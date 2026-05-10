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
        <text class="header-title">全景校园</text>
        <view class="header-placeholder"></view>
      </view>
    </view>

    <!-- 内容区 -->
    <view class="content">
      <!-- 全屏背景 -->
      <image class="bg-content" src="/static/image/contactUs/矩形 214.png" mode="aspectFill" />
      
      <!-- 滚动内容 -->
      <scroll-view class="scroll-area" scroll-y="true" enhanced="true" show-scrollbar="false">
        <view class="content-inner">
          <!-- 引导卡片 -->
          <view class="guide-card">
            <!-- 标题 -->
            <text class="guide-title">360° 全景校园</text>
            <text class="guide-desc">沉浸式体验南宁学院校园风光</text>
            
            <!-- 二维码区域 -->
            <view class="qr-section">
              <image class="qr-code" :src="qrCodeUrl" mode="aspectFit" @click="previewQR" show-menu-by-longpress></image>
              <text class="qr-hint">截图或长按二维码识别</text>
            </view>
            
            <!-- 操作按钮 -->
            <view class="btn-group">
              <button class="btn btn-primary" @click="copyAndOpen">复制链接</button>
            </view>
            
            <!-- 提示信息 -->
            <view class="tips">
              <text class="tips-title">使用说明：</text>
              <view class="tips-list">
                <text class="tips-item">1. 截图保存上方二维码</text>
                <text class="tips-item">2. 使用微信扫一扫识别二维码</text>
                <text class="tips-item">3. 即可在微信内浏览全景VR</text>
                <text class="tips-item">4. 支持手机陀螺仪，转动手机可360°查看</text>
              </view>
            </view>
          </view>
          
          <!-- 底部安全区域 -->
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
      vrUrl: 'https://www.720yun.com/t/bfcjOOsyry7?from=singlemessage&isappinstalled=1&pano_id=3167555',
      qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=' + encodeURIComponent('https://www.720yun.com/t/bfcjOOsyry7?from=singlemessage&isappinstalled=1&pano_id=3167555')
    }
  },
  onLoad() {
    const systemInfo = uni.getSystemInfoSync()
    this.statusBarHeight = systemInfo.statusBarHeight || 20
    if (systemInfo.safeArea) {
      this.bottomSafeHeight = systemInfo.screenHeight - systemInfo.safeArea.bottom
    } else {
      this.bottomSafeHeight = 0
    }
  },
  methods: {
    goBack() {
      uni.navigateBack({
        fail: () => {
          uni.switchTab({ url: '/pages/index/index' })
        }
      })
    },
    
    // 复制链接并提示打开浏览器
    copyAndOpen() {
      uni.setClipboardData({
        data: this.vrUrl,
        success: () => {
          uni.showModal({
            title: '链接已复制',
            content: '请打开手机浏览器，在地址栏粘贴链接访问全景校园',
            showCancel: false,
            confirmText: '我知道了'
          })
        }
      })
    },
    
    // 预览二维码
    previewQR() {
      uni.previewImage({
        urls: [this.qrCodeUrl],
        current: this.qrCodeUrl
      })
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
  position: relative;
}

.back-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10rpx;
}

.back-icon {
  width: 40rpx;
  height: 40rpx;
}

.back-text {
  font-size: 28rpx;
  color: #FFFFFF;
  margin-left: 8rpx;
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
  padding: 40rpx 32rpx;
}

/* 引导卡片 */
.guide-card {
  background: #FFFFFF;
  border-radius: 20rpx;
  padding: 40rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.vr-preview {
  width: 200rpx;
  height: 200rpx;
  background: linear-gradient(135deg, #1C56BB 0%, #00618E 100%);
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 32rpx;
}

.vr-icon {
  width: 140rpx;
  height: 140rpx;
}

.guide-title {
  font-size: 36rpx;
  font-weight: 600;
  color: #1A1A1A;
  margin-bottom: 12rpx;
}

.guide-desc {
  font-size: 26rpx;
  color: #666666;
  margin-bottom: 40rpx;
}

/* 二维码区域 */
.qr-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 40rpx;
  padding: 30rpx;
  background: #F8FAFC;
  border-radius: 16rpx;
  width: 100%;
  box-sizing: border-box;
}

.qr-code {
  width: 300rpx;
  height: 300rpx;
  margin-bottom: 20rpx;
}

.qr-hint {
  font-size: 26rpx;
  color: #999999;
}

/* 按钮组 */
.btn-group {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 20rpx;
  margin-bottom: 40rpx;
}

.btn {
  width: 100%;
  height: 88rpx;
  line-height: 88rpx;
  border-radius: 44rpx;
  font-size: 30rpx;
  font-weight: 500;
  border: none;
}

.btn-primary {
  background: linear-gradient(135deg, #1C56BB 0%, #00618E 100%);
  color: #FFFFFF;
}

.btn-secondary {
  background: #F0F3F5;
  color: #1C56BB;
}

.btn:active {
  opacity: 0.8;
}

/* 提示信息 */
.tips {
  width: 100%;
  background: #F8FAFC;
  border-radius: 16rpx;
  padding: 24rpx;
}

.tips-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #1A1A1A;
  margin-bottom: 16rpx;
  display: block;
}

.tips-list {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}

.tips-item {
  font-size: 26rpx;
  color: #666666;
  line-height: 40rpx;
}

.bottom-safe-area {
  width: 100%;
  flex-shrink: 0;
}
</style>
