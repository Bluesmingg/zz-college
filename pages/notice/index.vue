<template>
	<view class="page bsb flex jc ovh">
		<view class="box-txt mt16 mb24 flex flex-colume">
			<view class="logo tc">
				<image class="school-logo" src="https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250722/mini-program-home-logo-kj_1753172858482.png" mode="widthFix"></image>
			</view>
			<view class="content-box fz14 flex flex-colume flex1 jsp">
				<view class="">
					<view class="flex flex-bottom">
						<view class="fz20 fw mr6">
							武则天
						</view>
						同学
					</view>
					<view class="text-color-grey mt12">
						身份证号：450000199805254157
					</view>
					<view class="lh22 mt12 text-color-666">
						经广西招生委员会批准，录取你到我校 
						<view class="dib fw plr6">
							传媒
						</view> 
						学院
						<view class="dib fw plr6">
						传播与艺术
						</view>
						专业全日制学习，学制三年。请持录取通知书于
						<view class="dib fw plr6">
							9月1日
						</view>
						到学院报道，详情见（2024级新生入学指南）。
					</view>
				</view>
				<view class="bottom-title" style="text-align: right;">
					<view class="fw">
						广西科技大学
					</view>
					<view class="text-color-666 mt12">
						2024年7月15日
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import { throttle, useDebounce } from '@/utils/common'
	export default {
		data() {
			return {
				
			}
		},
		methods: {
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

<style scoped lang="scss">
.page {
	min-height: 100vh;
	background: #00618E;
	.box-txt {
		background-image: url('https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250723/mini-program-by_1753277785870.png');
		background-position: center;
		background-size: contain;
		width: vw(351);
		height: vw(657);
		.logo {
			margin-top: vw(97);
			.school-logo {
				// object-fit: contain;
				width: vw(163);
				height: auto
			}
		}
		.bottom-title {
			margin-bottom: vw(97);
		}
		.content-box {
			padding: 0 vw(45);
			margin-top: vw(56);
		}
	}
	.flex-colume {
		flex-direction: column;
	}
}
</style>
