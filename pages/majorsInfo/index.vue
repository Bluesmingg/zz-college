<template>
	<view class="page content-page p24" v-show="data.title">
		<view class="fz20 fw">
			{{ data.title }}
		</view>
		<p class="fz12 text-color-grey mt4">{{ data.createTime }}</p>
		<view class="line mt24 mb24"></view>
		<view class="fz14" v-html="$formatRichTextImage(data.content)"></view>
	</view>
</template>

<script>
	import { throttle, useDebounce } from '@/utils/common'
	export default {
		data() {
			return {
				title: 'Hello',
				param: '',
				data: {}
			}
		},
		onLoad(options) {
			this.param = options.documentId
			this.getData()
		},
		methods: {
			// 实例
			handleClick: throttle((txt, e) => {
			}, 300),
			async getData() {
				const rlt = await this.$http.post('/app-api/cms/ducoment/get_json_url', {param: 'documentId='+this.param})
				if (rlt) {
					const res = await this.$http.get(rlt, {})
					console.log(res)
					this.data = res
				}
			},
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
</style>
