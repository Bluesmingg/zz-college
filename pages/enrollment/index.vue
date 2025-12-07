<template>
	<view class="content">
		sdddd 奇怪咯！
	</view>
	
	<tabbar :value="3"/>
</template>

<script>
	import tabbar from '../../wxcomponents/tabBars'
	export default {
		// 注册组件
		components: {
			tabbar
		},
		data() {
			return {
				title: 'Hello'
			}
		},
		onLoad() {

		},
		methods: {

		},
		// 自定义分享内容
		onShareAppMessage(res) {
		},
		// 若需要支持分享到朋友圈（微信小程序 2.11.3+）
		onShareTimeline() {
		}
	}
</script>

<style>
	.content {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.logo {
		height: 200rpx;
		width: 200rpx;
		margin-top: 200rpx;
		margin-left: auto;
		margin-right: auto;
		margin-bottom: 50rpx;
	}

	.text-area {
		display: flex;
		justify-content: center;
	}

	.title {
		font-size: 36rpx;
		color: #8f8f94;
	}
</style>
