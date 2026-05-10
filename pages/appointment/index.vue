<template>
  <view class="page">
    <!-- 状态栏占位 -->
    <view class="status-bar" :style="{ height: statusBarHeight + 'px' }"></view>
    
    <!-- 顶部标题区域 - 蓝色背景 -->
    <view class="header-area">
      <view class="header">
        <view class="back-btn" @click="goBack">
          <image class="back-icon" src="/static/image/返回.png" mode="aspectFit" />
        </view>
        <text class="header-title">进校预约</text>
        <view class="header-placeholder"></view>
      </view>
    </view>

    <!-- 内容区域 - 支持滚动 -->
    <view class="content">
      <!-- 全屏背景图（不会滚动，永远铺满） -->
      <image class="bg-content" src="/static/image/bg-content.png" />

      <!-- 可滚动内容 -->
      <scroll-view class="scroll-area" scroll-y="true">
        <view class="content-inner">
          <!-- 说明信息卡片 -->
          <view class="card-container">
            <view class="appointment-card info-card">
              <view class="info-header">
                <text class="info-title">进校预约</text>
              </view>
              <view class="info-content">
                <text class="info-text">校外车辆进校预约登记，入校请提前一天预约，以便工作人员录入系统</text>
              </view>
            </view>
          </view>
          
          <!-- 动态表单字段 -->
          <view class="card-container" v-if="fieldList.length > 0">
            <view 
              v-for="(item, index) in fieldList" 
              :key="item.id" 
              class="appointment-card"
              v-show="item.visible"
            >
              <view class="form-header">
                <text class="form-number start" v-if="item.required">*</text>
                <text class="form-number">{{ String(index + 1).padStart(2, '0') }}</text>
                <text class="form-label">{{ item.fieldLabel }}</text>
              </view>
              <view class="form-input-container">
                <!-- 文本输入 -->
                <input 
                  v-if="item.fieldType === 'text' || item.fieldType === 'number'"
                  class="form-input"
                  :placeholder="item.placeholder || '请输入'"
                  :value="formData[item.fieldName]"
                  @input="(e) => handleInput(item.fieldName, e.detail.value, item.fieldType)"
                  :type="item.fieldType === 'number' ? 'number' : 'text'"
                  placeholder-class="placeholder-style"
                />
                <!-- 多行文本 -->
                <textarea 
                  v-else-if="item.fieldType === 'textarea'"
                  class="form-textarea"
                  :placeholder="item.placeholder || '请输入'"
                  :value="formData[item.fieldName]"
                  @input="(e) => handleInput(item.fieldName, e.detail.value, item.fieldType)"
                  placeholder-class="placeholder-style"
                  auto-height
                />
                <!-- 日期选择器 -->
                <picker
                  v-else-if="item.fieldType === 'datetime' || item.fieldType === 'date'"
                  mode="date"
                  :value="formData[item.fieldName] || ''"
                  @change="(e) => handleInput(item.fieldName, e.detail.value, item.fieldType)"
                >
                  <view class="form-input picker-input" :class="{ 'placeholder': !formData[item.fieldName] }">
                    {{ formData[item.fieldName] || (item.placeholder || '请选择日期') }}
                  </view>
                </picker>
                <!-- 其他类型默认用 input -->
                <input 
                  v-else
                  class="form-input"
                  :placeholder="item.placeholder || '请输入'"
                  :value="formData[item.fieldName]"
                  @input="(e) => handleInput(item.fieldName, e.detail.value, item.fieldType)"
                  type="text"
                  placeholder-class="placeholder-style"
                />
              </view>
            </view>
          </view>
          
          <!-- 加载中 -->
          <view class="loading-state" v-if="fieldList.length === 0">
            <text class="loading-text">加载中...</text>
          </view>
          
          <!-- 隐私政策勾选 -->
          <view class="privacy-agreement" v-if="fieldList.length > 0">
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
          
          <view class="submit-container">
            <button class="submit-btn" :class="{ disabled: !canSubmit }" @click="handleSubmit">提交</button>
          </view>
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
      // 表单配置数据（从接口获取，预留）
      formConfig: null,
      // 动态表单数据
      formData: {},
      // 后端返回的字段列表
      fieldList: [],
      // 是否同意隐私政策
      hasAgreed: false
    }
  },
  computed: {
    // 是否可以提交
    canSubmit() {
      // 检查所有必填字段是否已填
      const requiredFieldsFilled = this.fieldList
        .filter(field => field.visible !== false && field.required)
        .every(field => {
          const value = this.formData[field.fieldName]
          return value !== undefined && value !== null && String(value).trim() !== ''
        })
      
      return this.hasAgreed && requiredFieldsFilled
    }
  },
  methods: {
    // 获取表单字段列表
    async fetchFieldList() {
      try {
        const res = await this.$http.get('/app-api/app/form/field-list?formId=1', {}, { 
          header: { 'tenant-id': 167 }
        })
        if (res.length !== 0) {
          // 存储字段列表
          this.fieldList = res || []
          console.log('表单字段列表长度:', this.fieldList.length)
          console.log('表单字段列表:', JSON.stringify(this.fieldList))
          
          // 初始化表单数据
          this.fieldList.forEach((field, index) => {
            console.log(`字段${index}:`, field.fieldName, field.fieldLabel, 'visible:', field.visible)
            if (field.visible !== false) {
              this.$set(this.formData, field.fieldName, field.defaultValue || '')
            }
          })
          
          console.log('formData:', this.formData)
        } else {
          console.error('获取字段列表失败:', res)
          uni.showToast({ title: res.msg || '加载表单失败', icon: 'none' })
        }
      } catch (error) {
        console.error('获取表单配置失败:', error)
        uni.showToast({ title: '加载表单失败', icon: 'none' })
      }
    },
    
    handleInput(field, value, fieldType) {
      // 根据字段类型处理输入
      if (fieldType === 'number' || field === 'phone' || field === 'contact_phone') {
        // 数字类型，只保留数字
        value = value.replace(/[^\d]/g, '')
      }
      this.$set(this.formData, field, value)
    },
    
    validateForm() {
      const errors = []
      
      this.fieldList.forEach(field => {
        if (!field.visible) return
        
        const value = this.formData[field.fieldName]
        
        // 必填验证
        if (field.required && !value) {
          errors.push(`请输入${field.fieldLabel}`)
          return
        }
        
        // 正则验证（跳过车牌号）
        if (value && field.validationRule && field.fieldName !== 'license_plate') {
          try {
            const regex = new RegExp(field.validationRule)
            if (!regex.test(value)) {
              errors.push(field.validationMessage || `${field.fieldLabel}格式不正确`)
            }
          } catch (e) {
            console.error('正则表达式错误:', e)
          }
        }
        
        // 长度验证
        if (value && field.minValue && value.length < parseInt(field.minValue)) {
          errors.push(`${field.fieldLabel}不能少于${field.minValue}个字符`)
        }
        if (value && field.maxValue && value.length > parseInt(field.maxValue)) {
          errors.push(`${field.fieldLabel}不能超过${field.maxValue}个字符`)
        }
      })
      
      return errors
    },
    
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
      // 检查是否同意隐私政策
      if (!this.hasAgreed) {
        uni.showToast({ title: '请先同意用户服务协议和隐私政策', icon: 'none' })
        return
      }
      
      const errors = this.validateForm()
      if (errors.length > 0) {
        uni.showToast({ title: errors[0], icon: 'none' })
        return
      }
      
      uni.showLoading({ title: '提交中...', mask: true })
      
      try {
        // 构造提交数据（formData 的 key 已经是后端 fieldName）
        const submitData = {
          id: Date.now(),
          formId: 1,
          submitData: { ...this.formData },
          remark: ''
        }
        
        const res = await this.$http.post('/app-api/app/form/submit', submitData)
        uni.hideLoading()
        
        if (res.code === 0) {
          uni.showToast({ title: '提交成功', icon: 'success' })
          // 清空表单数据
          this.formData = {}
          this.fieldList = []
          // 返回首页
          setTimeout(() => {
            uni.switchTab({
              url: '/pages/index/index'
            })
          }, 1500)
        } else {
          uni.showModal({
            title: '提交失败',
            content: res.msg || '请检查网络后重试',
            showCancel: false
          })
        }
      } catch (error) {
        uni.hideLoading()
        console.error('提交失败:', error)
        uni.showModal({
          title: '提交失败',
          content: '网络连接异常，请检查网络后重试',
          showCancel: false
        })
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
    }
  },
  onLoad() {
    try {
      const info = uni.getStorageSync('headerInfo')
      this.statusBarHeight = info?.statusBarHeight || uni.getSystemInfoSync().statusBarHeight || 20
    } catch (e) {
      this.statusBarHeight = 20
    }
    
    // 获取表单字段列表
    this.fetchFieldList()
  }
}
</script>

