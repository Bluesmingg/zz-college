<template>
	<view class="page" style="display: grid; min-height: 100vh">
		<view class="p12">
			<view class="fz28">
				院系专业
			</view>
			<view class="fz12 mt12">
				广西科技大学
			</view>
		</view>
		<view class="plr12 mb24" style="margin-bottom: 64px;">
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
		<tabbar :value="1"/>
	</view>
</template>

<script>
	import tabbar from '../../wxcomponents/tabBars'
	import { throttle, useDebounce } from '@/utils/common'
	export default {
		// 注册组件
		components: {
			tabbar
		},
		data() {
			return {
				collegeList: []
			}
		},
		onLoad() {
			this.getData()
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
