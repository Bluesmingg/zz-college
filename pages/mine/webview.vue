<template>
	<web-view src="https://checkface.mynatapp.cc"></web-view>
</template>

<script>
	import { throttle, useDebounce } from '@/utils/common'
	export default {
		data() {
			return {
				title: 'Hello'
			}
		},
		onLoad() {

		},
		methods: {
			// 实例
			handleClick: throttle((txt, e) => {
			}, 300)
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