<style scoped>
:root {
  --input-font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', PingFang SC, Hiragino Sans GB, Microsoft YaHei, sans-serif;
  --input-font-weight: 400;
  --input-font-size: 26rpx;
  --input-color: #262525;
  --input-line-height: 30rpx;
}

.page {
  width: 100%;
  min-height: 100vh;
  background: #164596;
  display: flex;
  flex-direction: column;
}

.status-bar { width: 100%; background: #164596; }
.header-area { background: #164596; }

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

.header-title {
  font-size: 36rpx;
  color: #FFFFFF;
  font-weight: 700;
  text-align: center;
}

/* 内容层容器 */
.content {
  flex: 1;
  border-radius: 40rpx 40rpx 0 0;
  overflow: hidden;
  position: relative;
  background: transparent;
}

/* 🔥 全屏背景图：永远铺满，不会断、不会白 */
.bg-content {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  object-fit: cover;
}

/* 可滚动区域 */
.scroll-area {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
}

.content-inner {
  padding: 28rpx 32rpx;
}

/* 卡片样式 */
.card-container {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
  margin-bottom: 24rpx;
}
.appointment-card {
  background: #FFFFFF;
  border-radius: 32rpx;
  padding: 32rpx;
  box-shadow: 0 8rpx 24rpx rgba(0, 97, 142, 0.08);
  border: 1rpx solid rgba(0, 97, 142, 0.1);
  box-sizing: border-box;
}

.info-title { font-size: 36rpx; font-weight: 700; }
.info-text { font-size: 26rpx; line-height: 30rpx; }

.form-header { margin-bottom: 8rpx; display: flex; align-items: baseline; }
.form-number { font-size: 30rpx; color: #1C56BB; font-weight: 700; margin-right: 8rpx; }
.start{ color: red;}
.form-number:not(:first-child) { color: #1C56BB; margin-right: 8rpx; }
.form-label { font-size: 30rpx; font-weight: 700;margin-bottom: 16rpx; }

.form-hint { margin-bottom: 12rpx; }
.form-hint-text { font-size: 26rpx; color: #8E8D8D; padding-left: 44rpx; }

.form-input-container { padding: 0 44rpx; box-sizing: border-box; }
.form-input-container.no-hint { margin-top: 8rpx; }

.form-input, .form-textarea {
  width: 100%;
  padding: 0 16rpx;
  background: #F8F9FA;
  border: 1rpx solid #E5E8EB;
  border-radius: 12rpx;
  box-sizing: border-box;
  font-size: 26rpx;
}
.form-input { 
  min-height: 56rpx;
  height: auto;
  line-height: 1.5;
  padding: 12rpx 16rpx;
}
.form-textarea { 
  min-height: 120rpx;
  padding: 12rpx 16rpx;
}

.placeholder-style { 
  color: #8E8D8D; 
  font-size: 26rpx;
  line-height: normal;
}

.submit-container { margin: 40rpx 0; }
.submit-btn {
  width: 100%;
  height: 88rpx;
  background: #00618E;
  border-radius: 44rpx;
  font-size: 32rpx;
  color: #fff;
  font-weight: 600;
  line-height: 88rpx;
  text-align: center;
  border: none;
  transition: background-color 0.3s;
}

.submit-btn.disabled {
  background: #CCCCCC;
  color: #999999;
  pointer-events: none;
}

/* 隐私政策勾选 */
.privacy-agreement {
  margin: 20rpx 32rpx 0;
}

.checkbox-wrapper {
  display: flex;
  align-items: flex-start;
}

.checkbox {
  width: 32rpx;
  height: 32rpx;
  border: 2rpx solid #00618E;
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
  background: #00618E;
  border-color: #00618E;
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
  color: #00618E;
  text-decoration: underline;
}

/* 加载状态 */
.loading-state {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60rpx;
}

.loading-text {
  font-size: 28rpx;
  color: #999999;
}

/* placeholder 样式 */
.placeholder {
  color: #8E8D8D;
}

/* picker 输入框样式 */
.picker-input {
  display: flex;
  align-items: center;
}
</style>