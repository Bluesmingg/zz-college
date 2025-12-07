<template>
	<view class="page bsb ovh" :style="{paddingTop: headerHeight + 'px'}">
		<u-sticky>
			<u-navbar
				title="校区位置"
				@rightClick="rightClick"
				:autoBack="true"
				:bgColor="!navBar ? '#ffffff00':'#ffffff'"
				:leftIconColor="!navBar ? '#ffffff':'#333333'"
				:titleColor="!navBar ? '#ffffff':'#333333'"
			>
			</u-navbar>
		</u-sticky>
		<view class="tc mt16">
			<image mode="widthFix" class="school-logo" src="https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250813/mini-program-kj-w-logo_1755055447063.png"></image>
		</view>
		<view class="p16">
			<u-empty
				:marginTop="$vw(64)"
				mode="list"
				v-if="!data.length"
			>
			</u-empty>
			<view v-else class="br16 bgw p12 mt12" v-for="(item, index) in data" :key="index">
				<view class="flex jsp">
					<view class="mr12">
						<view class="fz16 fw">
							{{ item.title }}
						</view>
						<view class="fz14 text-color-6 mt12">
							{{ item.content }}
						</view>
					</view>
					<view class="" v-if="item.location">
						<u-button type="warning" shape="circle" icon="map" size="mini" text="导航"  @click="openMap(item)"></u-button>
					</view>
				</view>
				<view class="mt12">
					<image class="br12 ovh" :src="item.imageUrl" mode="widthFix" style="width: 100%; height: auto;"></image>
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
				title: 'Hello',
				headerHeight: 60,
				navBar: false,
				data: []
			}
		},
		onLoad() {
			const rlt = uni.getStorageSync('headerInfo') || ''
			this.headerHeight = rlt ? rlt.navBarHeight + rlt.statusBarHeight : 60
			this.getData({}) 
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
			async getData(params) {
				const rlt = await this.$http.post('/app-api/cms/address/getJsonUrl', params)
				if (rlt) {
					const res = await this.$http.get(rlt, {})
					this.data = res
				}
			},
			extractCoordinates(coordString) {
			  // 检查输入是否符合基本格式
			  if (!coordString || typeof coordString !== 'string') {
			    return null;
			  }
			  
			  const parts = coordString.split(',');
			  // 检查是否分割出两个部分
			  if (parts.length !== 2) {
			    return null;
			  }
			  
			  const lat = parseFloat(parts[0]);
			  const lng = parseFloat(parts[1]);
			  
			  // 检查是否为有效的数字
			  if (isNaN(lat) || isNaN(lng)) {
			    return null;
			  }
			  
			  return {
			    latitude: lat,
			    longitude: lng
			  };
			},
			// 实例
			handleClick: throttle((txt, e) => {
			}, 300),
			openMap(item) {
				const position = this.extractCoordinates(item.location)
				// 调用 UniApp 的打开地图方法
				  uni.openLocation({
				    latitude: position.latitude,  // 目标纬度
				    longitude: position.longitude, // 目标经度
				    name: item.title, // 目标名称
				    address: item.content || '', // 目标地址
				    scale: 18, // 地图缩放级别，范围5-18
				    
				    // 成功回调
				    success() {
				      console.log('地图打开成功');
				    },
				    
				    // 失败回调
				    fail(err) {
				      console.error('地图打开失败：', err);
				      uni.showToast({
				        title: '打开地图失败，请稍后重试',
				        icon: 'none',
				        duration: 2000
				      });
				    }
				  });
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

<style scoped lang="scss">
    .page {
        min-height: 100vh;
		background-color: #00618E;
    }
	.school-logo {
		width: vw(136);
		height: auto;
	}
</style>
