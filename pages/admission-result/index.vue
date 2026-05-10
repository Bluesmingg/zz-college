<template>
  <view class="page">
    <!-- 内容区域 -->
    <view class="content">
      <!-- 全屏铺满背景图 -->
      <image class="bg-content" src="https://cdn.gxhuizhao.com/20260414/a74e631a-d7b1-43b9-9d42-3fbf960a3091_1776156713365.png" mode="aspectFill" />
      <!-- <image class="bg-content" src="/static/image/admissionInquiry/组 436.png" mode="aspectFill" /> -->

      <!-- 内容区 -->
      <view class="content-inner">
          <!-- 录取结果内容 -->
          <view class="result-container">
            <!-- 标题 -->
            <view class="result-title">
              <text class="title-text">恭喜你已被我校</text>
              <text class="title-highlight">录取！</text>
            </view>
            
            <!-- 录取信息 -->
            <view class="info-container">
              <!-- 第一行：姓名 -->
              <view class="info-row">
                <view class="info-label">
                  <text class="label-text">姓名：</text>
                </view>
                <view class="info-value">
                  <text class="value-text">{{admissionInfo.studentName}}</text>
                </view>
              </view>
              
              <!-- 第二行：考生号 -->
              <view class="info-row">
                <view class="info-label">
                  <text class="label-text">考生号：</text>
                </view>
                <view class="info-value">
                  <text class="value-text">{{admissionInfo.studentId}}</text>
                </view>
              </view>
              
              <!-- 第三行：招生类型 -->
              <view class="info-row">
                <view class="info-label">
                  <text class="label-text">招生类型：</text>
                </view>
                <view class="info-value">
                  <text class="value-text">{{admissionInfo.enrollmentType}}</text>
                </view>
              </view>
              
              <!-- 第四行：录取专业 -->
              <view class="info-row">
                <view class="info-label">
                  <text class="label-text">录取专业：</text>
                </view>
                <view class="info-value">
                  <text class="value-text">{{admissionInfo.major}}</text>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>
</template>

<script>
export default {
  data() {
    return {
      // 录取信息
      admissionInfo: {
        studentName: '',
        studentId: '',
        enrollmentType: '',
        major: ''
      }
    }
  },
  onLoad(options) {
    // 获取从查询页面传入的参数
    if (options.studentName) this.admissionInfo.studentName = decodeURIComponent(options.studentName)
    if (options.studentId) this.admissionInfo.studentId = decodeURIComponent(options.studentId)
    if (options.enrollmentType) this.admissionInfo.enrollmentType = decodeURIComponent(options.enrollmentType)
    if (options.major) this.admissionInfo.major = decodeURIComponent(options.major)
  },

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
}

/* 内容区域 */
.content {
  flex: 1;
  position: relative;
  background: transparent;
}

.bg-content {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  z-index: 0;
  object-fit: cover;
}

.content-inner {
  position: relative;
  z-index: 1;
  padding: 40rpx 32rpx 32rpx;
}

/* 录取结果容器 */
.result-container {
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* 标题 */
.result-title {
  margin-top: 664rpx; /* 332px → 664rpx */
  margin-bottom: 100rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: nowrap;
}

.title-text {
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-weight: 700;
  font-size: 44rpx; /* 22px → 44rpx */
  color: #3D3D3D;
  line-height: 32rpx; /* 26px → 52rpx */
  letter-spacing: 4rpx; /* 2px → 4rpx */
  text-align: center;
}

.title-highlight {
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-weight: 700;
  font-size: 44rpx; /* 22px → 44rpx */
  color: #AC1B19;
  line-height: 32rpx; /* 26px → 52rpx */
  letter-spacing: 4rpx; /* 2px → 4rpx */
  text-align: center;
}

/* 信息容器 */
.info-container {
  width: 100%;
  max-width: 600rpx;
}

/* 信息行：flex布局，防止换行 */
.info-row {
  display: flex;
  align-items: baseline;
  margin-bottom: 32rpx;
  padding: 0 60rpx;
}

.info-row:last-child {
  margin-bottom: 0;
}

/* 标签：固定宽度，不换行 */
.info-label {
  flex-shrink: 0;
  width: 198rpx;
  text-align: left;
  white-space: nowrap;
}

/* 值：自适应，不换行 */
.info-value {
  flex: 1;
  min-width: 0;
  text-align: left;
  white-space: nowrap;
}

.label-text, .value-text {
  font-size: 40rpx; /* 20px → 40rpx */
  color: #3D3D3D;
  font-weight: 700;
  line-height: 86rpx; /* 63px → 126rpx */
  letter-spacing: 2rpx; /* 1px → 2rpx */
  text-align: left;
  white-space: nowrap; /* 不允许换行 */
}

 .value-text{
	 color: #3D3D3D;
	 font-weight: 400;
 }
</style>