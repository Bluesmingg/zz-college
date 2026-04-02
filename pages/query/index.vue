<template>
	<view class="query-page">
		<!-- 自定义导航栏 -->
		<view class="custom-navbar" style="background-color: #00618E;">
			<view class="navbar-content">
				<text class="navbar-title">录取查询</text>
			</view>
		</view>

		<!-- 主要内容区域 -->
		<view class="main-content">
			<!-- 页面标题 -->
			<view class="page-header mlr16 mt24 mb32">
				<text class="fz24 fw text-dominant">录取查询</text>
				<text class="fz14 text-color-grey mt8">输入考生信息，快速查询录取结果</text>
			</view>

			<!-- 查询卡片 -->
			<view class="query-card card shadow-heavy">
				<view class="card-header mb24">
					<view class="header-icon">
						<u-icon name="search" size="24" color="#00618E"></u-icon>
					</view>
					<view class="header-text">
						<text class="fz20 fw text-dominant">录取结果查询</text>
						<text class="fz12 text-color-grey mt4">请确保信息准确无误</text>
					</view>
				</view>

				<view class="form-section">
					<!-- 考生姓名 -->
					<view class="form-item">
						<text class="form-label">
							<u-icon name="account" size="16" color="#00618E" class="mr8"></u-icon>
							考生姓名
						</text>
						<input
							v-model="formData.name"
							type="text"
							placeholder="请输入考生姓名"
							placeholder-class="placeholder"
							class="form-input"
						/>
					</view>

					<!-- 身份证号 -->
					<view class="form-item">
						<text class="form-label">
							<u-icon name="idcard" size="16" color="#00618E" class="mr8"></u-icon>
							身份证号
						</text>
						<input
							v-model="formData.idCard"
							type="idcard"
							placeholder="请输入18位身份证号码"
							placeholder-class="placeholder"
							class="form-input"
							maxlength="18"
						/>
					</view>

					<!-- 考生号 -->
					<view class="form-item">
						<text class="form-label">
							<u-icon name="edit-pen" size="16" color="#00618E" class="mr8"></u-icon>
							考生号
						</text>
						<input
							v-model="formData.examNumber"
							type="text"
							placeholder="请输入14位考生号"
							placeholder-class="placeholder"
							class="form-input"
							maxlength="14"
						/>
						<text class="form-hint fz12 text-color-grey mt4">可在准考证上找到</text>
					</view>

					<!-- 验证码 -->
					<view class="form-item">
						<text class="form-label">
							<u-icon name="shield" size="16" color="#00618E" class="mr8"></u-icon>
							验证码
						</text>
						<view class="captcha-input-group">
							<input
								v-model="formData.captcha"
								type="text"
								placeholder="请输入验证码"
								placeholder-class="placeholder"
								class="form-input captcha-input"
								maxlength="4"
							/>
							<view class="captcha-image-wrapper" @tap="refreshCaptcha">
								<image 
									:src="captchaUrl" 
									class="captcha-image"
									mode="aspectFit"
								/>
								<text class="refresh-text fz12 text-dominant mt4">点击刷新</text>
							</view>
						</view>
					</view>

					<!-- 查询按钮 -->
					<view class="mt32">
						<button
							class="btn btn-primary"
							:class="{ 'disabled': !canQuery }"
							:disabled="!canQuery"
							@tap="handleQuery"
						>
							<text class="btn-text">立即查询</text>
							<u-icon v-if="loading" name="loading" size="16" color="#ffffff" class="ml8"></u-icon>
						</button>
					</view>
				</view>
			</view>

			<!-- 信息卡片区域 -->
			<view class="info-cards mt24">
				<!-- 查询说明 -->
				<view class="info-card card shadow-light">
					<view class="card-header-with-icon">
						<u-icon name="info-circle" size="20" color="#00618E" class="mr12"></u-icon>
						<text class="fz18 fw text-dominant">查询说明</text>
					</view>
					<view class="instruction-list mt16">
						<view class="instruction-item" v-for="(item, idx) in instructionList" :key="idx">
							<view class="instruction-bullet"></view>
							<text class="fz14">{{ item }}</text>
						</view>
					</view>
				</view>

				<!-- 常见问题 -->
				<view class="info-card card shadow-light mt16" v-if="faqList.length > 0">
					<view class="card-header-with-icon">
						<u-icon name="question-circle" size="20" color="#00618E" class="mr12"></u-icon>
						<text class="fz18 fw text-dominant">常见问题</text>
					</view>
					<view class="faq-list mt16">
						<view 
							v-for="(item, index) in faqList" 
							:key="index"
							class="faq-item"
							@tap="toggleFaq(index)"
						>
							<view class="faq-question">
								<text class="fz16 fw">{{ index + 1 }}. {{ item.question }}</text>
								<u-icon 
									:name="item.expanded ? 'arrow-up' : 'arrow-down'" 
									size="16" 
									color="#00618E"
									class="ml12"
								></u-icon>
							</view>
							<view v-if="item.expanded" class="faq-answer mt12">
								<text class="fz14 text-color-grey">{{ item.answer }}</text>
							</view>
						</view>
					</view>
				</view>
			</view>
			
			<!-- 联系招办 -->
			<view class="contact-card br16 bgw mt24">
				<view class="card-header">
					<text class="fz18 fw">联系方式</text>
				</view>
				<view class="contact-content">
					<view class="contact-item" @tap="makePhoneCall">
						<u-icon name="phone" size="16" color="#00618E" class="mr12"></u-icon>
						<text class="fz16">咨询电话：0772-268XXXX</text>
					</view>
					<view class="contact-item mt16" @tap="navigateToContact">
						<u-icon name="map" size="16" color="#00618E" class="mr12"></u-icon>
						<text class="fz16">学校地址：广西柳州市鱼峰区</text>
					</view>
					<view class="contact-item mt16" @tap="navigateToWebsite">
						<u-icon name="link" size="16" color="#00618E" class="mr12"></u-icon>
						<text class="fz16">官方网站：www.gxhuizhao.com</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 结果弹窗 -->
		<u-modal
			v-model="showResult"
			:title="resultTitle"
			:content="resultContent"
			:show-cancel-button="true"
			confirm-text="知道了"
			cancel-text="重新查询"
			@confirm="showResult = false"
			@cancel="handleRequery"
		></u-modal>
	</view>
