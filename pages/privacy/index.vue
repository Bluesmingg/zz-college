<template>
  <view class="privacy-page content-page">
    <!-- 导航栏 -->
    <view class="header" :style="{ paddingTop: statusBarHeight + 'px' }">
    <view class="back-btn" @click="goBack">
      <image class="back-icon" src="/static/image/返回.png" mode="aspectFit" />
    </view>
      <text class="header-title">隐私政策</text>
      <view class="header-placeholder"></view>
    </view>
    
    <view class="content" :style="{ marginTop: (statusBarHeight + navBarHeight) + 'px' }">
      <view class="section">
        <view class="section-title">一、引言</view>
        <view class="section-content">
          南宁学院招生小程序（以下简称"本小程序"）非常重视用户的隐私保护。本隐私政策旨在向您说明我们如何收集、使用、存储和保护您的个人信息。请您在使用本小程序前仔细阅读本政策。
        </view>
      </view>
      
      <view class="section">
        <view class="section-title">二、我们收集的信息</view>
        <view class="section-content">
          为了向您提供服务，我们可能会收集以下信息：
        </view>
        <view class="section-list">
          <view class="list-item">1. <text class="highlight">身份信息</text>：包括姓名、身份证号（用于录取查询身份验证）</view>
          <view class="list-item">2. <text class="highlight">联系信息</text>：包括手机号码、电子邮箱</view>
          <view class="list-item">3. <text class="highlight">微信信息</text>：包括微信昵称、头像、OpenID</view>
          <view class="list-item">4. <text class="highlight">设备信息</text>：包括设备型号、操作系统版本、微信版本</view>
          <view class="list-item">5. <text class="highlight">使用信息</text>：包括您浏览的页面、点击的按钮、搜索记录</view>
        </view>
      </view>
      
      <view class="section">
        <view class="section-title">三、信息使用目的</view>
        <view class="section-content">
          我们收集您的信息主要用于以下目的：
        </view>
        <view class="section-list">
          <view class="list-item">1. 验证您的身份，提供录取查询服务</view>
          <view class="list-item">2. 处理您的进校预约申请</view>
          <view class="list-item">3. 向您推送招生相关信息和通知</view>
          <view class="list-item">4. 改进我们的服务质量和用户体验</view>
          <view class="list-item">5. 响应您的咨询和反馈</view>
        </view>
      </view>
      
      <view class="section">
        <view class="section-title">四、信息存储与保护</view>
        <view class="section-content">
          我们采用行业标准的加密技术和安全措施来保护您的个人信息。您的数据存储在安全的服务器上，仅授权人员可以访问。我们会定期审查我们的信息收集、存储和处理实践，以防止未经授权的访问、篡改、披露或销毁。
        </view>
      </view>
      
      <view class="section">
        <view class="section-title">五、信息共享</view>
        <view class="section-content">
          我们不会向第三方出售您的个人信息。仅在以下情况下，我们可能会共享您的信息：
        </view>
        <view class="section-list">
          <view class="list-item">1. 获得您的明确同意</view>
          <view class="list-item">2. 应法律法规要求或政府部门要求</view>
          <view class="list-item">3. 为保护我们的合法权益或用户安全</view>
        </view>
      </view>
      
      <view class="section">
        <view class="section-title">六、您的权利</view>
        <view class="section-content">
          您拥有以下权利：
        </view>
        <view class="section-list">
          <view class="list-item">1. 访问和查看您的个人信息</view>
          <view class="list-item">2. 要求更正不准确的个人信息</view>
          <view class="list-item">3. 要求删除您的个人信息</view>
          <view class="list-item">4. 撤回您的授权同意</view>
        </view>
      </view>
      
      <view class="section">
        <view class="section-title">七、未成年人保护</view>
        <view class="section-content">
          我们特别重视未成年人的个人信息保护。如果您是未成年人，请在使用本小程序前征得监护人的同意。监护人应指导未成年人使用我们的服务，并对其个人信息保护负责。
        </view>
      </view>
      
      <view class="section">
        <view class="section-title">八、政策更新</view>
        <view class="section-content">
          我们可能会不时更新本隐私政策。更新后的政策将在本页面发布，重大变更我们会通过公告或弹窗通知您。继续使用本小程序即表示您同意更新后的政策。
        </view>
      </view>
      
      <view class="section">
        <view class="section-title">九、联系我们</view>
        <view class="section-content">
          如果您对本隐私政策有任何疑问或建议，请通过以下方式联系我们：
        </view>
        <view class="section-list">
          <view class="list-item">电话：0771-5339888</view>
          <view class="list-item">邮箱：ghyhzc@unn.edu.cn</view>
          <view class="list-item">地址：广西壮族自治区南宁市龙亭路8号</view>
        </view>
      </view>
      
      <view class="section">
        <view class="section-title">十、生效日期</view>
        <view class="section-content">
          本隐私政策自2026年4月10日起生效。
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      statusBarHeight: 0,
      navBarHeight: 44
    }
  },
  onLoad() {
    const headerInfo = uni.getStorageSync('headerInfo') || {}
    this.statusBarHeight = headerInfo.statusBarHeight || 0
    this.navBarHeight = headerInfo.navBarHeight || 44
  },
  methods: {
    goBack() {
      uni.navigateBack()
    }
  }
}
</script>

<style lang="scss" scoped>
.privacy-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  background: linear-gradient(135deg, #00618E 0%, #1C56BB 100%);
  z-index: 100;
  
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

  
  .header-title {
    flex: 1;
    text-align: center;
    color: #fff;
    font-size: 17px;
    font-weight: 600;
  }
  
  .header-placeholder {
    width: 32px;
  }
}

.content {
  padding: 20px 16px 40px;
}

.section {
  margin-bottom: 24px;
  background: #fff;
  padding: 16px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  
  &:last-child {
    margin-bottom: 0;
  }
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #00618E;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
}

.section-content {
  font-size: 14px;
  color: #333;
  line-height: 1.8;
  text-align: justify;
}

.section-list {
  margin-top: 12px;
}

.list-item {
  font-size: 14px;
  color: #333;
  line-height: 1.8;
  margin-bottom: 8px;
  text-align: justify;
  
  &:last-child {
    margin-bottom: 0;
  }
}

.highlight {
  color: #00618E;
  font-weight: 500;
}
</style>