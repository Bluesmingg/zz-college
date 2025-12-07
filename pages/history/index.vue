<template>
	<view class="page">
		<view class="u-sticky-doc">
			<u-sticky :zIndex="10000" bgColor="#ffffff">
				<view class="" style="padding: 6px 12px;">
					<u-search v-model="params.major" @search="getData" @custom="getData" :showAction="true" actionText="搜索" placeholder="请输入专业名称"></u-search>
				</view>
				<view class="tabs-box-history flex jsa fz14 plr12 ptb12 pr">
					<view class="search-item flex1 flex alc" v-for="(item, index) in list" :key="index" :class="[ index == 0 ? 'rs' : '', index > 0 ? 'jc' : '' ]" @click="!show ? show = true : show = true, current = index">
						<view class="mr6 line-clamp-1">
							{{ item.name }}
						</view>
						<u-icon name="arrow-down" size="12" color="#00618E45" ></u-icon>
					</view>
				</view>
			</u-sticky>
		</view>
		<u-popup :show="show" @close="close" @open="open" mode="top" :overlay="false" :topDistance="tabHeight" :zIndex="9999">
			<view class="p12 cas">
				<!-- <scroll-view scroll-y="true" style="max-height: 85vh;" v-if="current == 0">
					<u-collapse
						@change="change"
						@close="close"
						@open="open"
					  >
						<u-collapse-item
						  v-for="(item, index) in city"
						  :title="item.name"
						  :name="item.id"
						>
						  <view class="city-list" v-for="(itemChild, indexChild) in item.children" @click="onHandleToSelect(itemChild), params.area = params.area ? '' : itemChild.name, getData()" :class="[changeCity.id == itemChild.id ? 'action':'']">
							{{ itemChild.name }}
						  </view>
						</u-collapse-item>
						
					</u-collapse>
				</scroll-view> -->
				<view class="" v-if="current == 0">
					<view class="fz14 text-color-grey">
						招生地区
					</view>
					<view class="flex years-box fz14 mt12">
						<view class="years-item" v-for="(item, index) in city" @click="onHandleYearSelect(item, 'area'), getData()" :class="[list[current].name == item ? 'years-item-action':'']">
							{{ item }}
						</view>
					</view>
				</view>
				<view class="flex years-box fz14" v-if="current == 1">
					<view class="years-item" v-for="(item, index) in getYear()" @click="onHandleYearSelect(item, 'yearPlan'), getData()" :class="[list[current].name == item ? 'years-item-action':'']">
						{{ item }}
					</view>
				</view>
				<view class="flex years-box fz14" v-if="current == 2">
					<view class="years-item" v-for="(item, index) in family" @click="onHandleYearSelect(item.name, 'batch'), getData()" :class="[list[current].name == item.name ? 'years-item-action':'']">
						{{ item.name }}
					</view>
				</view>
				<view class="flex years-box fz14" v-if="current == 3">
					<view class="years-item" v-for="(item, index) in campus" @click="onHandleYearSelect(item.name, 'campus'), getData()" :class="[list[current].name == item.name ? 'years-item-action':'']">
						{{ item.name }}
					</view>
				</view>
			</view>
		</u-popup>
		<view class="th tr br-t fz16 fw tc lh40 bsb">
			各专业历年分数
		</view>
		<scroll-view scroll-x="true">
			<view class="br-b flex fz14 tc lh34 bsb fw" style="width: 100%">
				<view class="flex40 tr th ">
					专业
				</view>
				<view class="flex15 tr th  txt-color-ograng">
					最高
				</view>
				<view class="flex15 tr th  txt-color-success">
					最低
				</view>
				<view class="flex15 tr th  txt-color-blue">
					平均
				</view>
				<view class="flex20 tr th  txt-color-ograng">
					录取人数
				</view>
				<view class="flex20 tr th ">
					最低分位次
				</view>
				<view class="flex20 tr th ">
					最高分位次
				</view>
			</view>
			<view class="" style="min-height: 70vh">
				<view class="tr flex fz14 lh34 bsb" v-for="(item, index) in dataList">
					<view class="flex40 plr12 bsb tc line-cs">
						{{ item.major }}
					</view>
					<view class="flex15 txt-color-ograng tc line-cs">
						{{ item.topScore || 0}}
					</view>
					<view class="flex15 txt-color-success tc line-cs">
						{{ item.lowScore || 0}}
					</view>
					<view class="flex15 txt-color-blue tc line-cs">
						{{ item.avgScore || 0}}
					</view>
					<view class="flex15 txt-color-ograng tc line-cs">
						{{ item.quota || 0}}
					</view>
					<view class="flex20 tc line-cs">
						{{ item.controlScoreLow || 0}}
					</view>
					<view class="flex25 tc line-cs">
						{{ item.controlScoreTop || 0}}
					</view>
				</view>
			</view>
		</scroll-view>
	</view>
