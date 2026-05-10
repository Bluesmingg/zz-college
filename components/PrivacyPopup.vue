<template>
  <view class="privacy-popup" v-if="visible" @click="handleMaskClick">
    <view class="popup-content" @click.stop>
      <!-- 标题 -->
      <view class="popup-header">
        <text class="popup-title">隐私政策提示</text>
      </view>
      
      <!-- 内容 -->
      <view class="popup-body">
        <view class="privacy-text">
          <text>感谢您使用南宁学院招生小程序！</text>
        </view>
        <view class="privacy-text">
          <text>我们非常重视您的隐私保护。在使用我们的服务前，请您仔细阅读并同意</text>
          <text class="link" @click="goToAgreement">《用户服务协议》</text>
          <text>和</text>
          <text class="link" @click="goToPrivacy">《隐私政策》</text>
          <text>。</text>
        </view>
        <view class="privacy-text">
          <text>我们将根据协议内容收集、使用和保护您的个人信息，包括：</text>
        </view>
        <view class="privacy-list">
          <view class="privacy-item">
            <text class="dot">•</text>
            <text>身份信息（用于录取查询验证）</text>
          </view>
          <view class="privacy-item">
            <text class="dot">•</text>
            <text>微信公开信息（昵称、头像等）</text>
          </view>
          <view class="privacy-item">
            <text class="dot">•</text>
            <text>设备信息（用于服务优化）</text>
          </view>
        </view>
      </view>
      
      <!-- 按钮 -->
      <view class="popup-footer">
        <view class="btn btn-disagree" @click="handleDisagree">
          <text>不同意</text>
        </view>
        <view class="btn btn-agree" @click="handleAgree">
          <text>同意并继续</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'PrivacyPopup',
  props: {
    visible: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    // 点击遮罩关闭
    handleMaskClick() {
      // 点击遮罩不允许关闭，必须做出选择
      // this.$emit('close')
    },
    
    // 不同意
    handleDisagree() {
      uni.showModal({
        title: '提示',
        content: '您需要同意《用户服务协议》和《隐私政策》才能继续使用本小程序。是否查看协议详情？',
        confirmText: '查看协议',
        cancelText: '退出',
        success: (res) => {
          if (res.confirm) {
            // 跳转到协议页面
            uni.navigateTo({
              url: '/pages/agreement/index'
            })
          } else {
            // 用户选择退出，可以退出小程序
            // #ifdef MP-WEIXIN
            wx.exitMiniProgram()
            // #endif
          }
        }
      })
    },
    
    // 同意
    handleAgree() {
      // 保存同意状态
      uni.setStorageSync('PRIVACY_AGREED', true)
      uni.setStorageSync('PRIVACY_AGREE_TIME', Date.now())
      this.$emit('agree')
    },
    
    // 跳转到用户协议
    goToAgreement() {
      uni.navigateTo({
        url: '/pages/agreement/index'
      })
    },
    
    // 跳转到隐私政策
    goToPrivacy() {
      uni.navigateTo({
        url: '/pages/privacy/index'
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.privacy-popup {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.popup-content {
  width: 80%;
  max-width: 320px;
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
}

.popup-header {
  padding: 20px 20px 12px;
  text-align: center;
  
  .popup-title {
    font-size: 18px;
    font-weight: 600;
    color: #333;
  }
}

.popup-body {
  padding: 0 20px 16px;
  max-height: 300px;
  overflow-y: auto;
}

.privacy-text {
  font-size: 14px;
  color: #666;
  line-height: 1.8;
  margin-bottom: 8px;
  text-align: justify;
}

.link {
  color: #00618E;
  text-decoration: underline;
}

.privacy-list {
  margin-top: 8px;
  padding-left: 8px;
}

.privacy-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 6px;
  font-size: 13px;
  color: #666;
  line-height: 1.6;
  
  .dot {
    margin-right: 6px;
    color: #00618E;
  }
}

.popup-footer {
  display: flex;
  border-top: 1px solid #f0f0f0;
  
  .btn {
    flex: 1;
    padding: 14px 0;
    text-align: center;
    font-size: 15px;
    
    &-disagree {
      color: #666;
      border-right: 1px solid #f0f0f0;
    }
    
    &-agree {
      color: #00618E;
      font-weight: 600;
    }
    
    &:active {
      background: #f5f5f5;
    }
  }
}
</style>