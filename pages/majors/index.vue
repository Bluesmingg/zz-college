<template>
	<view class="content-page bsb p16" :style="{paddingTop: headerHeight + 'px'}">
		<u-sticky>
			<u-navbar
				title=""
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
		<view class="mt24">
			<img class="logo-img" :src="data.imageUrl || 'https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/mini-program-kd-logo_1753082811416.png'" mode="" />
		</view>
		<view class="fz20 fw mt12">
			{{ data.title }}
		</view>
		<p class="fz12 text-color mt4" v-if="data.en">{{ data.en || 'School of Mechanical and Automotive Engineering'}}</p>
		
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
		<view class="mt12 con-box br16 p12" style="margin-bottom: 64px;">
			<view v-if="currentIndex === 0" class="fz14 lh22">
				<view class="" v-html="$formatRichTextImage(data.content)"></view>
			</view>
			<view v-if="currentIndex === 1" class="">
				<view class="yx-list p12" v-for="(item, index) in data.children" :key="index" :class="[index>0?'mt12':'']" @click="handleToPage('/pages/majorsInfo/index?id='+'x')">
					<view class="flex jsp">
						<view class="">
							{{ item.title }}
						</view>
						<view class="next-btn plr6 flex br16 alc">
							<u-icon name="arrow-right" size="12" color="#ffffff" ></u-icon>
						</view>
					</view>
					<view class="fz14 text-color-666 mt12 three-lines-ellipsis">
						<p>专业代码：080207</p>
						<p>学制：标准学制4年，弹性学制3-6年。</p>
						<p>学科门类：工学……</p>
					</view>
				</view>
			</view>
			
		</view>
	</view>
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
				list5: [{
					name: '学院简介'
				}, {
					name: '院系专业'
				}],
				currentIndex: 0,
				data: {},
				options: {},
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
		onLoad(options) {
			this.options = options
			this.getData()
		},
		onReady() {
			const rlt = uni.getStorageSync('headerInfo') || ''
			this.headerHeight = rlt ? rlt.navBarHeight + rlt.statusBarHeight : 60
		},
		methods: {
			changeTabs({ index }) {
				this.currentIndex = index
			},
			async getData() {
				const rlt = await this.$http.post('/app-api/cms/categoryDetail/getJsonUrl', {param: `categoryType=1&=${this.options.categoryId}`})
				
				if (rlt) {
					const res = await this.$http.get(rlt, {})
					// this.collegeList = res
					this.data = res
				}
			},
			handleToPage(url) {
				uni.navigateTo({
					url: url,
					fail: (err) => {
						console.log(err)
					}
				})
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

<style lang="scss" scoped>
	.logo-img {
		width: vw(48);
		height: vw(48);
	}
	.tabs-box {
		padding: vw(4);
		overflow: hidden;
		background-color: #F0F3F5;
	}
	.con-box {
		border: vw375(1) dashed #00618E!important;
		min-height: 60vh;
	}
	.yx-list {
		background: rgba(0,97,142,0.05);
		border-radius: vw(12);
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
	.three-lines-ellipsis {
	  /* 必须设置宽度，否则可能不生效 */
	  width: 300px; /* 根据需要调整宽度 */
	  
	  /* 核心属性 */
	  display: -webkit-box;
	  -webkit-line-clamp: 3; /* 显示的行数 */
	  -webkit-box-orient: vertical;
	  
	  /* 溢出隐藏并显示省略号 */
	  overflow: hidden;
	  text-overflow: ellipsis;
	}
</style>
