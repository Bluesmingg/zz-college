<template>
	<view class="page" style="min-height: 80vh" :style="{paddingTop: headerHeight + 'px'}">
		<u-sticky>
			<u-navbar
				title="院系专业"
				@rightClick="rightClick"
				:autoBack="true"
				:bgColor="!navBar ? '#ffffff00':'#ffffff'"
				:leftIconColor="!navBar ? '#333333':'#333333'"
				:titleColor="!navBar ? '#333333':'#333333'"
			>
			</u-navbar>
		</u-sticky>
		<!-- 右上角背景图 -->
		<view class="bg-logo"></view>
		<view class="p12">
			<view class="fz28">
				院系专业
			</view>
			<view class="fz12 mt12">
				广西科技大学
			</view>
		</view>
		<view class="plr12">
			<view class="major-list">
				<view class="mb24" v-for="(item, index) in collegeList">
					<view class="bg-title fz16 fw pl12" @click="$onHandleNtPage('/pages/majors/indexDetail?'+item.param)">
						{{ item. title }}
					</view>
					<view class="content-box bgw p12">
						<view class="flex jsp content-box-list" v-for="(itemChild, indexChild) in item.children" :key="index" @click="$onHandleNtPage('/pages/majorsInfo/index?' + itemChild.param)">
							<view class="fz14 text-color">
								{{ itemChild.title }}
							</view>
							<u-icon name="arrow-right" size="14" color="#E19559" ></u-icon>
						</view>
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
				collegeList: [],
				headerHeight: 60,
				navBar: false,
			}
		},
		onLoad() {
			const rlt = uni.getStorageSync('headerInfo') || ''
			this.headerHeight = rlt ? rlt.navBarHeight + rlt.statusBarHeight : 60
			this.getData()
		},
		onPageScroll(e) {
			// 可以根据滚动距离执行相应操作
			if (e.scrollTop > 50) {
			  this.navBar = true
			} else {
			  this.navBar = false
			}
		},
		methods: {
			// 实例
			handleClick: throttle((txt, e) => {
			}, 1000),
			async getData() {
				const rlt = await this.$http.post('/app-api/cms/categoryList/getJsonUrl', {param: 'categoryType=1'})
				if (rlt) {
					const res = await this.$http.get(rlt, {})
					this.collegeList = res
				}
			},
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
	.page {
		background-image: linear-gradient(to bottom, #00618E50, #00618E01);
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
	.bg-title {
		background-image: url(https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250812/mini-program-item-title_1754981488285.png);
		background-size: 101% 100%;
		height: vw375(52);
		line-height: vw375(52);
		box-sizing: border-box;
	}
	.major-list {
		flex-wrap: wrap;
		margin-bottom: vw375(12);
		gap: vw375(12);
	}
</style>
