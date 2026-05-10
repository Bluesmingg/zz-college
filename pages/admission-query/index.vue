<template>
  <view class="page">
    <!-- 状态栏占位 -->
    <view class="status-bar" :style="{ height: statusBarHeight + 'px' }"></view>
    
    <!-- 顶部标题区域 -->
    <view class="header-area">
      <view class="header">
        <text class="header-title">录取查询</text>
      </view>
    </view>

    <!-- 内容区域 -->
    <view class="content">
      <!-- 全屏铺满背景图 -->
      <image class="bg-content" src="/static/image/contactUs/矩形 214.png" mode="aspectFill" />

      <!-- 内容区 -->
      <view class="content-inner">
          <!-- 页面主体内容 -->
          <view class="query-container">
            <!-- Logo -->
            <image class="logo-image" src="/static/image/admissionInquiry/logo.png" mode="widthFix" />
            
            <!-- 表单区域 -->
            <view class="form-container">
              <!-- 姓名/考生号输入框 -->
              <view class="input-wrapper">
                <image class="input-icon" src="/static/image/admissionInquiry/个人.png" mode="widthFix" />
                <input 
                  class="form-input" 
                  type="text" 
                  v-model="formData.nameOrNumber" 
                  placeholder="请输入姓名或考生号"
                  placeholder-style="color: #999999; font-size: 28rpx;"
                  @input="validateName"
                />
              </view>
              
              <!-- 身份证号输入框 -->
              <view class="input-wrapper" style="margin-top: 78rpx;">
                <image class="input-icon" src="/static/image/admissionInquiry/身份证号.png" mode="widthFix" />
                <input 
                  class="form-input" 
                  type="text" 
                  v-model="formData.idCard" 
                  placeholder="请输入身份证号"
                  placeholder-style="color: #999999; font-size: 28rpx;"
                  @input="validateIdCard"
                />
              </view>
              
              <!-- 隐私政策勾选 -->
              <view class="privacy-agreement">
                <view class="checkbox-wrapper" @click="toggleAgreement">
                  <view class="checkbox" :class="{ checked: hasAgreed }">
                    <text v-if="hasAgreed" class="check-icon">✓</text>
                  </view>
                  <text class="agreement-text">
                    我已阅读并同意
                    <text class="link" @click.stop="goToAgreement">《用户服务协议》</text>
                    和
                    <text class="link" @click.stop="goToPrivacy">《隐私政策》</text>
                  </text>
                </view>
              </view>
              
              <!-- 提交按钮 -->
              <button 
                class="submit-btn" 
                :class="{ disabled: !canSubmit }"
                @click="handleSubmit"
              >
                提交
              </button>
            </view>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 自定义Tabbar -->
    <custom-tabbar :current="2"></custom-tabbar>
</template>

