<template>
	<view class="gradient min-height-100" :style="{paddingTop: headerHeight + 'px'}">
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
		<scroll-view class="scroll-view-box bsb" scroll-y="true" scrollbar-style="none">
			<view class="listx" v-if="!isSearch">
				<!-- logo -->
				<image src="https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250722/mini-program-home-logo-r-kj_1753172844564.png" class="show-logo-44 br100" mode="widthFix"></image>
				<view class="mt24 fz20 fw">
					你好，想了解什么问题？
				</view>
				<view class="fz14 text-color-666 mt24">
					<view class="br12 bgw p12 mt12 by" v-html="$formatRichTextImage(highlightText('学校承认哪些政策性加分？在专业录取时算加分吗？招生'))">
					</view>
					<view class="br12 bgw p12 mt12 by">
						学校承认哪些政策性加分？在专业录取时算加分吗？
					</view>
				</view>
			</view>
			<view class="list-search" v-else>
				<view class="flex jc alc" style="height: 80vh;" v-if="!loadList && data.length === 0">
					<up-empty
						mode="list"
						icon="https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250729/mini-program-list-empty_1753795049608.png"
						:width="$vw(100)"
						:height="$vw(100)"
					>
					</up-empty>
				</view>
				<view class="br12 bgw p12 mt24 by" v-for="(item, index) in data">
					<view class="fz16 fw" v-html="$formatRichTextImage(highlightText('学校承认哪些政策性加分？在专业录取时算加分吗？招生'))"></view>
					<view class="text-color-c fz12 mt12 line-clamp-2" v-html="$formatRichTextImage(highlightText('因2024年招生即将公布，为给予技能特长生更多的升学机会是啊，更好实现中高职教育衔接，构建现代更多的升学机会…'))"></view>
				</view>
			</view>
		</scroll-view>
		<view class="bottom-search p12 bgw bsb">
			<up-search :show-action="true" actionText="搜索" :animation="false"></up-search>
		</view>
	</view>
</template>

<script>
	import { throttle, useDebounce } from '@/utils/common.js'
	export default {
		data() {
			return {
				searchTxt: '学校',
				data: [],
				isSearch: true,
				loadList: false,
				headerHeight: 60,
				navBar: false,
			}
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
				console.log('--', txt)
			}, 1000),
			// 设置字符串中关键字高亮
			highlightText(text) {
			  if (!this.searchTxt) return text; // 如果搜索查询为空，则不进行高亮处理
			  const regex = new RegExp(this.searchTxt, 'gi'); // 'g' 全局匹配, 'i' 不区分大小写
			  return text.replace(regex, match => `<span style="color: #E19559; font-weight: bold">${match}</span>`); // 使用 span 标签包裹匹配项并设置背景色为黄色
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

<style lang="scss">
	.gradient {
		box-sizing: border-box;
	}
	.listx {
		padding: vw(32);
	}
	.bottom-search {
		position: fixed;
		bottom: 0;
		left: 0;
		width: 100vw;
		box-shadow: 0 -2px 3px #f1f1f1;
	}
	.scroll-view-box {
		width: 100vw;
		height: 100vh;
		padding-bottom: vw(60);
	}
	.scroll-view-box::-webkit-scrollbar {
		display: none;
		width: 0 !important;
		height: 0 !important;
		-webkit-appearance: none;
		background: transparent;
	}
	.list-search {
		padding: 0 vw(32) vw(12) vw(32);
		
	}
</style>
