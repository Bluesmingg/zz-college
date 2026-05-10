<template>
  <view class="agreement-page content-page">
    <!-- 导航栏 -->
    <view class="header" :style="{ paddingTop: statusBarHeight + 'px' }">
    <view class="back-btn" @click="goBack">
      <image class="back-icon" src="/static/image/返回.png" mode="aspectFit" />
    </view>
      <text class="header-title">用户服务协议</text>
      <view class="header-placeholder"></view>
    </view>
    
    <view class="content" :style="{ marginTop: (statusBarHeight + navBarHeight) + 'px' }">
      <view class="section">
        <view class="section-title">一、协议范围</view>
        <view class="section-content">
          欢迎使用南宁学院招生小程序！本协议是您与南宁学院之间关于使用本小程序服务的协议。请您在使用本小程序前仔细阅读本协议的全部内容。
        </view>
      </view>
      
      <view class="section">
        <view class="section-title">二、账号注册与使用</view>
        <view class="section-content">
          2.1 您使用本小程序即表示您同意本协议的所有条款。
        </view>
        <view class="section-content">
          2.2 您授权我们获取您的微信公开信息（昵称、头像等）用于展示和身份识别。
        </view>
        <view class="section-content">
          2.3 您应妥善保管您的账号信息，对账号下的所有行为负责。
        </view>
        <view class="section-content">
          2.4 您不得将账号转让、出借或以任何方式让他人使用。
        </view>
      </view>
      
      <view class="section">
        <view class="section-title">三、服务内容</view>
        <view class="section-content">
          本小程序为您提供以下服务：
        </view>
        <view class="section-list">
          <view class="list-item">1. 学校招生信息浏览与查询</view>
          <view class="list-item">2. 录取结果查询</view>
          <view class="list-item">3. 进校参观预约</view>
          <view class="list-item">4. 招生简章与政策查看</view>
          <view class="list-item">5. 专业介绍与院系信息</view>
          <view class="list-item">6. 在线咨询与答疑</view>
        </view>
      </view>
      
      <view class="section">
        <view class="section-title">四、用户行为规范</view>
        <view class="section-content">
          您在使用本小程序时，应当遵守以下规定：
        </view>
        <view class="section-list">
          <view class="list-item">4.1 遵守中华人民共和国相关法律法规</view>
          <view class="list-item">4.2 不得发布违法违规、虚假或误导性信息</view>
          <view class="list-item">4.3 不得干扰本小程序的正常运行</view>
          <view class="list-item">4.4 不得侵犯他人合法权益</view>
          <view class="list-item">4.5 不得从事任何损害本小程序或学校利益的行为</view>
        </view>
      </view>
      
      <view class="section">
        <view class="section-title">五、隐私保护</view>
        <view class="section-content">
          5.1 我们重视您的隐私保护，具体保护措施请参阅《隐私政策》。
        </view>
        <view class="section-content">
          5.2 您同意我们按照《隐私政策》的规定收集、使用和保护您的个人信息。
        </view>
        <view class="section-content">
          5.3 未经您的同意，我们不会向第三方提供您的个人信息，法律法规另有规定的除外。
        </view>
      </view>
      
      <view class="section">
        <view class="section-title">六、免责声明</view>
        <view class="section-content">
          6.1 本小程序提供的招生信息仅供参考，具体以学校官方发布为准。
        </view>
        <view class="section-content">
          6.2 我们会尽力确保信息的准确性，但不保证信息的绝对完整和准确。
        </view>
        <view class="section-content">
          6.3 因不可抗力、系统维护、网络故障等原因造成的服务中断，我们不承担责任。
        </view>
        <view class="section-content">
          6.4 您因使用本小程序而产生的任何直接或间接损失，我们不承担责任，法律法规另有规定的除外。
        </view>
      </view>
      
      <view class="section">
        <view class="section-title">七、知识产权</view>
        <view class="section-content">
          7.1 本小程序的所有内容（包括但不限于文字、图片、视频、商标、标识等）的知识产权归广西科技大学所有。
        </view>
        <view class="section-content">
          7.2 未经我们书面许可，您不得复制、修改、传播、展示本小程序的任何内容。
        </view>
      </view>
      
      <view class="section">
        <view class="section-title">八、协议修改</view>
        <view class="section-content">
          8.1 我们有权根据需要不时修改本协议的内容。
        </view>
        <view class="section-content">
          8.2 修改后的协议将在本页面发布，重大变更我们会通过公告通知您。
        </view>
        <view class="section-content">
          8.3 您继续使用本小程序即表示您接受修改后的协议。
        </view>
      </view>
      
      <view class="section">
        <view class="section-title">九、协议终止</view>
        <view class="section-content">
          9.1 如您违反本协议的任何条款，我们有权终止向您提供服务。
        </view>
        <view class="section-content">
          9.2 您可随时停止使用本小程序并卸载。
        </view>
      </view>
      
      <view class="section">
        <view class="section-title">十、争议解决</view>
        <view class="section-content">
          10.1 本协议的订立、执行和解释均适用中华人民共和国法律。
        </view>
        <view class="section-content">
          10.2 因本协议引起的或与本协议有关的任何争议，双方应友好协商解决。
        </view>
        <view class="section-content">
          10.3 协商不成的，任何一方均可向广西科技大学所在地有管辖权的人民法院提起诉讼。
        </view>
      </view>
      
      <view class="section">
        <view class="section-title">十一、其他</view>
        <view class="section-content">
          11.1 本协议的任何条款被认定为无效或不可执行，不影响其他条款的效力。
        </view>
        <view class="section-content">
          11.2 本协议未尽事宜，按照国家相关法律法规执行。
        </view>
      </view>
      
      <view class="section">
        <view class="section-title">十二、联系方式</view>
        <view class="section-content">
          如您对本协议有任何疑问，请通过以下方式联系我们：
        </view>
        <view class="section-list">
          <view class="list-item">电话：0771-5339888</view>
          <view class="list-item">邮箱：ghyhzc@unn.edu.cn</view>
          <view class="list-item">地址：广西壮族自治区南宁市龙亭路8号</view>
        </view>
      </view>
      
      <view class="section">
        <view class="section-title">十三、生效日期</view>
        <view class="section-content">
          本协议自2026年4月10日起生效。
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
.agreement-page {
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
  margin-bottom: 8px;
  
  &:last-child {
    margin-bottom: 0;
  }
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
</style>