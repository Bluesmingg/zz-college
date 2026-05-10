<template>
  <view class="page">
    <!-- 状态栏占位 + 刘海屏适配 -->
    <view class="status-bar" :style="{ height: statusBarHeight + 'px' }"></view>
    
    <!-- 顶部标题区域 -->
    <view class="header-area">
      <view class="header">
        <view class="back-btn" @click="goBack">
          <image class="back-icon" src="/static/image/返回.png" mode="aspectFit" />
        </view>
        <text class="header-title">招生章程</text>
        <view class="header-placeholder"></view>
      </view>
    </view>

    <!-- 内容区域 -->
    <view class="content">
      <!-- 全屏铺满背景图 -->
      <image class="bg-content" src="/static/image/contactUs/矩形 214.png" />

      <!-- 滚动内容 -->
      <scroll-view class="scroll-area" scroll-y="true">
        <view class="content-inner">
          <!-- 列表容器：白色背景卡片 -->
          <view class="list-container">
            <!-- 加载中 -->
            <view v-if="loading" class="loading-state">
              <text class="loading-text">加载中...</text>
            </view>
            
            <!-- 空状态 -->
            <view v-else-if="dataList.length === 0" class="empty-state">
              <text class="empty-text">暂无数据</text>
            </view>
            
            <!-- 列表项 -->
            <view 
              v-else
              class="list-item" 
              v-for="(item, index) in dataList" 
              :key="index"
              @click="handleClick(item)"
            >
              <text class="item-title">{{ item.title }}</text>
              <text class="item-date">{{ item.date }}</text>
            </view>
          </view>
        </view>
      </scroll-view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      statusBarHeight: 0,
      loading: false,
      dataList: []
    }
  },
  onLoad() {
    // 刘海屏 / 胶囊栏 标准适配
    const systemInfo = uni.getSystemInfoSync()
    this.statusBarHeight = systemInfo.statusBarHeight || 20
    
    // 加载招生章程数据
    this.loadAdmissionList()
  },
  methods: {
    async loadAdmissionList() {
      this.loading = true
      
      try {
        // 固定传参
        const requestData = { param: 'categoryId=105' }
        console.log('招生章程请求参数:', requestData)
        
        const res = await this.$http.post('/app-api/cms/categoryDetail/getJsonUrl', requestData)
        console.log('招生章程接口原始返回:', res)
        
        // 处理返回数据：可能是JSON字符串、对象或URL链接
        let data = res
        
        // 如果是字符串，尝试解析为JSON或作为URL
        if (typeof data === 'string') {
          // 检查是否是URL链接（以http开头）
          if (data.trim().startsWith('http')) {
            console.log('招生章程：检测到URL链接，需要二次请求:', data)
            // 请求CDN链接获取真正的JSON数据
            try {
              const cdnRes = await this.$http.get(data)
              console.log('招生章程：CDN返回的数据:', cdnRes)
              data = cdnRes
            } catch (cdnErr) {
              console.error('招生章程：请求CDN链接失败:', cdnErr)
              uni.showToast({ title: '加载失败', icon: 'none' })
              return
            }
          } else {
            // 尝试解析为JSON
            try {
              data = JSON.parse(data)
              console.log('招生章程：解析JSON字符串成功:', data)
            } catch (e) {
              console.error('招生章程：解析JSON失败:', e)
              uni.showToast({ title: '数据格式错误', icon: 'none' })
              return
            }
          }
        }
        
        // 如果返回的是对象，检查里面的字段是否是URL
        if (typeof data === 'object' && data !== null) {
          let possibleUrl = data.content || data.data || data.result || data.text || data.url || ''
          
          if (typeof possibleUrl === 'string' && possibleUrl.trim().startsWith('http')) {
            console.log('招生章程：从对象字段检测到URL链接:', possibleUrl)
            try {
              const cdnRes = await this.$http.get(possibleUrl)
              console.log('招生章程：CDN返回的数据:', cdnRes)
              data = cdnRes
            } catch (cdnErr) {
              console.error('招生章程：请求CDN链接失败:', cdnErr)
              uni.showToast({ title: '加载失败', icon: 'none' })
              return
            }
          }
        }
        
        // 处理数据（可能是数组或对象）
        let list = []
        if (Array.isArray(data)) {
          list = data
        } else if (typeof data === 'object' && data !== null) {
          // 从常见字段中提取列表
          list = data.children || data.data || data.result || data.list || data.items || []
        }
        
        // 格式化数据
        this.dataList = list.map(item => ({
          title: item.title || item.name || '',
          date: item.createTime || item.date || item.publishTime || '',
          openMode: item.openMode,
          filePath: item.filePath,
          param: item.param,
          ...item
        }))
        
        console.log('招生章程列表:', this.dataList)
        console.log('第一条数据openMode:', this.dataList[0] && this.dataList[0].openMode)
      } catch (error) {
        console.error('获取招生章程失败:', error)
        uni.showToast({ title: '加载失败', icon: 'none' })
      } finally {
        this.loading = false
      }
    },
    
    async handleClick(item) {
      console.log('点击招生章程:', item)
      
      // 如果有 param，先调接口获取详情，判断是否为文件模式
      if (item.param) {
        uni.showLoading({ title: '加载中...', mask: true })
        
        try {
          const res = await this.$http.post('/app-api/cms/ducoment/get_json_url', { param: item.param })
          console.log('详情接口返回:', res)
          
          let data = res
          // 处理返回数据（可能是URL或对象）
          if (typeof res === 'string' && res.trim().startsWith('http')) {
            const cdnRes = await this.$http.get(res)
            data = cdnRes
          } else if (typeof res === 'object' && res !== null) {
            const possibleUrl = res.content || res.data || res.result || res.text || res.url || ''
            if (typeof possibleUrl === 'string' && possibleUrl.trim().startsWith('http')) {
              const cdnRes = await this.$http.get(possibleUrl)
              data = cdnRes
            }
          }
          
          uni.hideLoading()
          
          // 判断是否为文件模式 (openMode=3)
          if (data && (data.openMode == 3 || data.openMode === '3') && data.filePath) {
            console.log('文件模式，直接打开PDF:', data.filePath)
            this.openFile(data.filePath, item.title)
          } else {
            // 不是文件模式，进入文章详情页
            uni.navigateTo({
              url: `/pages/article/detail?title=${encodeURIComponent(item.title)}&date=${encodeURIComponent(item.createTime || '')}&param=${encodeURIComponent(item.param)}`
            })
          }
        } catch (error) {
          uni.hideLoading()
          console.error('获取详情失败:', error)
          // 出错时仍进入详情页
          uni.navigateTo({
            url: `/pages/article/detail?title=${encodeURIComponent(item.title)}&date=${encodeURIComponent(item.createTime || '')}&param=${encodeURIComponent(item.param)}`
          })
        }
      } else {
        uni.showToast({
          title: '查看：' + item.title.substring(0, 10) + '...',
          icon: 'none'
        })
      }
    },
    
    // 打开文件（PDF等直接下载后用系统应用打开）
    openFile(filePath, title) {
      if (!filePath) {
        uni.showToast({ title: '文件路径为空', icon: 'none' })
        console.error('filePath为空，无法打开文件')
        return
      }
      
      console.log('打开文件:', filePath)
      
      // 确保 filePath 是完整的 URL
      let url = filePath
      if (!url.startsWith('http')) {
        url = 'https://' + url
      }
      
      uni.showLoading({ title: '正在打开...', mask: true })
      
      // 下载文件
      uni.downloadFile({
        url: url,
        success: (res) => {
          if (res.statusCode === 200) {
            // 用系统应用打开文件
            uni.openDocument({
              filePath: res.tempFilePath,
              showMenu: true,
              success: () => {
                uni.hideLoading()
                console.log('打开文件成功')
              },
              fail: (err) => {
                uni.hideLoading()
                console.error('打开文件失败:', err)
                uni.showToast({ title: '打开失败', icon: 'none' })
              }
            })
          } else {
            uni.hideLoading()
            uni.showToast({ title: '下载失败', icon: 'none' })
          }
        },
        fail: (err) => {
          uni.hideLoading()
          console.error('下载文件失败:', err)
          uni.showToast({ title: '下载失败', icon: 'none' })
        }
      })
    },
    
    goBack() {
      uni.navigateBack({
        fail: () => {
          uni.switchTab({
            url: '/pages/index/index'
          })
        }
      })
    }
  }
}
</script>

