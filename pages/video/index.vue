<template>
	<view class="p12 bsb w100">
		<view class="mb24" v-for="(item, index) in dataList.children">
			<view class="rs-img br16 pr ovh" v-if="!item.isPlay" @click="onHandlePlay(item.param, index), item.isPlay = true">
				<image :src="item.imageUrl || 'https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/system/college/20250819/17016596742784_1755612746764.jpeg'" mode="aspectFill" class="video-img"></image>
				<view class="play-icon pa">
					<u-icon class="" name="play-right-fill" :size="$vw(18)" color="#ffffff"></u-icon>
				</view>
			</view>
			<video
				v-else
				:src="item.videoUrl"
				:controls="true"
				:autoplay="true"
				class="video-img br16"
				@ended="onVideoEnded"
				:id="item.param"
				@play="handlePlay(index)"
				@pause="handlePause(index)"
			></video>
			<view class="fz16 mt12">
				{{ item.title }}
			</view>
		</view>
	</view>
</template>

<script>
	import { throttle, useDebounce } from '@/utils/common'
	export default {
		data() {
			return {
				options: {},
				dataList: [],
				// 当前播放的视频索引
				currentPlayingIndex: -1,
				// 存储所有视频的上下文对象
				videoContexts: {}
			}
		},
		onLoad(options) {
			this.options = options
			uni.setNavigationBarTitle({
				title: options.title || '加载中'
			});
			this.getData()
		},
		methods: {
			 // 处理视频播放事件
			handlePlay(index) {
			  // 如果有正在播放的视频且不是当前视频，则暂停它
			  if (this.currentPlayingIndex !== -1 && this.currentPlayingIndex !== index) {
				const prevVideoId = this.dataList.children[this.currentPlayingIndex].param;
				this.videoContexts[prevVideoId].pause();
			  }
			  // 更新当前播放索引
			  this.currentPlayingIndex = index;
			},

			// 处理视频暂停事件
			handlePause(index) {
			  // 如果暂停的是当前播放的视频，则重置索引
			  if (this.currentPlayingIndex === index) {
				this.currentPlayingIndex = -1;
			  }
			},
			onHandlePlay(videoId, index) {
				this.videoContexts[videoId] = uni.createVideoContext(videoId, this);
			},
			async getData() {
				const rlt = await this.$http.post('/app-api/cms/categoryDetail/getJsonUrl', { param: `categoryType=${this.options.categoryType}&categoryId=${this.options.categoryId}` })
				
				if (rlt) {
					const res = await this.$http.get(rlt, {})
					
					// uni.setNavigationBarTitle({
					// 	title: res.title || '加载中'
					// });
					this.dataList = res
					// this.distributeImages();
				}
			},
			// 实例
			handleClick: throttle((txt, e) => {
			}, 1000)
		},
		// 自定义分享内容
		onShareAppMessage(res) {
		},
		// 若需要支持分享到朋友圈（微信小程序 2.11.3+）
		onShareTimeline() {
		}
	}
</script>

<style lang="scss">
.video-img {
	height: vw(180);
	width: 100%;
	display: block;
}
.rs-img::after{
	position: absolute;
	content: '';
	width: vw(44);
	height: vw(44);
	background-color: #E19559;
	border-top-left-radius: vw(24);
	bottom: 0;
	right: 0;
}
.play-icon {
	position: absolute;
	bottom: 0;
	right: 0;
	width: vw(44);
	height: vw(44);
	display: flex;
	justify-content: center;
	align-items: center;
	z-index: 9;
}
</style>
