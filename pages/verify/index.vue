<template>
	<view>
		<!-- <verify-mp></verify-mp> -->
		<u-button text="人身核验" @click="showLogin = true"></u-button>
		<u-modal :show="showLogin"  title="用户信息" width="700rpx" @confirm="confirm">
			<view class="slot-content">
				<u--form
					labelPosition="left"
					:model="userInfo"
					:rules="rules"
					ref="uForm"
					labelWidth="200rpx"
				>
					<u-form-item
						label="姓名"
						prop="name"
						borderBottom
						ref="item1"
					>
						<u--input
							v-model="userInfo.name"
							border="none"
						></u--input>
					</u-form-item>
					<u-form-item
						label="身份证号"
						prop="idCard"
						borderBottom
						ref="item1"
					>
						<u--input
							v-model="userInfo.idCard"
							border="none"
						></u--input>
					</u-form-item>
				</u--form>
			</view>
		</u-modal>
	</view>
</template>

<script>
	const verify = require('../../wxcomponents/verify_mpsdk/main');
	export default {
		data() {
			return {
				showLogin: false,
				userInfo: {
					name: '',
					idCard: '',
				},
				rules: {
					'name': {
						type: 'string',
						required: true,
						message: '请填写姓名',
						trigger: ['blur', 'change']
					},
					'idCard': [
						{
							type: 'string',
							required: true,
							message: '请选择男或女',
							trigger: ['blur', 'change']
						},
						// {
						// 	// 自定义验证函数，见上说明
						// 	validator: this.validateIdCard,
						// 	message: '身份证号格式不正确',
						// 	// 触发器可以同时用blur和change
						// 	trigger: ['change','blur'],
						// }
					]
				},
			}
		},
		async onLoad() {
		  	verify.init();
			let params = {
				tenantId: 1,
				studentName: '韦鹏',
				idCard: '452231198903135019',
				redirectUrl: '/pages/verify/index',
			}
			const rlt = await this.$http.post('/app-api/face_verify/get-biz-token', params)
		},
		methods: {
			confirm() {
				// setTimeout(() => {
				// 	// 3秒后自动关闭
				// 	this.showLogin = false;
				// }, 3000)
				this.$refs.uForm.validate().then(async res => {
					uni.showToast('校验通过')
					try {
						let r = await this.$http.post('/app-api/cms/auth/studentLogin', this.userInfo)
					} catch (err) {
						console.log('错误', err)
					}
				}).catch(errors => {
					uni.showToast({
						title: '校验失败',
						icon: 'none'
					})
				})
			},
			renshenHeyan() {
				uni.startVerify({
				    data: {
				      token: '', // 必要参数，BizToken
				      startPath: '/pages/verify/index' // 必要参数，配置了verify核身组件的页面地址
				    },
				    success: (res) => { // 验证成功后触发
				      // res 包含验证成功的token, 这里需要加500ms延时，防止iOS下不执行后面的逻辑
				      // 验证成功后，拿到token后的逻辑处理，具体以客户自身逻辑为准
				    },
				    fail: (err) => {  // 验证失败时触发
				      // err 包含错误码，错误信息，弹窗提示错误
				    }
			  });
			},
			// 身份证号码验证方法
			validateIdCard(rule, value, callback) {
				// 身份证号码正则表达式
				const idCardReg = /(^\d{18}$)|(^\d{17}(\d|X|x)$)/;
				
				// 基本格式验证
				if (!idCardReg.test(value)) {
					callback(new Error('身份证号码格式不正确'));
					return;
				}
				
				// 加权因子
				const factor = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2];
				// 校验位对应值
				const parity = ['1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2'];
				
				// 计算校验位
				let sum = 0;
				for (let i = 0; i < 17; i++) {
					sum += parseInt(value[i]) * factor[i];
				}
				
				// 获取校验位
				const lastChar = value[17].toUpperCase();
				
				// 校验位验证
				if (parity[sum % 11] !== lastChar) {
					callback(new Error('身份证号码校验位错误'));
					return;
				}
				
				// 验证通过
				callback();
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

<style>

</style>