</template>

<script>
	import { throttle } from '@/utils/common'
	
	export default {
		data() {
			return {
				formData: {
					name: '',
					idCard: '',
					examNumber: '',
					captcha: ''
				},
				captchaUrl: 'https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/captcha_placeholder.png',
				loading: false,
				showResult: false,
				resultTitle: '',
				resultContent: '',
				instructionList: [
					'请确保输入的信息与高考报名信息一致',
					'考生号为14位，可在准考证上找到',
					'查询结果以招生办公布为准，如有疑问请联系招办',
					'查询高峰期可能出现延迟，请耐心等待'
				],
				faqList: [
					{
						question: '什么时候可以查询录取结果？',
						answer: '录取结果通常在各省录取批次结束后1-2个工作日内公布，具体时间请关注招生办公布的通知。',
						expanded: false
					},
					{
						question: '忘记考生号怎么办？',
						answer: '考生号可以在准考证、成绩通知单上找到，也可联系当地招生考试机构查询。',
						expanded: false
					},
					{
						question: '查询结果显示"未录取"是什么意思？',
						answer: '表示在当前批次未被我校录取，请关注后续补录或其他批次录取信息。',
						expanded: false
					},
					{
						question: '录取通知书什么时候发放？',
						answer: '录取通知书通常在录取结果公布后15个工作日内通过EMS邮寄，请注意查收。',
						expanded: false
					}
				]
			}
		},
		computed: {
			canQuery() {
				return this.formData.name &&
					this.formData.idCard &&
					this.formData.examNumber &&
					this.formData.captcha &&
					!this.loading
			}
		},
		onLoad() {
			this.refreshCaptcha()
		},
		methods: {
			// 刷新验证码
			refreshCaptcha() {
				// 实际项目中应该调用API获取验证码
				const timestamp = new Date().getTime()
				this.captchaUrl = `https://app.gxhuizhao.com/app-api/cms/cdn/getCdnUrlParam?path=/20250721/captcha_placeholder.png&t=${timestamp}`
			},
			
			// 处理查询
			handleQuery: throttle(function() {
				if (!this.canQuery) return
				
				this.loading = true
				
				// 模拟API调用
				setTimeout(() => {
					this.loading = false
					
					// 这里应该是实际的API调用
					// const params = { ...this.formData }
					// this.$http.post('/app-api/admission/query', params).then(res => {
					//   this.handleQueryResult(res)
					// }).catch(err => {
					//   uni.showToast({ title: '查询失败', icon: 'none' })
					// })
					
					// 模拟成功查询结果
					this.handleQueryResult({
						success: true,
						data: {
							status: '已录取',
							major: '计算机科学与技术',
							college: '计算机与通信工程学院',
							admissionNumber: '20250800123456',
							admissionDate: '2025-08-20'
						}
					})
				}, 1500)
			}, 1000),
			
			// 处理查询结果
			handleQueryResult(res) {
				if (res.success) {
					const data = res.data
					this.resultTitle = '查询结果'
					this.resultContent = `恭喜您！您已被我校${data.college}的${data.major}专业录取。

录取编号：${data.admissionNumber}
录取时间：${data.admissionDate}

请等待录取通知书的发放。`
				} else {
					this.resultTitle = '查询结果'
					this.resultContent = '未查询到您的录取信息。可能原因：\n1. 信息输入有误\n2. 录取批次尚未公布\n3. 未被我校录取\n\n如有疑问请联系招生办公室。'
				}
				this.showResult = true
			},
			
			// 重新查询
			handleRequery() {
				this.showResult = false
				this.formData.captcha = ''
				this.refreshCaptcha()
			},
			
			// 切换常见问题
			toggleFaq(index) {
				this.faqList[index].expanded = !this.faqList[index].expanded
			},
			
			// 拨打电话
			makePhoneCall() {
				uni.makePhoneCall({
					phoneNumber: '07722680000'
				})
			},
			
			// 跳转到联系方式页面
			navigateToContact() {
				uni.navigateTo({
					url: '/pages/contact/detail'
				})
			},
			
			// 跳转到官网
			navigateToWebsite() {
				uni.navigateTo({
					url: '/pages/webview/index?url=https://www.gxhuizhao.com'
				})
			}
		}
	}
