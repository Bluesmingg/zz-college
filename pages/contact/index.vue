<template>
  <view class="page">
    <!-- 顶部标题区域 -->
    <view class="header-area">
      <!-- 状态栏占位 -->
      <view class="status-bar-placeholder" :style="{ height: statusBarHeight + 'px' }"></view>
      <view class="header">
        <text class="header-title">联系我们</text>
      </view>
    </view>

    <!-- 内容区域 -->
    <view class="content">
      <!-- 🔥 全屏铺满背景图（修复核心） -->
      <image class="bg-content" src="/static/image/contactUs/矩形 214.png" mode="aspectFill" />

      <!-- 内容区 -->
      <view class="content-inner">
          <!-- 5个栏目 -->
          <view class="contact-container">
            <!-- 第一栏：学校地址 -->
            <view class="contact-item">
              <view class="item-title">
                <text class="title-text">学校地址</text>
              </view>
              <view class="item-content-row">
                <view class="content-text">
                  <text class="content-detail">{{address}}</text>
                </view>
                <view class="action-button" @click="openNavigation">
                  <image class="action-icon" src="/static/image/contactUs/导航.png" mode="widthFix" />
                  <text class="action-text">导航</text>
                </view>
              </view>
            </view>
            
            <!-- 分割线 -->
            <view class="divider"></view>
            
            <!-- 第二栏：招生电话 -->
            <view class="contact-item">
              <view class="item-title">
                <text class="title-text">招生电话</text>
              </view>
              <!-- 动态渲染电话列表 -->
              <view 
                class="item-content-row" 
                v-for="(phone, index) in phoneList" 
                :key="index"
                :style="index > 0 ? 'margin-top: 12rpx;' : ''"
              >
                <view class="content-text">
                  <text class="content-detail">{{phone}}</text>
                </view>
                <view class="action-button" @click="makePhoneCall(phone)">
                  <image class="action-icon" src="/static/image/contactUs/电话(1).png" mode="widthFix" />
                  <text class="action-text">拨打</text>
                </view>
              </view>
            </view>
            
            <!-- 分割线 -->
            <view class="divider"></view>
            
            <!-- 第三栏：监督电话 -->
            <view class="contact-item">
              <view class="item-title">
                <text class="title-text">监督电话</text>
              </view>
              <!-- 动态渲染监督电话列表 -->
              <view 
                class="item-content-row" 
                v-for="(phone, index) in supervisionList" 
                :key="index"
                :style="index > 0 ? 'margin-top: 12rpx;' : ''"
              >
                <view class="content-text">
                  <text class="content-detail">{{phone}}</text>
                </view>
                <view class="action-button" @click="makePhoneCall(phone)">
                  <image class="action-icon" src="/static/image/contactUs/电话(1).png" mode="widthFix" />
                  <text class="action-text">拨打</text>
                </view>
              </view>
            </view>
            
            <!-- 分割线 -->
            <view class="divider"></view>
            
            <!-- 第四栏：电子邮箱 -->
            <view class="contact-item">
              <view class="item-title">
                <text class="title-text">电子邮箱</text>
              </view>
              <view class="item-content-single">
                <text class="content-detail">{{email}}</text>
              </view>
            </view>
            
            <!-- 分割线 -->
            <view class="divider"></view>
            
            <!-- 第五栏：学校网址 -->
            <view class="contact-item">
              <view class="item-title">
                <text class="title-text">学校网址</text>
              </view>
              <view class="item-content-single">
                <text class="content-detail url-text">{{website}}</text>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 自定义Tabbar -->
    <custom-tabbar :current="3"></custom-tabbar>
</template>

