<template>
		<view class="" v-if="iii" style="background-color: #00618E; color: #fff; position: fixed; top: 30px; left: 0; width: 100vw; padding: 12px 0;">
			{{ iii }}
		</view>
	<view class="page" v-if="show">
		<view class="" style="background-color: #00618E;">
			<swiper 
			    :height="swiperHeight"
			    @change="handleSwiperChange"
			    circular
			    autoplay
				:style="{height: swiperHeight + 'px'}"
				interval="5000"
				v-if="jsonData.barnerList.length"
			  >
			    <swiper-item v-for="(item, index) in jsonData.barnerList" :key="index">
			      <!-- 图片容器：通过 @load 监听图片加载完成 -->
			      <view class="img-wrap">
			        <image 
			          :src="item.cdnUrl || 'https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/mini-program-banner_1753082773147.png'" 
			          mode="heightFix"
			          @load="onImageLoaded($event, index)"
			          :style="{ height: imgHeights[index] + 'px' }"
			        />
			      </view>
			    </swiper-item>
			  </swiper>
				<image v-else class="banner" src="https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/mini-program-banner_1753082773147.png" mode="heightFix" :style="{ height: imgHeights[index] + 'px' }"></image>
		</view>
		<view class="content" :style="{paddingBottom: $vw(96)}">
			<view class="menu ptb12 mlr16 br16">
				<up-grid
					border
				>
					<up-grid-item
						v-for="(baseListItem,baseListIndex) in baseList"
						:key="baseListIndex"
						@click="handleToPage(baseListItem.url)"
					>
						<image class="menu-icon" :src="baseListItem.img" alt="" />
						<text class="grid-text fz12">{{baseListItem.title}}</text>
					</up-grid-item>
				</up-grid>
			</view>
			<view class="notify ovh mlr16 br16 mt12 bgw br100" v-if="jsonData.articleTop5.length">
				 <!-- url="/pages/componentsB/tag/tag" -->
				<u-notice-bar :text="jsonData.articleTop5" bgColor="#ffffff" color="#333333" mode="link" direction="column" @click="noticeChange"></u-notice-bar>
			</view>
			
			<view class="mlr16 flex jsp mt24 alc">
				<view class="fz20 fw">
					院系专业
				</view>
				<view class="next-btn plr6 flex br16" @click="$onHandleNtPage('/pages/majorsInfo/list')">
					<u-icon name="arrow-right" size="12" color="#ffffff" ></u-icon>
				</view>
			</view>
			<scroll-view scroll-x="true" scroll-y="true" :show-scrollbar="false" class="bsb flex scroll-view" style="display: none;width: 100%; overflow: auto; height: auto;">
				<view class="plr12">
					<view class="major-list flex mt24">
						 <!-- :style="{display: item.children.length>0?'block':'none'}" -->
						<view class="" v-for="(item, index) in jsonData.collegeList" :key="index">
							<view class="bg-title fz16 fw pl12" @click="handleToPage('/pages/majors/indexDetail?'+item.param)">
								<view class="line-cs-clamp-1" :style="{width: $vw(176)}">
									{{ item. title }}
								</view>
							</view>
							<view class="content-box bgw p12">
								<view class="flex jsp content-box-list" v-for="(itemChild, indexChild) in item.children" :key="indexChild" @click.stop="$onHandleNtPage('/pages/majorsInfo/index')">
									<view class="fz14 text-color">
										{{ itemChild.title }}
									</view>
									<u-icon name="arrow-right" size="14" color="#E19559" ></u-icon>
								</view>
							</view>
						</view>
					</view>
				</view>
			</scroll-view>
			
			
			<scroll-view scroll-x="true" scroll-y="true" :show-scrollbar="false" class="bsb flex scroll-view" style="width: 100%; overflow: auto; height: auto;">
				
				<view class="waterfall-container">
				  <view class="column" v-for="(col, index) in groupArrayByTwoWithReduce(jsonData.collegeList)" :key="index">
				    <view class="major-s" v-for="(item, index) in col" :key="index">
				    	<view class="bg-title fz16 fw pl12" @click="handleToPage('/pages/majors/indexDetail?'+item.param)">
				    		<view class="line-cs-clamp-1" :style="{width: $vw(176)}">
				    			{{ item. title }}
				    		</view>
				    	</view>
				    	<view class="content-box bgw p12">
				    		<view class="flex jsp content-box-list" v-for="(itemChild, indexChild) in item.children" :key="indexChild" @click.stop="$onHandleNtPage('/pages/majorsInfo/index?' + itemChild.param)">
				    			<view class="fz14 text-color">
				    				{{ itemChild.title }}
				    			</view>
				    			<u-icon name="arrow-right" size="14" color="#E19559" ></u-icon>
				    		</view>
				    	</view>
				    </view>
				  </view>
				</view>
			</scroll-view>
			
			
			<view class="br16 p12 bgw mlr12 mt12" v-if="jsonData.videoList[0]">
				<view class="title-box plr12 flex jsp alc">
					<view class="fz20 fw">
						学校宣传片
					</view> 
					<view class="next-btn plr6 flex br16 bg-blue" @click="handleToPage('/pages/video/index?'+jsonData.videoList[0].param + '&title=学校宣传片')">
						<u-icon name="arrow-right" size="12" color="#ffffff" ></u-icon>
					</view>
				</view>
				<swiper class="swiper-xuanc" v-if="jsonData.videoList[0] && jsonData.videoList[0].children" circular :indicator-dots="false" :autoplay="false" :interval="5000" :style="{borderRadius: $vw(12), overflow: 'hidden'}"
					:duration="200">
					<swiper-item v-for="(item, index) in jsonData.videoList[0].children" :key="index">
						<view class="rs-img pr" @click="onHandlePlay(item.param, index), item.isPlay = true" v-if="!item.isPlay">
							<image :src="item.imageUrl" mode="aspectFill" class="video-img"></image>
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
							@play="handlePlay(index, item.param)"
							@pause="handlePause(index, item.param)"
						></video>
					</swiper-item>
				</swiper>
				<!-- <u-swiper v-if="jsonData.videoList && jsonData.videoList.length>0" :list="jsonData.videoList[0].children" height="174" radius="16" keyName="imageUrl" :autoplay="false"></u-swiper> -->
			</view>
			<view class="" v-if="jsonData.videoList[1]">
				<view class="mlr16 flex jsp mt24 alc">
					<view class="fz20 fw">
						走进专业
					</view>
					<view class="next-btn plr6 flex br16 bg-blue" @click="handleToPage('/pages/video/index?'+jsonData.videoList[1].param + '&title=走进专业')">
						<u-icon name="arrow-right" size="12" color="#ffffff" ></u-icon>
					</view>
				</view>
				<scroll-view scroll-y="true" scroll-x="true" :show-scrollbar="false" class="scroll-view">
					<view class="flex bsb img-box mlr12 mt24" v-if="jsonData.videoList && jsonData.videoList.length>1">
						<view class=""  v-for="(item, index) in jsonData.videoList[1].children" :key="index">
							<view class="rs-img pr" v-if="!item.isPlay" @click="onHandlePlay(item.param, index), item.isPlay = true">
								<image class="img-list" :src="item.imageUrl || 'https://tengxun-cos.gxhuizhao.com/system/college/20250819/17016596742784_1755612746764.jpeg'" mode="aspectFill"></image>
								<view class="play-icon pa">
									<u-icon class="" name="play-right-fill" :size="$vw(18)" color="#ffffff"></u-icon>
								</view>
							</view>
							
							<video
								v-else
								:src="item.videoUrl"
								:controls="true"
								:autoplay="true"
								class="img-list br16"
								@ended="onVideoEnded"
								:id="item.param"
								@play="handlePlay(index, item.param)"
								@pause="handlePause(index, item.param)"
							></video>
						</view>
					</view>
				</scroll-view>
			</view>
			
			<view class="" v-if="jsonData.imageList.length">
				
				<view class="">
					<view class="mlr16 flex jsp mt24 alc">
						<view class="fz20 fw">
							科大风光
						</view>
						<view class="next-btn plr6 flex br16 bg-blue" @click="handleToPage('/pages/landscape/test')">
							<u-icon name="arrow-right" size="12" color="#ffffff" ></u-icon>
						</view>
					</view>
					<scroll-view scroll-y="true" scroll-x="true" :show-scrollbar="false" class="scroll-view">
						<view class="flex bsb img-box mlr12 mt24">
							<view class="pr image-list-res" v-for="(itemChild, indexChild) in jsonData.imageList">
								<image :key="indexChild" @click.stop="openPreviewImage(itemChild.imageUrl, indexChild, jsonData.imageList)" class="img-list" :src="itemChild.imageUrl" mode="aspectFill"></image>
								<view class="pa txt-img fz12 bsb line-cs-clamp-1">
									{{ itemChild.title }}
								</view>
							</view>
						</view>
					</scroll-view>
				</view>
			</view>
			
			
			<view class="" v-if="jsonData.articleList.length">
				<view class="bottom-box ">
					<view class="mlr12 bgw br16 mt24 tabs-box">
						<u-tabs
							:list="jsonData.articleList"
							keyName="title"
							lineColor="#ffffff"
							lineWidth="0"
							:activeStyle="{
								color: '#303133',
								fontWeight: 'bold',
								transform: 'scale(1.05)',
							}"
							:inactiveStyle="{
								color: '#606266',
								transform: 'scale(1)',
								padding: '8px 12px'
							}"
							itemStyle="padding-left: 12px; padding-right: 12px;'"
							@change="tabChange"
							:current="currentTabsIndex"
							imgUrlKeyName="imageUrl"
						>
						</u-tabs>
					</view>
				</view>
				<view class="tabs-data mlr12 bgw br16 plr12" style="display: flow-root;">
					<view class="p12 flex jsp item-list br16 mt12" v-for="(item, index) in articleList" :key="index" @click="$articleDetail(item)">
						<view class="">
							<view class="mr12 fz16 fw">
								{{ item.title }}
							</view>
							<p class="fz12 text-color-grey mt12">{{ item.createTime }}</p>
						</view> 
						<image v-if="item.imageUrl" class="uimg" :src="item.imageUrl" mode=""></image>
						<!-- <u--image src="/static/image/home/20250720233316.png" shape="circle"></u--image> -->
					</view>
					<u-empty
						class="mt12 mb24"
						v-if="articleList.length === 0"
						mode="list"
					>
					</u-empty>
					<view class="flex jc alc p12 fz16" v-if="articleList.length > 0" @click="$onHandleNtPage('/pages/admission/index')">
						<view class="text-color-c fw">
							查看更多
						</view>
						<view class="next-btn ml12 plr6 flex br16">
							<u-icon name="arrow-right" size="12" color="#ffffff" ></u-icon>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
	<tabbar :value="0"/>
	<swiperBox :show="showImage" :images="imageListData" field="imageUrl" @close="close" :current="currentPre" />
