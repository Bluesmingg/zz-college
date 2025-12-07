<template>
	<view class="page p16">
		<!-- <image mode="widthFix" class="school-logo" src="https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250722/mini-program-home-logo-kj_1753172858482.png" alt="" /> -->
		<view class="" v-html="$formatRichTextImage(detail)"></view>
	</view>
</template>

<script>
	import { throttle, useDebounce } from '@/utils/common'
	export default {
		data() {
			return {
				detail: ''
			}
		},
		onLoad() {
			this.getData()
		},
		methods: {
			// 实例
			handleClick: throttle((txt, e) => {
			}, 300),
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
<style scoped lang="scss">
    page {
        padding-bottom: 140rpx;

    }
	.school-logo {
		// object-fit: contain;
		width: vw(223);
		height: auto
	}
</style>
