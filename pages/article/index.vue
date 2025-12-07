<template>
	<view class="content-page bsb p16">
		<view class="fz20 fw mt12">
			{{ data.title || '' }}
		</view>
		<p class="fz12 text-color-grey mt4">{{ data.createTime }}</p>
		<view class="line mt24 mb24"></view>
		<!-- <view class="detail-box br16 p12 fz14 lh22">
			这是一段文章摘要：技能特长生经我校审核、公示无异议后，于2024年3月底前在我校招生就业网公示，同时公示与获奖项目相关的专业或专业大类。
		</view> -->
		<view class="fz14 lh22 mt24" v-html="$formatRichTextImage(data.content)"></view>
	</view>
</template>

<script>
	import { throttle, useDebounce } from '@/utils/common'
	export default {
		data() {
			return {
				title: 'Hello',
				params: {
					param: '',
					redisKey: ''
				},
				data: {}
			}
		},
		onLoad(options) {
			let { documentId, redisKey } = options
			this.params = {
				param: `documentId=${documentId}`,
				redisKey
			}
			this.getData(this.params)
			
		},
		methods: {
			async getData(params) {
				const rlt = await this.$http.post('/app-api/cms/ducoment/get_json_url', params)
				if (rlt) {
					const res = await this.$http.get(rlt, {})
					if (res.openMode === 3) {
						wx.downloadFile({
						  url: res.filePath,
						  success: function (res) {
						    let filePath = res.tempFilePath;
						    wx.openDocument({
						      filePath: filePath,
						      showMenu: true,
						      success: function (res) {
						        console.log('打开文档成功');
						      }
						    });
						  },
						  fail: (err) => {
						    // 处理下载失败的情况
						  }
						})
					}
					this.data = res
				}
			},
			// 实例
			handleClick: throttle((txt, e) => {
			}, 300)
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
	.detail-box {
		background: #F0F3F5;
	}
</style>
<style scoped lang="scss">
    page {
        padding-bottom: 140rpx;

    }
</style>
