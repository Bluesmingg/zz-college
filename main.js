import App from './App'
const a = '61643fe8f79f34d168364e6177bf900d'
// #ifndef VUE3
import Vue from 'vue'
import './uni.promisify.adaptor'
Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
  ...App
})
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'
import request from '@/utils/wx.request'
// console.log('request', request)
// @function vw($width){
// 	@return math.div($width, 375) * 100vw
// };
const vw = (width) => {
	return width / 375 * 100 + 'vw'
}
const onHandleSwPage = (url) => {
	uni.switchTab({
		url: url
	})
}
const onHandleNtPage = (url) => {
	uni.navigateTo({
		url: url,
		fail: err => {
			uni.switchTab({
				url: url
			})
		}
	})
}
const wxLogin = async () => {
	uni.login({
		success: async (res) => {
			console.log(res)
			let { code } = res
			// uni.setStorageSync('WX_CODE', code)
			const rlt = await request.get('/app-api/cms/wx/code2Session', {}, { code })
			console.log('----', rlt)
			uni.setStorageSync('USER_TOKEN', rlt)
		},
		fail: err => {
			console.log(err)
		}
	})
}
const formatRichTextImage = (html) => {
  if (!html) return ''
  
  // 1. 处理图片路径：确保是完整的http/https路径
  let formattedHtml = html.replace(/<img[^>]*src="([^"]+)"[^>]*>/gi, (match, src) => {
    // 如果是相对路径，添加域名前缀
    if (src && !/^https?:\/\//.test(src)) {
      // 替换为你的图片服务器域名
      src = 'https://你的图片服务器域名' + src
    }
    
    // 2. 添加图片样式：确保适应小程序宽度
    return `<img src="${src}" style="max-width: 100% !important; height: auto !important; display: block; margin: 0 auto;" />`
  })
  
  // 3. 处理其他可能影响显示的标签样式
  // formattedHtml = formattedHtml.replace(/<p[^>]*>/gi, '<p style="margin: 0.5em 0;">')
  
  return formattedHtml
}
const articleDetail = (item) => {
	if (item.openMode == 1) {
		uni.navigateTo({
			url: '/pages/article/index?'+item.param + '&redisKey=' + item.redisKey
		})
	} else if (item.openMode == 2) {
		uni.navigateTo({
			url: `/pages/webview/index?src=${item.webLink}`
		})
	} else if (item.openMode == 3) {
		uni.showLoading({
			title: '加载文件'
		})
		wx.downloadFile({
		  url: item.filePath,
		  success: function (res) {
			  uni.hideLoading()
		    let filePath = res.tempFilePath;
		    wx.openDocument({
		      filePath: filePath,
		      showMenu: true,
		      success: function (res) {
		        console.log('打开文档成功');
		      }
		    });
		  },
		  fail: (err) => {
		    // 处理下载失败的情况
		  }
		})
	}
}
export function createApp() {
  const app = createSSRApp(App)
  app.config.globalProperties.$http = request
  app.config.globalProperties.$vw = vw
  app.config.globalProperties.$onHandleSwPage = onHandleSwPage
  app.config.globalProperties.$onHandleNtPage = onHandleNtPage
  app.config.globalProperties.$wxLogin = wxLogin
  app.config.globalProperties.$formatRichTextImage = formatRichTextImage
  app.config.globalProperties.$articleDetail = articleDetail
  return {
    app
  }
}
// #endif