<style scoped>
.page {
  width: 100%;
  min-height: 100vh;
  background: #164596;
  display: flex;
  flex-direction: column;
}

.status-bar {
  width: 100%;
  background: #164596;
}

.header-area {
  background: #164596;
}

.header {
  padding: 40rpx 32rpx 28rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
}

.back-btn {
  width: 60rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.back-icon {
  width: 40rpx;
  height: 40rpx;
}

.header-placeholder {
  width: 60rpx;
}

.header-title {
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-weight: 500;
  font-size: 32rpx;
  color: #FFFFFF;
  line-height: 38rpx;
  text-align: center;
}

.content {
  flex: 1;
  border-radius: 40rpx 40rpx 0 0;
  overflow: hidden;
  position: relative;
  background: transparent;
}

.bg-content {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  object-fit: cover;
}

.scroll-area {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
}

.content-inner {
  padding: 28rpx 32rpx;
}

/* 白色盒子样式（完全按你的要求） */
.list-container {
  background: #FFFFFF;
  border-radius: 20rpx;
  padding: 36rpx 20rpx;
  margin: 40rpx 0;
}

/* 列表项样式（适配白色背景） */
.list-item {
  padding: 34rpx 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

.list-item:last-child {
  border-bottom: none;
}

.item-title {
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-weight: 400;
  font-size: 28rpx;
  color: #333333;
  line-height: 32rpx;
  text-align: left;
  display: block;
}

.item-date {
  font-family: HarmonyOS Sans SC, HarmonyOS Sans SC;
  font-weight: 400;
  font-size: 24rpx;
  color: #999999;
  line-height: 28rpx;
  text-align: left;
  display: block;
  margin-top: 12rpx;
}

/* 加载状态 */
.loading-state {
  display: flex;
  justify-content: center;
  padding: 60rpx 0;
}

.loading-text {
  font-size: 28rpx;
  color: #999999;
}

/* 空状态 */
.empty-state {
  display: flex;
  justify-content: center;
  padding: 60rpx 0;
}

.empty-text {
  font-size: 28rpx;
  color: #999999;
}
</style>