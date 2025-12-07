<template>
	<view class="page content-page p24" v-show="data.title">
		<view class="fz20 fw">
			{{ data.title }}
		</view>
		<p class="fz12 text-color-grey mt4">{{ data.createTime }}</p>
		<view class="bottom-box ">
			<view class="bgw br16 mt24 tabs-box">
				<u-sticky bgColor="#F0F3F5">
					<u-tabs
						:list="list5"
						lineColor="#ffffff"
						lineWidth="0"
						:activeStyle="{
							color: '#303133',
							background: '#ffffff',
							fontWeight: 'bold',
							transform: 'scale(1.05)',
						}"
						:inactiveStyle="{
							color: '#606266',
							transform: 'scale(1)',
							padding: '8px 12px'
						}"
						itemStyle="padding-left: 4px; padding-right: 4px;'"
						@click="changeTabs"
					>
					</u-tabs>
				</u-sticky>
			</view>
		</view>
		<view class="line mt24 mb24"></view>
		{{ current }}
		<view v-if="current == 0" class="fz14" v-html="$formatRichTextImage(data.content)"></view>
		<view v-else class="fz14">
			
			<image v-if="checkFileType(data.videoUrl) == 2" mode="widthFix" :src="data.videoUrl"></image>
			<video
				v-if="checkFileType(data.videoUrl) == 1"
				:src="data.videoUrl"
				:controls="true"
				:autoplay="true"
				class="video-img br16"
				@ended="onVideoEnded"
				@play="handlePlay(index)"
				@pause="handlePause(index)"
			></video>
			<view v-if="!data.videoUrl" class="no-video">
				没有视频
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
				param: '',
				data: {},
				list5: [{
					name: '专业介绍'
				}, {
					name: '视频介绍'
				}],
				current: 0
			}
		},
		onLoad(options) {
			this.param = options.documentId
			this.getData()
		},
		methods: {
			changeTabs({ index }) {
				// this.current = index
				this.$set(this, 'current', index)
			},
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
			checkFileType(url) {
				const videoExtensions = ['mp4', 'mov', 'mkv', 'webm'];
				const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'svg'];
				const extension = url.split('.').pop().toLowerCase();
				if (videoExtensions.includes(extension)) {
					return 1;
				} else if (imageExtensions.includes(extension)) {
					return 2;
				} else {
					return 0;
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
	
	.tabs-box {
		padding: vw(4);
		overflow: hidden;
		background-color: #F0F3F5;
	}
	
	/* 样式穿透 */
	::v-deep .u-tabs__wrapper__nav {
	  justify-content: space-around; /* 使标签均匀分布 */
	}
	::v-deep .u-tabs__wrapper__nav {
	  justify-content: space-around; /* 使标签均匀分布 */
	  .ac {
		  background-color: #ffffff;
	  }
	}
	
	::v-deep .u-tabs__wrapper__nav__item {
	  flex: 1; /* 让每个标签占据相等的宽度 */
	  border: vw375(1) dashed #F0F3F5!important;
	}
.video-img {
	height: vw(180);
	width: 100%;
	display: block;
}
.no-video{
	height: vw(100);
	display: flex;
	justify-content: center;
	align-items: center;
	color: #F0F3F5
}
</style>