</template>

<script>
	import swiperBox from '../../wxcomponents/swiperBox'
	import tabbar from '../../wxcomponents/tabBars'
	import { throttle, useDebounce } from '@/utils/common'
	export default {
		// 注册组件
		components: {
			tabbar,
			swiperBox
		},
		data() {
			return {
				showImage: false,
				currentPre: 0,
				columns: [[], []],
				imageListData: [],
				jsonData: {},
				title: 'Hello',
				baseList: [  
					{  
						name: 'photo',  
						title: '学校概况',
						img: 'https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/mini-program-menu-home_1753090428473.png',
						url: '/pages/school/info'
					},  
					{  
						name: 'lock',  
						title: '专业介绍',
						img: 'https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/mini-program-menu-major_1753090434833.png',
						url: '/pages/majorsInfo/list'
					},  
					{  
						name: 'star',  
						title: '联系方式',
						img: 'https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/mini-program-menu-contant_1753090399212.png',
						url: '/pages/contact/detail'
					},
					{  
						name: 'photo',  
						title: '招生动态',
						img: 'https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/mini-program-menu-status_1753090444682.png',
						url: '/pages/admission/index'
					},  
					{  
						name: 'lock',  
						title: '招生计划',
						img: 'https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/mini-program-menu-plan_1753090439552.png',
						url: '/pages/plan/index'
					},  
					{  
						name: 'star',  
						title: '历年分数',
						img: 'https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/mini-program-menu-history_1753090420896.png',
						url: '/pages/history/index'
					},  
				],
				show: false,
				articleList: [],
				imageList: [],
				currentTabsIndex: 0,
				homeData: {},
				imgHeights: [],  // 存储每张图片的高度（px）
				swiperHeight: 0,  // 当前 swiper 容器的高度
				currentIndex: 0,  // 当前轮播索引,
				// 当前播放的视频索引
				currentPlayingIndex: -1,
				currentPlayingIndexOther: -1,
				// 存储所有视频的上下文对象
				videoContexts: {},
				iii: ''
			}
		},
		async onLoad() {
			// this.$http.get('/admin-api/cms/app_static/generate', {})
			this.swiperHeight = 300;
			let params = {}
			const rlt = await this.$http.get('/app-api/cms/home/get_json_url', params)
			if (rlt) {
					// this.iii = rlt
				const res = await this.$http.get(rlt, {})
				if (res) {
					this.show = true
					this.jsonData =  res
					this.articleList = res.articleList.length>0 && res.articleList[this.currentTabsIndex] ? res.articleList[this.currentTabsIndex].children : []
					// 校园风光
					uni.setStorageSync('ARTICLE_LIST', res.articleList)
					// this.jsonData.imageList.forEach((item, index) => {
					// 	if (item.children)
					// 	this.imageList = [...this.imageList, ...item.children]
					// })
					
					this.distributeImages()
				}
			}
		},
		methods: {
			close() {
				this.showImage = false
			},
			openPreviewImage(url, index, data) {
				this.imageListData = data
				this.currentPre = index
				this.showImage = true
			},
			groupArrayByTwoWithReduce(arr) {
			  return arr.reduce((acc, item, index) => {
				// 计算当前元素应该属于哪个组
				const groupIndex = Math.floor(index / 2);
				// 如果组不存在则创建
				if (!acc[groupIndex]) {
				  acc[groupIndex] = [];
				}
				// 将元素添加到对应的组
				acc[groupIndex].push(item);
				return acc;
			  }, []);
			},
			distributeImages() {
			  this.jsonData.collegeList.forEach((img, index) => {
				// 简单按奇偶分配
				const colIndex = index % 2;
				this.columns[colIndex].push(img);
			  });
			},
			previewImage(url, data) {
			  uni.previewImage({
				urls: data.map(item => item.imageUrl),
				current: url
			  });
			},
			 // 处理视频播放事件
			handlePlay(index, cur) {
				Object.keys(this.videoContexts).forEach((item, index) => {
					if (item != cur) {
						this.videoContexts[item].pause()
					}
				})
			},

			// 处理视频暂停事件
			handlePause(index, cur) {
			  // 如果暂停的是当前播放的视频，则重置索引
			 //  if (this.currentPlayingIndex === index) {
				// this.currentPlayingIndex = -1;
			 //  }
			},
			onHandlePlay(videoId, index) {
				this.videoContexts[videoId] = uni.createVideoContext(videoId, this);
			},
			noticeChange(e) {
				let obj = this.jsonData.articleTop5[e]
				uni.navigateTo({
					url: '/pages/article/index?'+obj.param + '&redisKey=' + obj.redisKey
				})
			},
			tabChange(e) {
				let { children } = e
				this.articleList = children
			},
			// 图片加载完成后计算高度
			onImageLoaded(e, index) {
				// 获取图片原始宽高（e.detail 包含 width 和 height）
				const { width: imgWidth, height: imgHeight } = e.detail;

				// 获取图片容器宽度（通常为屏幕宽度，可根据实际布局调整）
				const { windowWidth } = uni.getSystemInfoSync();

				// 计算缩放后的高度（保持宽高比）
				const scale = imgHeight / imgWidth;  // 高宽比
				const realHeight = windowWidth * scale;  // 按屏幕宽度缩放后的高度

				// 存储当前图片的高度
				this.imgHeights[index] = realHeight;

				// 若为当前显示的图片，立即更新 swiper 高度
				if (index === this.currentIndex) {
				this.swiperHeight = realHeight;
				}
			},
			// 轮播切换时更新高度
			handleSwiperChange(e) {
				this.currentIndex = e.detail.current;
				// 切换后，将 swiper 高度设为当前图片的高度
				this.swiperHeight = this.imgHeights[this.currentIndex] || 300;
			},
			// 实例
			handleClick: throttle((txt, e) => {
			}, 1000),
			handleToPage(url) {
				uni.navigateTo({
					url: url,
					fail: (err) => {
						console.log(err)
							uni.switchTab({
								url: url
							})
						if (err.errMsg == 'navigateTo:fail can not navigateTo a tabbar page') {
						}
					}
				})
			}
		},
		
		// 自定义分享内容
		onShareAppMessage(res) {
			// res.from 可判断触发分享的来源：button（按钮触发）、menu（右上角菜单触发）
			// return {
			//   title: '广西科技大学', // 分享标题
			//   path: '/pages/index/index', // 分享路径（必须是当前小程序内的页面）
			//   imageUrl: 'https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/mini-program-banner_1753082773147.png', // 分享封面图（建议尺寸 5:4，300*240px）
			//   // desc: '这是分享的描述信息' // 可选，部分场景会显示
			// }
		},
		// 若需要支持分享到朋友圈（微信小程序 2.11.3+）
		onShareTimeline() {
			// return {
			//   title: '分享到朋友圈',
			//   query: 'id=123', // 页面参数
			//   // imageUrl: '/static/share-cover.png' // 封面图（建议 1200*630px）
			// }
		},
	}
