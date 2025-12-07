<template>
	<view class="page">
		<u-sticky>
			<view class="mt12 plr12 bgw" :style="{paddingBottom: $vw(12)}">
				<u-search v-model="params.title" @custom="searchData" @search="searchData" :showAction="true" actionText="搜索" :animation="false"></u-search>
				<view class="flex flex1 jsa fz16 lh22 text-color-grey" v-if="list2.length>0" :style="{paddingTop: $vw(12)}">
					<view class="" @click="current = index, setCategoryId(item.param)" v-for="(item, index) in list2" :key="index" :class="[current == index ? 'text-color fw':'']">
						{{ item.title }}
					</view>
				</view>
			</view>
		</u-sticky>
		<view class="plr12" style="padding-bottom: 96px;">
			<view class="" v-for="(item, index) in dataList">
				<view class="p12 flex jsp item-list br16 mt12 bgw" v-for="(itemChild, indexChild) in item" :key="index" @click="$onHandleNtPage('/pages/article/index?'+itemChild.param + '&redisKey=' + itemChild.redisKey)">
					<view class="">
						<view class="mr12 fz16 fw">
							{{ itemChild.title }}
						</view>
							<p class="fz12 text-color-grey mt12">{{ itemChild.createTime }}</p>
					</view> 
					<image v-if="itemChild.imageUrl" class="uimg" :src="itemChild.imageUrl" mode=""></image>
					<!-- <u--image src="/static/image/home/20250720233316.png" shape="circle"></u--image> -->
				</view>
			</view>
			<view class="" v-if="!loading && JSON.stringify(dataList) == '{}'" style="height: 50vh;align-items: center;display: flex;justify-content: center;">
				<u-empty mode="list"></u-empty>
			</view>
			<u-loadmore v-if="!(!loading && JSON.stringify(dataList) == '{}')" :status="status" style="margin-bottom: 24px;" />
		</view>
		<tabbar :value="2"/>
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
				title: 'Hello',
				current: -1,
				list2: [],
				params: {
					pageNo: 1,
					pageSize: 10,
					categoryType: 7,
					categoryId: '',
					title: ''
				},
				dataList: {},
				totalPage: -1,
				status: 'loadmore',
				loading: true
			}
		},
		onLoad() {
			uni.setNavigationBarTitle({
				title: '招生动态'
			})
			this.list2 = uni.getStorageSync('ARTICLE_LIST')
			this.getData()
			
		},
		onReachBottom() {
			// 页面滚动到底部时触发

			// 实际开发中通常用于加载更多数据
			// this.loadMore();
			if (this.params.pageNo < this.totalPage) {
				this.params.pageNo += 1
				this.status = 'loading'
				this.getData()
			} else {
				this.status = 'nomore'
			}
		},
		methods: {
			searchData() {
				this.dataList = {}
				this.params.pageNo = 1
				this.getData()
			},
			getParamFromStr(str, key) {
			  // 移除可能存在的问号
			  str = str.startsWith('?') ? str.slice(1) : str;
			  
			  // 分割参数对
			  const params = str.split('&');
			  
			  for (let param of params) {
			    // 分割键和值
			    const [paramKey, paramValue] = param.split('=');
			    if (paramKey === key) {
			      // 解码特殊字符
			      return decodeURIComponent(paramValue || '');
			    }
			  }
			  
			  // 未找到对应参数
			  return null;
			},
			setCategoryId(str) {
				// 获取 categoryId 的值
				const categoryId = Number(this.getParamFromStr(str, 'categoryId'))
				this.params.categoryId = categoryId
				this.dataList = {}
				this.params.pageNo = 1
				this.getData()
			},
			// 实例
			handleClick: throttle((txt, e) => {
			}, 300),
			handleToPage(url) {
				uni.navigateTo({
					url: url,
					fail: (err) => {
						console.log(err)
					}
				})
			},
			async getData() {
				try {
					this.loading = true
					const res = await this.$http.post('/app-api/cms/ducoment/page', this.params)
					this.loading = false
					if (res.pageResult && res.pageResult.total) {
						this.dataList[this.params.pageNo] = res.pageResult.list
						this.totalPage = Math.ceil(res.pageResult.total / this.params.pageSize)
						if (this.params.pageNo == this.totalPage) this.status = 'nomore'
					}
				} catch (err) {
					console.log(`函数error:`, err)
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
	.page {
		min-height: 100vh;
		background: #F0F3F5;
	}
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
