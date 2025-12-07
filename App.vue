<script>
	export default {
		onLaunch: async function() {
			
			let isTime = 1764378000 * 1000
			uni.setTabBarItem({
				index: 2,
				text: (new Date()).getTime() > isTime ? '智能答疑':'学校概况'
			})
			// await this.$wxLogin()
			console.log('App Launch')
			const systemInfo = uni.getSystemInfoSync();
			this.statusBarHeight = systemInfo.statusBarHeight || 0;

			// 获取胶囊按钮信息
			const menuButtonInfo = uni.getMenuButtonBoundingClientRect();
			this.menuButtonInfo = menuButtonInfo;

			// 计算导航栏高度
			if (menuButtonInfo) {
			// 如果存在胶囊按钮
			this.navBarHeight = menuButtonInfo.height + (menuButtonInfo.top - this.statusBarHeight) * 2;
			} else {
			// 如果不存在胶囊按钮（例如在某些非微信小程序平台）
			this.navBarHeight = 44; // 默认导航栏高度
			}
			uni.setStorageSync('headerInfo', {
				statusBarHeight: this.statusBarHeight,
				navBarHeight: this.navBarHeight,
				menuButtonInfo: this.menuButtonInfo
			})
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style lang="scss">
	/*每个页面公共css */
	.next-btn {
		height: vw375(16);
		background-color: #E19559;
	}
	.content-page {
		min-height: 100vh;
		width: 100vw;
		background: radial-gradient(circle at top right, #00618E40 0%, transparent 50%);
		overflow: hidden;
		box-sizing: border-box;
	}
	.uimg {
		width: vw(200);
		height: vw(80);
	}
	.gradient {
		background-image: linear-gradient(to bottom, #00618E40, 
		#ffffff);
		background-size: 100% 250px;
		background-repeat: no-repeat;
		}
	.min-height-100 {
		min-height: 100vh;
		box-sizing: border-box;
	}
	.show-logo-44 {
		width: vw(44);
		height: vw(44);
	}
	.by {
		box-shadow: 0 vw(3) vw(8) #efefef;
	}
	.line-clamp-2 {
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2; /* 限制为三行 */
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.line-cs-clamp-1 {
		// display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 1; /* 限制为三行 */
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.line-clamp-1 {
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 1; /* 限制为三行 */
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.bg-blue {
		background-color: #00618E!important;
	}
	.bg-logo {
		background: url(http://cdn.gxhuizhao.com/20250729/mini-program-logo-bg_1753789819613.png) no-repeat;
		background-size: 100% 100%;
		width: vw(200);
		height: vw(200);
		position: fixed;
		right: vw(-40);
		top: vw(-40)
	}
	.ptr {
		position: relative;
	}
	.ptr::after {
		content: '';
		border-radius: 100%;
		background: url(http://cdn.gxhuizhao.com/20250729/mini-program-logo-bg_1753789819613.png) no-repeat;
		background-size: 100% 100%;
		width: vw(200);
		height: vw(200);
		position: absolute;
		right: vw(-40);
		top: vw(-40);
		z-index: 0;
	}
</style>