</script>
<style scoped lang="scss">
	.xxxs .u-tabbar-item {
		.u-tabbar-item__text {
			display: none;
		}
	}
	.page {
		width: 100vw;
		overflow: hidden!important;
	}
	.tabs-data {
		margin-top: vw(8);
	}
	.u-tabs__wrapper__nav__item {
		text: {
			padding: vw375(8);
		}
	}
	image {
	  margin: 0;
	  padding: 0;
	  box-sizing: border-box!important;
	}
	.banner {
		height: vw375(440);
		width: vw375(375);
	}
	.menu {
		background-color: #ffffff;
		// margin-top: vw375(-12);
	}
	.content {
		// min-height: vw375(800);
		width: 100vw;
		background: url(/static/image/home/line-area.png) no-repeat;
		background-size: 100%;
		box-sizing: border-box;
	}
	
	.bottom-box {
		background-color: #F0F3F5;
		// background: #F0F3F5 url(/static/image/home/m.png) no-repeat;
		// min-height: 100vh;
	}
	.notify {
		border-radius: 60px;
		border: vw375(1) dashed #00618E;
	}
	.bg-title {
		background-image: url(https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/mini-program-item-header_1753090358193.png);
		background-size: 101% 100%;
		width: vw375(280);
		height: vw375(46);
		line-height: vw375(46);
		box-sizing: border-box;
	}
	.content-box {
		border-bottom-left-radius: vw375(16);
		border-bottom-right-radius: vw375(16);
		margin-top: -1px;
	}
	.content-box-list {
		line-height: vw375(26);
		padding: 0 vw375(8);
		border-radius: vw375(4);
		border: vw375(0.5) dashed rgba(0, 97, 255, 0.3);
	}
	.content-box .content-box-list:not(:last-child) {
		margin-bottom: vw(4);
	}
	.major-list {
		width: vw375(600);
		flex-wrap: wrap;
		margin-bottom: vw375(12);
		gap: vw375(12);
	}
	.title-box {
		line-height: vw375(56);
	}
	.img-list {
		width: vw375(160);
		flex: 0 0 vw375(160);
		height: vw375(90);
		border-radius: vw375(8);
		overflow: hidden;
	}
	.image-list-res {
		width: vw375(160);
		flex: 0 0 vw375(160);
		height: vw375(90);
		border-radius: vw375(8);
		overflow: hidden;
	}
	.img-box {
		// width: 100vw;
		gap: vw375(12);
		// overflow-x: auto;
	}
	.tabs-box {
		border-radius: vw375(16);
		padding: vw(4);
	}
	
	.item-list {
		background-color: #F0F3F5;
	}
	.menu-icon {
		width: vw(56);
		height: vw(56);
	}
	.scroll-view {
	  white-space: nowrap; /* 横向滚动需要设置 */
	}
	
	/* 隐藏滚动条 */
	.scroll-view ::-webkit-scrollbar {
	  display: none;
	}
	.page {
		background: #F0F3F5 url(https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/mini-program-home-bottom_1753082792974.png);
		background-position: center bottom;
		background-repeat: no-repeat;
		background-size: contain;
	}
	.img-list {
		display: block;
	}
	.rs-img::after{
		position: absolute;
		content: '';
		width: vw(32);
		height: vw(32);
		background-color: #E19559;
		border-top-left-radius: vw(24);
		bottom: 0;
		right: 0;
	}
	.play-icon {
		position: absolute;
		bottom: 0;
		right: 0;
		width: vw(32);
		height: vw(32);
		display: flex;
		justify-content: center;
		align-items: center;
		z-index: 9;
	}
	.video-img {
		height: 60vw;
		width: 100%;
		display: block;
	}
	.swiper-xuanc {
		height: 60vw;
	}
	
	.waterfall-container {
	  display: flex;
	  padding: 10px;
	  gap: vw(12);
	}
	.column {
	  flex: 1;
	  margin: 0 5px;
	}
	.column image {
	  width: 100%;
	  margin-bottom: 10px;
	  border-radius: 8px;
	}
	.column .major-s:not(:last-child) {
		margin-bottom: vw(12);
	}
	.content-box {
		height: vw(118);
	}
	.txt-img {
		background-color: #00000070;
		padding: vw(6) vw(12);
		color: #ffffff;
		width: 100%;
		left: 0;
		bottom: 0;
	}
</style>