</template>

<script>
	import { throttle, useDebounce } from '@/utils/common'
	export default {
		data() {
			return {
				current: 0,
				tabHeight: 0,
				show: false,
				title: 'Hello',
				list: [
					{
						name: '全部',
						label: '全部',
						value: 'area'
					},
					{
						name: '年份',
						label: '年份',
						value: 'yearPlan'
					},
					{
						name: '批次',
						label: '批次'
					},
					{
						name: '科类',
						label: '科类'
					}
				],
				family: [
					{
						name: '本科'
					},
					{
						name: '专科'
					},
				],
				campus: [
					{
						name: '物理类'
					},
					{
						name: '历史类'
					},
					{
						name: '艺术（物理类）'
					},
					{
						name: '艺术（历史类）'
					},
					{
						name: '体育（物理类）'
					}
				],
				dataList: [],
				params: {
					pageNo: 1,
					pageSize: 10,
					area: '',
					yearPlan: 0,
					batch: '',
					subject: '',
					major: ''
				},
				dataList: [],
				city: [],
				changeCity: {}
			}
		},
		onLoad() {
			this.initSearch()
			this.getArea()
			this.getData()
		},
		onShow(){
			this.getEleHeight('.u-sticky-doc', 'tabHeight')	
		},
		methods: {
			initSearch() {
				console.log('马列隔壁')
				let defaultData = {
					area: '广西壮族自治区',
					yearPlan: new Date().getFullYear()
				}, listIndex = 0
				Object.keys(defaultData).forEach((item, index) => {
					console.log(item)
					listIndex = this.list.findIndex(map => map.value == item)
					this.current = listIndex
					// this.params[item] = defaultData[item]
					// console.log()
					this.onHandleYearSelect(defaultData[item], item)
				})
			},
			async getArea() {
				const rlt = await this.$http.get('/app-api/cms/admission-plan/areaList', {})
				this.city = rlt
			},
			onHandleYearSelect(item, field) {
				
				this.params[field] = this.params[field] == item ? '' : item
				this.list[this.current].name = this.list[this.current].name == item ? this.list[this.current].label : item
				this.show = false
			},
			getYear() {
				// 获取当前年份
				const currentYear = new Date().getFullYear();
				
				// 生成近5年的年份数组（从当前年往前推4年）
				const recentYears = [];
				for (let i = 0; i < 5; i++) {
				  recentYears.push(currentYear - i);
				}
				return recentYears
			},
			onHandleToSelect(item) {
				this.changeCity = item
				this.show = false
				this.list[this.current].name = item.name
			},
			// 实例
			handleClick: throttle((txt, e) => {
			}, 300),
			getEleHeight(dom, field) {
				uni.createSelectorQuery().in(this)
					.select(dom)
					.boundingClientRect(data => {
						this[field] = data.height + 'px'
					})
					.exec();
			},
			async getData() {
				try {					
					const res = await this.$http.post('/app-api/cms/hisscore/list', this.params)
					console.log('---',res)
					if (res.length == 0 && this.params.yearPlan == new Date().getFullYear()) {
						this.onHandleYearSelect(this.getYear()[1], 'yearPlan')
						this.getData()
						return
					}
					if (res) {
						this.dataList = res
						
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
	.rs {
		flex: 0 0 35%
	}
	.tabs-box-history .search-item:not(:last-child) {
		border-right: vw(1) solid #00618E45;
	}
	.th {
		background: #00618E35;
	}
	.br-t {
		border-top: vw(1) dashed #00618E70 !important;
	}
	.br-b {
		border-bottom: vw(1) dashed #00618E70 !important;
	}
	.tr view {
		box-sizing: border-box;
		
	}
	.tr {
		// border-bottom: vw(1) dashed #00618E35;
	}
	.tr view:not(:last-child) {
		border-right: vw(1) dashed #00618E45;
	}
	.line-cs {
		border-bottom: vw(1) dashed #00618E45;
	}
	.city-list {
		padding-left: vw(24);
		line-height: vw(44);
	}
	.action {
		color: #00618E
	}
	.cas {
		box-shadow: 0 3px 3px #f1f0f0;
	}
	.s-content-box {
		top: vw(32);
		width: 100vh;
	}
	.area-list {
		padding: vw(4) vw(8);
		background-color: #F0F3F5;
	}
	.years-box {
		gap: vw(8);
		flex-wrap: wrap;
	}
	.years-item {
		// border: vw(1) solid #00618E30;
		padding: vw(6) vw(12);
		border-radius: vw(48);
		background-color: #F0F3F5;
	}
	.years-item-action {
		border-color: #00618E;
		color: #00618E;
		background-color: #00618E30;
	}
	.thb {
		background: #00618E35;
	}
</style>