<script>
export default {
  data() {
    return {
      statusBarHeight: 0,
      formData: {
        nameOrNumber: '',
        idCard: ''
      },
      hasAgreed: false  // 是否同意隐私政策
    }
  },
  computed: {
    // 是否可以提交
    canSubmit() {
      return this.hasAgreed && 
             this.formData.nameOrNumber.trim() && 
             this.formData.idCard.trim()
    }
  },
  onLoad() {
    const systemInfo = uni.getSystemInfoSync()
    this.statusBarHeight = systemInfo.statusBarHeight || 20
  },
  methods: {
    // 切换同意状态
    toggleAgreement() {
      this.hasAgreed = !this.hasAgreed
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
    },
    
    async handleSubmit() {
      // 表单验证
      if (!this.hasAgreed) {
        uni.showToast({ title: '请先同意用户服务协议和隐私政策', icon: 'none' })
        return
      }
      if (!this.formData.nameOrNumber.trim()) {
        uni.showToast({ title: '请输入姓名或考生号', icon: 'none' })
        return
      }
      if (!this.formData.idCard.trim()) {
        uni.showToast({ title: '请输入身份证号', icon: 'none' })
        return
      }
      
      uni.showLoading({
        title: '查询中...',
        mask: true
      })
      
      try {
        // 调用登录/查询接口
        // 成功时返回 data，失败时 throw { code, msg }
        const data = await this.$http.post('/app-api/app/admissionMiniApp/login', {
          nameOrStudentId: this.formData.nameOrNumber,
          idCard: this.formData.idCard
        })
        console.log('查询成功数据:', data)
        uni.hideLoading()
        
        // 查询成功，跳转到结果页面
        uni.navigateTo({
          url: `/pages/admission-result/index?studentName=${encodeURIComponent(data.studentName || '')}&studentId=${encodeURIComponent(data.studentId || '')}&enrollmentType=${encodeURIComponent(data.enrollmentType || '')}&major=${encodeURIComponent(data.major || '')}`
        })
        
        // 清空表单
        this.formData = {
          nameOrNumber: '',
          idCard: ''
        }
      } catch (error) {
        uni.hideLoading()
        console.error('查询失败:', error)
        const errorMsg = error.msg || error.message || '查询失败，请重试'
        uni.showToast({ title: errorMsg, icon: 'none', duration: 3000 })
      }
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

.status-bar {
  width: 100%;
  background: #164596;
}

.header-area {
  background: #164596;
  flex-shrink: 0;
}

.header {
  padding: 20rpx 32rpx 28rpx;
  display: flex;
  justify-content: center;
  align-items: center;
}

.header-title {
  font-size: 36rpx;
  color: #FFFFFF;
  font-weight: 700;
  text-align: center;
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
  object-fit: cover;
}

.content-inner {
  position: relative;
  z-index: 1;
  padding: 28rpx 32rpx;
  min-height: 100%;
  display: flex;
  flex-direction: column;
}

/* 查询容器 */
.query-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  position: relative;
}

/* Logo样式 */
.logo-image {
  position: absolute;
  width: 180rpx;
  height: 180rpx;
  left: 254rpx;
  top: 104rpx;
  z-index: 2;
}

/* 表单容器 */
.form-container {
  width: 100%;
  max-width: 554rpx;
  margin-top: 400rpx; /* Logo下方留出空间 */
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* 输入框包装 */
.input-wrapper {
  width: 554rpx;
  height: 68rpx;
  background: #FFFFFF;
  border-radius: 72rpx;
  border: 2rpx solid #E5E8EB;
  display: flex;
  align-items: center;
  padding: 0 32rpx;
  position: relative;
}

/* 输入框图标 */
.input-icon {
  width: 40rpx;
  height: 40rpx;
  margin-right: 24rpx;
  flex-shrink: 0;
}

/* 表单输入框 */
.form-input {
  flex: 1;
  height: 100%;
  font-size: 28rpx;
  color: #333333;
  font-family: 'HarmonyOS Sans SC', sans-serif;
  background: transparent;
  border: none;
  outline: none;
}

.form-input::placeholder {
  color: #999999;
}

/* 提交按钮 */
.submit-btn {
  width: 554rpx;
  height: 88rpx;
  background: #1C56BB;
  border-radius: 72rpx;
  border: none;
  color: #FFFFFF;
  font-size: 32rpx;
  font-weight: 600;
  font-family: 'HarmonyOS Sans SC', sans-serif;
  margin-top: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.3s;
}

.submit-btn:active {
  background: #0A3D8C;
}

.submit-btn.disabled {
  background: #CCCCCC;
  color: #999999;
  pointer-events: none;
}

/* 隐私政策勾选 */
.privacy-agreement {
  width: 574rpx;
  margin-top: 40rpx;
}

.checkbox-wrapper {
  display: flex;
  align-items: flex-start;
}

.checkbox {
  width: 24rpx;
  height: 24rpx;
  border: 1rpx solid #1C56BB;
  border-radius: 6rpx;
  margin-right: 12rpx;
  margin-top: 4rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.2s;
}

.checkbox.checked {
  background: #1C56BB;
  border-color: #1C56BB;
}

.check-icon {
  color: #FFFFFF;
  font-size: 20rpx;
  font-weight: bold;
}

.agreement-text {
  font-size: 24rpx;
  color: #666666;
  line-height: 1.6;
  flex: 1;
}

.agreement-text .link {
  color: #1C56BB;
  text-decoration: underline;
}

/* 错误提示 */
.error-text {
  color: #FF3B30;
  font-size: 24rpx;
  margin-top: 12rpx;
  text-align: left;
  width: 100%;
  padding-left: 32rpx;
  font-family: 'HarmonyOS Sans SC', sans-serif;
}
</style>