<script>
export default {
  data() {
    return {
      statusBarHeight: 0,
      // 联系信息数据
      address: '广西壮族自治区南宁市龙亭路8号',
      phoneList: ['', '0771-5332888'],
      supervisionList: ['12315', '0771-5531315'],
      email: 'ghyhzc@unn.edu.cn',
      website: 'https://www.nnxy.edu.cn',
      // 导航坐标
      latitude: 22.7497,
      longitude: 108.4520
    }
  },
  onLoad() {
    const systemInfo = uni.getSystemInfoSync()
    this.statusBarHeight = systemInfo.statusBarHeight || 20
    // 加载联系信息
    this.loadContactInfo()
  },
  methods: {
    // 加载联系信息
    async loadContactInfo() {
      try {
        console.log('开始加载联系信息...')
        const res = await this.$http.post('/app-api/cms/contact/get_json_url', {})
        console.log('联系信息接口返回:', res)
        
        // 如果返回的是URL字符串，需要二次请求
        let data = res
        if (typeof res === 'string' && res.trim().startsWith('http')) {
          console.log('检测到URL，二次请求:', res)
          const jsonRes = await this.$http.get(res, {})
          data = jsonRes
        }
        
        // 处理数据 - 接口返回数组格式
        if (Array.isArray(data)) {
          // 清空现有数据
          this.phoneList = []
          this.supervisionList = []
          
          // 遍历数组解析数据
          data.forEach(item => {
            if (item.infoType === 1) {
              // 文本类型
              if (item.title === '学校地址') {
                this.address = item.content
              } else if (item.title === '电子邮箱') {
                this.email = item.content
              } else if (item.title === '学校网址') {
                this.website = item.content
              }
            } else if (item.infoType === 2) {
              // 电话类型
              if (item.title === '招生电话') {
                this.phoneList.push(item.telNumber)
              } else if (item.title === '监督电话') {
                this.supervisionList.push(item.telNumber)
              }
            }
          })
          
          console.log('联系信息加载完成:', {
            address: this.address,
            phoneList: this.phoneList,
            supervisionList: this.supervisionList,
            email: this.email,
            website: this.website
          })
        }
      } catch (error) {
        console.error('加载联系信息失败:', error)
        // 使用默认数据，不提示错误
      }
    },
    
    // 打开导航
    openNavigation() {
      // 使用微信内置地图打开位置
      uni.openLocation({
        latitude: this.latitude,
        longitude: this.longitude,
        name: '南宁学院',
        address: this.address,
        success: () => {
          console.log('打开导航成功')
        },
        fail: (err) => {
          console.error('打开导航失败:', err)
          uni.showToast({ title: '打开导航失败', icon: 'none' })
        }
      })
    },
    // 拨打电话
    makePhoneCall(phoneNumber) {
      uni.makePhoneCall({
        phoneNumber: phoneNumber,
        success: () => {
          console.log('拨打电话成功:', phoneNumber)
        },
        fail: (err) => {
          console.error('拨打电话失败:', err)
          uni.showToast({ title: '拨打电话失败', icon: 'none' })
        }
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

.status-bar-placeholder {
  width: 100%;
  background: #164596;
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

/* ============================== */
/* 🔥 核心修复：背景全屏铺满 */
/* ============================== */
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
}

/* 联系容器 */
.contact-container {
  display: flex;
  flex-direction: column;
}

/* 每个联系栏目 */
.contact-item {
  padding: 34rpx 0 20rpx 0; /* 距离顶部17px = 34rpx，底部10px = 20rpx */
}

/* 栏目标题 */
.item-title {
  margin-bottom: 16rpx;
}

.title-text {
  font-size: 14px;
  color: #3D3D3D;
  font-weight: 700;
  line-height: 16px;
  font-family: 'HarmonyOS Sans SC', sans-serif;
}

/* 左右结构的内容行 */
.item-content-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* 单行内容 */
.item-content-single {
  display: flex;
}

/* 内容文字 */
.content-text {
  flex: 1;
  margin-right: 12rpx;
}

.content-detail {
  font-weight: 400;
  font-size: 12px;
  color: #3D3D3D;
  line-height: 14px;
  font-family: 'HarmonyOS Sans SC', sans-serif;
}

/* 网址特殊样式 */
.url-text {
  text-decoration: underline;
}

/* 操作按钮 */
.action-button {
  width: 63px;
  height: 21px;
  background: #1C56BB;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  flex-shrink: 0;
}

.action-icon {
  width: 16px;
  height: 16px;
}

.action-text {
  font-size: 12px;
  color: #FFFFFF;
  font-weight: 500;
  font-family: 'HarmonyOS Sans SC', sans-serif;
}

/* 分割线 */
.divider {
  height: 1px;
  background: #E5E5E5;
  margin: 20rpx 0 0 0;
}
</style>