</script>

<style scoped lang="scss">
	.query-page {
		min-height: 100vh;
		background: linear-gradient(180deg, #F0F3F5 0%, #FFFFFF 100%);
	}
	
	.custom-navbar {
		height: vw(88);
		display: flex;
		align-items: center;
		padding: 0 vw(16);
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 999;
		background: linear-gradient(135deg, #00618E 0%, #0085C9 100%);
		box-shadow: 0 vw(2) vw(8) rgba(0, 97, 142, 0.2);
	}
	
	.navbar-content {
		flex: 1;
		display: flex;
		justify-content: center;
		align-items: center;
	}
	
	.navbar-title {
		font-size: vw(18);
		font-weight: 600;
		color: #ffffff;
	}
	
	.main-content {
		padding: vw(108) vw(16) vw(32);
	}
	
	.page-header {
		display: flex;
		flex-direction: column;
	}
	
	.card-header-with-icon {
		display: flex;
		align-items: center;
	}
	
	.header-icon {
		width: vw(40);
		height: vw(40);
		display: flex;
		align-items: center;
		justify-content: center;
		background: linear-gradient(135deg, rgba(0, 97, 142, 0.1) 0%, rgba(0, 97, 142, 0.05) 100%);
		border-radius: vw(12);
		margin-right: vw(12);
	}
	
	.header-text {
		display: flex;
		flex-direction: column;
	}
	
	.form-section {
		.form-item {
			background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%);
			border: vw(1) solid rgba(0, 97, 142, 0.1);
			border-radius: vw(12);
			padding: vw(16);
			margin-bottom: vw(16);
			transition: all 0.3s ease;
			
			&:focus-within {
				border-color: #00618E;
				box-shadow: 0 vw(2) vw(8) rgba(0, 97, 142, 0.1);
			}
		}
		
		.form-label {
			font-size: vw(14);
			font-weight: 500;
			color: #333333;
			display: flex;
			align-items: center;
			margin-bottom: vw(8);
		}
		
		.form-input {
			font-size: vw(16);
			height: vw(24);
			line-height: vw(24);
			background-color: transparent;
			width: 100%;
		}
		
		.form-hint {
			display: block;
		}
		
		.placeholder {
			color: #999999;
			font-size: vw(14);
		}
		
		.captcha-input-group {
			display: flex;
			align-items: stretch;
			gap: vw(12);
		}
		
		.captcha-input {
			flex: 1;
		}
		
		.captcha-image-wrapper {
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			background: linear-gradient(135deg, #FFFFFF 0%, #F0F3F5 100%);
			border: vw(1) solid rgba(0, 97, 142, 0.1);
			border-radius: vw(8);
			padding: vw(8);
			min-width: vw(100);
			transition: all 0.3s ease;
			
			&:active {
				background: linear-gradient(135deg, #F0F3F5 0%, #FFFFFF 100%);
				transform: scale(0.98);
			}
		}
		
		.captcha-image {
			width: vw(80);
			height: vw(36);
		}
		
		.refresh-text {
			font-size: vw(10);
		}
	}
	
	.info-cards {
		display: flex;
		flex-direction: column;
		gap: vw(16);
	}
	
	.info-card {
		padding: vw(20);
	}
	
	.instruction-list {
		display: flex;
		flex-direction: column;
		gap: vw(12);
	}
	
	.instruction-item {
		display: flex;
		align-items: flex-start;
		gap: vw(8);
	}
	
	.instruction-bullet {
		flex-shrink: 0;
		width: vw(6);
		height: vw(6);
		background-color: #00618E;
		border-radius: 50%;
		margin-top: vw(6);
	}
	
	.faq-list {
		display: flex;
		flex-direction: column;
		gap: vw(12);
	}
	
	.faq-item {
		background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%);
		border: vw(1) solid rgba(0, 97, 142, 0.1);
		border-radius: vw(12);
		padding: vw(16);
		transition: all 0.3s ease;
		
		&:active {
			background: linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%);
		}
	}
	
	.faq-question {
		display: flex;
		justify-content: space-between;
		align-items: center;
		cursor: pointer;
	}
	
	.faq-answer {
		padding-top: vw(12);
		border-top: vw(1) dashed rgba(0, 97, 142, 0.2);
	}
	
	.contact-content {
		padding-top: vw(16);
		
		.contact-item {
			display: flex;
			align-items: center;
			padding: vw(12) 0;
			border-bottom: vw(1) solid rgba(0, 97, 142, 0.1);
			transition: all 0.3s ease;
			
			&:last-child {
				border-bottom: none;
			}
			
			&:active {
				background: rgba(0, 97, 142, 0.05);
				border-radius: vw(8);
			}
		}
	}
</style>