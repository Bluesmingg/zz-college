<template>
	<view class="content-mini" :style="{paddingTop: headerHeight + 'px'}">
		<!-- 右上角背景图 -->
		<view class="bg-logo"></view>
		<view class="mlr24">
			<view class="mt24 flex alc">
				<view class="flex">
					<!-- <img src="https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/mini-program-default-header_1753092387625.png" class="header-img" /> -->
				</view>
				<view class="ml24">
					<!-- <view class="fz20 fw">
						点击登录
					</view> -->
					<view class="fz12 mt4">
						Hi，欢迎来到广西科技大学
					</view>
				</view>
			</view>
			<!-- <view class="flex alc jsp user-tab mt24">
				<view class="box-xs flex jc alc fz16 bgw flex1 br16 ptb12">
					<view class="mr12">
						个人资料
					</view>
					<img class="user-tab-img" src="https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250807/mini-program-mys_1754561580358.png" alt="" />
				</view>
				<view class="box-xs flex jc alc fz16 bgw flex1 br16 ptb12">
					<view class="mr12">
						我的消息
					</view>
					<img class="user-tab-img" src="https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250807/mini-program-myx_1754561564953.png" alt="" />
				</view>
			</view> -->
			
			<view class="bgw br16 plr16 ptb12 mt24 user-menu">
				<view class="list-items flex jsp alc ptb16" @click="$onHandleNtPage('/pages/contact/detail')">
					<view class="flex">
						<image class="list-icon" src="https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250807/mini-program-phone_1754557506933.png" mode=""></image>
						<view class="fz16 ml12">
							联系招办
						</view>
					</view>
					<view class="next-btn plr6 flex br16 alc bg-blue">
						<u-icon name="arrow-right" size="12" color="#ffffff" ></u-icon>
					</view>
				</view>
				<view class="list-items flex jsp alc ptb16" @click="$onHandleNtPage('/pages/contact/index')">
					<view class="flex">
						<image class="list-icon" src="https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250807/mini-program-position_1754557516276.png" mode=""></image>
						<view class="fz16 ml12">
							校区位置
						</view>
					</view>
					<view class="next-btn plr6 flex br16 alc bg-blue">
						<u-icon name="arrow-right" size="12" color="#ffffff" ></u-icon>
					</view>
				</view>
				<!-- <view class="list-items flex jsp alc ptb16">
					<view class="flex">
						<image class="list-icon" src="https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250807/mini-program-aixin_1754557488364.png" mode=""></image>
						<view class="fz16 ml12">
							我的关注
						</view>
					</view>
					<view class="next-btn plr6 flex br16 alc bg-blue">
						<u-icon name="arrow-right" size="12" color="#ffffff" ></u-icon>
					</view>
				</view> -->
				<view class="list-items flex jsp alc ptb16">
					<button open-type="share" class="button-share" plain="true" type="default">
						<view class="flex">
							<image class="list-icon" src="https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250807/mini-program-share_1754557534101.png" mode=""></image>
							<view class="fz16 ml12">
									分享给好友
							</view>
						</view>
					</button>
					<view class="next-btn plr6 flex br16 alc bg-blue">
						<u-icon name="arrow-right" size="12" color="#ffffff" ></u-icon>
					</view>
				</view>
				<!-- <view class="list-items flex jsp alc ptb16" @click="goPage">
					<view class="flex">
						<image class="list-icon" src="https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250807/mini-program-rs_1754557523834.png" mode=""></image>
						<view class="fz16 ml12">
							vr校园
						</view>
					</view>
					<view class="next-btn plr6 flex br16 alc bg-blue">
						<u-icon name="arrow-right" size="12" color="#ffffff" ></u-icon>
					</view>
				</view> -->
			</view>
		</view>
	</view>
	
	<tabbar :value="4"/>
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
				title: 'Hello',
				headerHeight: 60,
			}
		},
		onLoad() {
			const rlt = uni.getStorageSync('headerInfo') || ''
			this.headerHeight = rlt ? rlt.navBarHeight + rlt.statusBarHeight : 60
		},
		// 自定义分享内容
		onShareAppMessage(res) {
			// res.from 可判断触发分享的来源：button（按钮触发）、menu（右上角菜单触发）
			return {
			  title: '广西科技大学', // 分享标题
			  path: '/pages/index/index', // 分享路径（必须是当前小程序内的页面）
			  imageUrl: 'https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/mini-program-banner_1753082773147.png', // 分享封面图（建议尺寸 5:4，300*240px）
			  // desc: '这是分享的描述信息' // 可选，部分场景会显示
			}
		},
		// 若需要支持分享到朋友圈（微信小程序 2.11.3+）
		onShareTimeline() {
			return {
			  title: '分享到朋友圈',
			  query: 'id=123', // 页面参数
			  // imageUrl: '/static/share-cover.png' // 封面图（建议 1200*630px）
			}
		},
		methods: {
			goPage() {
				uni.navigateTo({
					url: '/pages/mine/webview'
				})
			}
		}
	}
</script>

<style lang="scss">
	.content {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}
	.user-tab {
		gap: vw(12)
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
	.content-mini {
		min-height: 100vh;
		background: linear-gradient(to bottom, #00618E40, #ffffff);
	}
	.header-img {
		width: vw(64);
		height: vw(64);
		border: vw(4) solid #ffffff;
		border-radius: vw(64);
		box-shadow: 5px 5px 10px 3px rgba(0, 0, 0, 0.2)
	}
	.user-tab-img {
		width: vw(56);
		height: vw(56);
	}
	.box-xs {
		box-shadow: 0 vw(5) vw(3) #00618E30;
	}
	.list-icon {
		width: vw(24);
		height: vw(24);
	}
	.user-menu .list-items:not(:last-child){
		border-bottom: vw(1) dashed #00618E30;
	}
	.button-share {
		width: 100%;
		font-family: inherit; /* 继承父元素字体 */
		font-size: inherit;
		background: none;
		outline: none; /* 去除聚焦时的默认轮廓 */
		-webkit-appearance: none; /* 去除 iOS 下的默认样式 */
		appearance: none;
		/* 清除默认内外边距 */
		margin: 0;
		padding: 0;
		/* 清除边框和背景 */
		border: none;
		background: transparent;
		/* 清除默认圆角 */
		border-radius: 0;
		/* 清除默认字体样式 */
		font-size: inherit;
		font-family: inherit;
		color: inherit;
		/* 清除点击效果（微信小程序的默认灰色背景） */
		-webkit-tap-highlight-color: transparent;
		tap-highlight-color: transparent;
		/* 清除默认最小宽度 */
		min-width: auto;
		/* 清除默认行高 */
		line-height: inherit;
		/* 清除伪元素样式（如微信的按钮图标） */
		overflow: visible;
		border: none;
	}
	/* 针对不同状态的按钮补充清除 */
	.button-share:active,
	.button-share:focus,
	.button-share:disabled,
	.button-share[open-type],
	.button-share::after{
	  border: none!important;
	  box-shadow: none!important;
	}
</style>
