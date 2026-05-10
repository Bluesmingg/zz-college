<template>
	<view class="xxxx" v-if="show">
		<up-tabbar
			:value="value"
			:fixed="true"
			:placeholder="false"
			:safeAreaInsetBottom="true"
			activeColor="#00618E"
		>
			<up-tabbar-item text="首页" @click="$onHandleSwPage('/pages/index/index')" >
				<template #active-icon>
					<image
						class="u-page__item__slot-icon"
						src="/static/image/home-select.png"
					></image>
				</template>
				<template #inactive-icon>
					<image
						class="u-page__item__slot-icon"
						src="/static/image/home.png"
					></image>
				</template>
			</up-tabbar-item>
			<up-tabbar-item text="学院专业" @click="$onHandleSwPage('/pages/majorsInfo/listTabbar')" >
				<template #active-icon>
					<image
						class="u-page__item__slot-icon"
						src="/static/image/major-select.png"
					></image>
				</template>
				<template #inactive-icon>
					<image
						class="u-page__item__slot-icon"
						src="/static/image/major.png"
					></image>
				</template>
			</up-tabbar-item>
			 <!-- @click="$onHandleSwPage('/pages/school/index')" -->
			<up-tabbar-item class="xxxs" bulge imgUrl="https://cdn.gxhuizhao.com/20250805/mini-program-tabbar-yes_1754379671344.png" bulgeStyle="width:  48px; height: 48px; margin-top: -24px; border-radius: 48px; border: 2px solid #fff" text="学校" icon="play-right"></up-tabbar-item>
			<up-tabbar-item text="智能答疑" @click="$onHandleSwPage('/pages/QA/index')" >
				<template #active-icon>
					<image
						class="u-page__item__slot-icon"
						src="/static/image/status-select.png"
					></image>
				</template>
				<template #inactive-icon>
					<image
						class="u-page__item__slot-icon"
						src="/static/image/status.png"
					></image>
				</template>
			</up-tabbar-item>
			<up-tabbar-item text="我的" @click="$onHandleSwPage('/pages/mine/index')" >
				<template #active-icon>
					<image
						class="u-page__item__slot-icon"
						src="/static/image/mine-select.png"
					></image>
				</template>
				<template #inactive-icon>
					<image
						class="u-page__item__slot-icon"
						src="/static/image/mine.png"
					></image>
				</template>
			</up-tabbar-item>
		</up-tabbar>
	</view>
</template>

<script>
	import { throttle, useDebounce } from '@/utils/common'
	export default {
		props: {
			value: '',
			show: false
		},
		data() {
			return {
				
			}
		},
		onLoad() {
			console.log('this.value', this.value)
		},
		methods: {
			// 实例
			handleClick: throttle((txt, e) => {
				console.log('--', txt)
			}, 1000)
		}
	}
</script>

<style lang="scss" scoped>
	.u-page__item__slot-icon {
		width: 24px;
		height: 24px;
	}
	::v-deep .u-tabbar__content {
		border-top: 2px soild blue;
	}
</style>
