<template>
	<web-view v-if="isShowWebView" src="https://answer1.eol.cn/fillmess/index?id=3394&smallprogram=schoolMinlpgms&ealocation="></web-view>
	<view class="page" v-else>
		<!-- 状态栏占位 -->
		<view class="status-bar" :style="{ height: statusBarHeight + 'px' }"></view>
		
		<!-- 自定义顶部标题区域 -->
		<view class="custom-header">
			<view class="custom-header-inner">
				<view class="back-btn" @click="goBack">
					<image class="back-icon" src="/static/image/返回.png" mode="aspectFit" />
				</view>
				<text class="custom-header-title">智能答疑</text>
				<view class="header-placeholder"></view>
			</view>
		</view>
	</view>
</template>

<script>
	import { throttle, useDebounce } from '@/utils/common'
	export default {
		data() {
			return {
				title: 'Hello',
				detail: '',
				isShowWebView: false,
				statusBarHeight: 0,
				activeTab: 0,
				questionList: [
					'南宁学院的校园环境怎么样？',
					'学校有哪些热门专业？',
					'学校的住宿条件如何？',
					'学费标准是多少？',
					'学校的就业率如何？'
				]
			}
		},
		onLoad() {
			const systemInfo = uni.getSystemInfoSync()
			this.statusBarHeight = systemInfo.statusBarHeight || 20
	
			const targetTime = new Date("2026-05-11T20:00:00+08:00").getTime();
			const now = Date.now();
      
			this.isShowWebView = now >= targetTime;

			if (!this.isShowWebView) {
				this.getData()
			}
		},
		methods: {
			async getData() {
				try {					
					const res = await this.$http.get('/app-api/cms/introduction/getJsonUrl', {tenantId: 1})
					if (res) {
						const rlt = await this.$http.get(res,{})
						if (rlt) {
							this.detail = rlt.content || ''
						}
					}
				} catch (err) {
					console.log(`函数error:`, err)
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
		// 自定义分享内容
		onShareAppMessage(res) {
		},
		// 若需要支持分享到朋友圈（微信小程序 2.11.3+）
		onShareTimeline() {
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
}

/* 自定义顶部标题区域 */
.custom-header {
  width: 100%;
  background: #164596;
}

.custom-header-inner {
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

.custom-header-title {
  font-size: 36rpx;
  color: #FFFFFF;
  font-weight: 700;
  text-align: center;
  font-family: 'HarmonyOS Sans SC', sans-serif;
}
</style>