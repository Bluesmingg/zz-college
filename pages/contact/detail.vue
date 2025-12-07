<template>
	<view class="page bsb ovh ptr" :style="{paddingTop: headerHeight + 'px'}">
		<u-sticky>
			<u-navbar
				title="联系招办"
				@rightClick="rightClick"
				:autoBack="true"
				:bgColor="!navBar ? '#ffffff00':'#ffffff'"
				:leftIconColor="!navBar ? '#ffffff':'#333333'"
				:titleColor="!navBar ? '#ffffff':'#333333'"
			>
			</u-navbar>
		</u-sticky>
		<!-- 右上角背景图 -->
		<!-- <view class="bg-logo"></view> -->
		<view class="mt24 ml24">
			<image mode="widthFix" class="school-logo ml12" src="https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250813/mini-program-kj-w-logo_1755055447063.png"></image>
		</view>
		<view class="p16">
			<view class="br16 bgw p12 mt12 cls-fl" v-for="(item, index) in list" :key="index">
				<view class="it-box" v-for="(itemChild, indexChild) in item" :key="indexChild">
					<view class="flex alc">
						<image mode="widthFix" class="sc-icon mr12" :src="itemChild.imageUrl"></image> {{ itemChild.title }}
					</view>
					<view class="mt12 flex p12 jsp br16 bgg alc fz14">
						<view class="flex" v-if="itemChild.sort == 1">
							<view class="mr12" v-for="(iss, ig) in extractPhoneNumbers(itemChild.telNumber || itemChild.content).landlines" @click="makePhoneCall(iss)">
								{{ iss }}
							</view>
						</view>
						<view class="" v-else-if="itemChild.sort == 1">
							{{ itemChild.telNumber || itemChild.content }}
						</view>
						<view class="" v-else-if="itemChild.sort == 4">
							<view class="flex alc">
								<view class="">
									<image class="qr-code" :show-menu-by-longpress="true" :src="itemChild.imageUrl" mode="widthFix"></image>
								</view>
								<view class="ml12">
									长按识别二维码
								</view>
							</view>
						</view>
						<view class="" v-else>
							{{ itemChild.telNumber || itemChild.content }}
						</view>
						<view class="btn-cs plr12" v-if="itemChild.sort == 1" @click="makePhoneCall(extractPhoneNumbers(itemChild.telNumber || itemChild.content).landlines[0] || '')">
							拨打
						</view>
					</view>
				</view>
			</view>
			
			<!-- <view class="br16 bgw p12 mt12">
				<view class="flex alc">
					<image mode="widthFix" class="sc-icon mr12" src="https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250723/mini-program-phone_1753249243452.png"></image> 招办电话
				</view>
				<view class="mt12 flex p12 jsp br16 bgg alc fz14">
					<view class="">
						0772-2687735  0772-2686603
					</view>
					<view class="btn-cs plr12">
						拨打
					</view>
				</view>
			</view>
			
			<view class="br16 bgw p12 mt12">
				
				
				<view class="flex alc mt12">
					<image mode="widthFix" class="sc-icon mr12" src="https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250723/mini-program-email_1753249206958.png"></image> 邮政编码
				</view>
				<view class="mt12 flex p12 jsp br16 bgg alc fz14">
					<view class="">
						545006
					</view>
				</view>
				
				<view class="flex alc mt12">
					<image mode="widthFix" class="sc-icon mr12" src="https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250723/mini-program-chuanz_1753249197963.png"></image> 传真
				</view>
				<view class="mt12 flex p12 jsp br16 bgg alc fz14">
					<view class="">
						0772-2686186
					</view>
				</view>
				
				<view class="flex alc mt12">
					<image mode="widthFix" class="sc-icon mr12" src="https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250723/mini-program-yx_1753249257293.png"></image> 邮箱
				</view>
				<view class="mt12 flex p12 jsp br16 bgg alc fz14">
					<view class="">
						gxutzsb@163.com
					</view>
				</view>
			</view>
			
			
			<view class="br16 bgw p12 mt12">
				<view class="flex alc">
					<image mode="widthFix" class="sc-icon mr12" src="https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250723/mini-program-net_1753249238938.png"></image> 广西科技大学招生信息网
				</view>
				<view class="mt12 flex p12 jsp br16 bgg alc fz14">
					<view class="">
						http://www.gxust.edu.cn/zsw/
					</view>
				</view>
			</view>
			
			<view class="br16 bgw p12 mt12">
				<view class="flex alc">
					<image mode="widthFix" class="sc-icon mr12" src="https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250723/mini-program-zs_1753249261985.png"></image> 招办小程序
				</view>
				<view class="mt12 flex p12 br16 bgg alc fz14">
					<view class="">
						<image class="qr-code" src="https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250814/mini-program-qrcode_1755184818481.jpg" mode="widthFix"></image>
					</view>
					<view class="ml12">
						长按识别二维码
					</view>
				</view>
			</view>
			
			<view class="br16 bgw p12 mt12">
				<view class="flex alc">
					<image mode="widthFix" class="sc-icon mr12" src="https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250723/mini-program-gz_1753249218437.png"></image> 学校公众号
				</view>
				<view class="mt12 flex p12 br16 bgg alc fz14">
					<view class="">
						<image class="qr-code" src="https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250814/mini-program-qrcode-gz_1755184825011.png" mode="widthFix"></image>
					</view>
					<view class="ml12">
						长按识别二维码
					</view>
				</view>
			</view> -->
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
				list: []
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
			makePhoneCall(phone) {
			    const phoneNumber = phone; // 按需替换成实际需拨打的电话号码
			    uni.makePhoneCall({
			      phoneNumber: phoneNumber,
			      success: function () {
			        console.log('拨打电话成功');
			      },
			      fail: function (res) {
			        console.log('拨打电话失败：', res);
			      }
			    })
			},
			groupBy(array, field) {
			  return array.reduce((result, item) => {
			    // 获取当前项的字段值作为分组键
			    const key = item[field];
			    
			    // 如果该键不存在于结果中，则初始化一个空数组
			    if (!result[key]) {
			      result[key] = [];
			    }
			    
			    // 将当前项添加到对应的分组中
			    result[key].push(item);
			    
			    return result;
			  }, {}); // 初始值为一个空对象
			},
			async getData(params) {
				const rlt = await this.$http.post('/app-api/cms/contact/get_json_url', params)
				if (rlt) {
					const res = await this.$http.get(rlt, {})
					const gb = this.groupBy(res, 'sort')
					this.list = gb
				}
			},
			// 实例
			handleClick: throttle((txt, e) => {
			}, 300),
			extractPhoneNumbers(text) {
			    // 匹配手机号码：11位数字，以1开头
			    const mobileRegex = /1[3-9]\d{9}/g;
			    
			    // 匹配固定电话：可能带有区号，中间可能有分隔符
			    // 格式支持：010-12345678, 02112345678, (021)12345678, 021-1234-5678等
			    const landlineRegex = /(?:0\d{2,3}[-.\s]?)?\d{7,8}(?:[-.\s]?\d{1,4})?/g;
			    
			    // 提取并去重
			    const mobiles = [...new Set(text.match(mobileRegex) || [])];
			    const landlines = [...new Set(text.match(landlineRegex) || [])];
			    
			    // 过滤掉可能被误判为固定电话的手机号
			    const filteredLandlines = landlines.filter(landline => {
			        // 移除分隔符后检查是否为11位数字且以1开头
			        const cleaned = landline.replace(/\D/g, '');
			        return !(cleaned.length === 11 && cleaned.startsWith('1'));
			    });
			    return {
			        mobiles,
			        landlines: filteredLandlines
			    };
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
		width: vw(156);
		height: auto;
	}
	.sc-icon {
		width: vw(24);
		height: vw(24);
	}
	.btn-cs {
		line-height: vw(24);
		border-radius: vw(24);
		border: vw(1) dashed #00618E;
		color: #00618E;
	}
	.bg-logo {
	    // opacity: 0.5;
		z-index: 0;
		border-radius: 100%;
	}
	.qr-code {
		width: vw(80);
		height: vw(80);
	}
	.cls-fl .it-box:not(:last-child) {
		margin-bottom: vw(12);
	}
</style>
