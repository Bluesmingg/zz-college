<template>
  <view class="page" :style="{ '--status-bar-height-fallback': (statusBarHeight * 2) + 'rpx' }">
    <!-- 状态栏占位 -->
    <view class="status-bar" :style="{ height: statusBarHeight + 'px' }"></view>

    <!-- 背景容器 -->
    <view class="bg-container">
      <!-- 第一张背景图(顶部) -->
      <image id="bgTop" class="bg-top" src="/static/image/bg-top.png" mode="widthFix"></image>
      <!-- 第二张渐变背景 -->
      <view class="bg-gradient"></view>
    </view>

    <!-- 内容区域 - 浮现在渐变背景顶部 -->
    <view class="content-overlay">
      <!-- 快捷导航 -->
      <view class="section-container mt24">
        <view class="section-inner with-title-padding">
          <view class="nav-grid">
            <view
              v-for="(item, index) in quickNavList"
              :key="index"
              class="nav-item br16 bgw"
              @click="goToPage(item.url)"
            >
              <image class="nav-icon" :src="item.icon" mode="aspectFit"></image>
              <text class="nav-title fz14 fw mt8">{{item.title}}</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 田字导航栏 -->
      <view class="section-container mt24">
        <view class="section-inner with-title-padding">
          <view class="grid-box bgw br16">
            <view class="grid-container">
              <view
                v-for="(item, index) in gridNavList"
                :key="index"
                class="grid-item"
                @click="goToPage(item.url, item.isTab, item.disabled)"
              >
                <view class="grid-content">
                  <view class="grid-text">
                    <text class="grid-char" v-for="(char, charIndex) in item.chars" :key="charIndex">{{char}}</text>
                  </view>
                  <view class="grid-img-container">
                    <image
                      class="grid-img"
                      :src="getGridImage(index).src"
                      :style="getGridImage(index).style"
                      mode="aspectFit"
                    ></image>
                  </view>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>

      <!-- 专业视频模块 -->
      <view class="section-container mt24">
        <view class="section-inner with-title-padding">
          <view class="section-title video-header" @click="goToVideoList">
            <image class="title-image" src="https://cdn.gxhuizhao.com/20260414/a1cfd480-0bf4-4d53-b379-a4802f337ccd_1776160282677.png" mode="widthFix"></image>
          </view>
          <view class="video-scroll">
            <view v-for="(item, index) in videoList" :key="index" class="video-item" @click="openVideo(item)">
              <image class="video-cover" :src="item.imageUrl" mode="aspectFill"></image>
              <text class="video-title">{{item.title}}</text>
            </view>
            <!-- 空状态 -->
            <view class="empty-state horizontal" v-if="videoList.length === 0">
              <text class="empty-text">暂无数据</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 院系专业模块 -->
      <view class="section-container mt24">
        <view class="section-inner with-title-padding">
          <view class="section-title college-title" @click="goToMajorList">
            <image class="title-image" src="https://cdn.gxhuizhao.com/20260414/d023d96a-8d63-41c7-876d-bd2e4a872cb3_1776160251678.png" mode="widthFix"></image>
          </view>
          <view class="college-container">
            <!-- 第一行 -->
            <view class="college-row">
              <view v-for="(college, index) in collegeList.slice(0, 4)" :key="index" class="college-card" @click="goToCollegeDetail(college)">
                <view class="college-header">
                  <text class="college-name">{{college.title}}</text>
                </view>
                <view class="divider"></view>
                <view class="major-list">
                  <view v-for="(major, majorIndex) in college.children" :key="majorIndex" class="major-item" @click.stop="goToMajorDetail(major, college)">
                    <text class="major-name">{{major.title}}</text>
                  </view>
                </view>
              </view>
            </view>
            <!-- 第二行 -->
            <view class="college-row">
              <view v-for="(college, index) in collegeList.slice(4, 8)" :key="index" class="college-card" @click="goToCollegeDetail(college)">
                <view class="college-header">
                  <text class="college-name">{{college.title}}</text>
                </view>
                <view class="divider"></view>
                <view class="major-list">
                  <view v-for="(major, majorIndex) in college.children" :key="majorIndex" class="major-item" @click.stop="goToMajorDetail(major, college)">
                    <text class="major-name">{{major.title}}</text>
                  </view>
                </view>
              </view>
            </view>
            <!-- 空状态 -->
            <view class="empty-state college-empty" v-if="collegeList.length === 0">
              <text class="empty-text">暂无数据</text>
            </view>
          </view>
        </view>
      </view>


      <!-- 魅力南院 -->
      <view class="section-container mt24">
        <view class="section-inner with-title-padding">
          <view class="section-title charm-title" @click="goToCharmList">
            <image class="title-image" src="https://cdn.gxhuizhao.com/20260414/0f74f281-d6c4-412d-8725-06553252de5a_1776160200208.png" mode="widthFix"></image>
          </view>
          <view class="charm-scroll">
            <view v-for="(item, index) in charmList" :key="index" class="charm-item" @click="openCharmDetail(item)">
              <image class="charm-img" :src="item.imageUrl" mode="aspectFill"></image>
            </view>
            <!-- 空状态 -->
            <view class="empty-state horizontal" v-if="charmList.length === 0">
              <text class="empty-text">暂无数据</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 南院人物 -->
      <view class="section-container mt24">
        <view class="section-inner with-title-padding">
          <view class="section-title people-title" @click="goToPeopleList">
            <image class="title-image" src="https://cdn.gxhuizhao.com/20260414/f4435bdc-f4fe-47a0-9f34-107241461cbd_1776160217042.png" mode="widthFix"></image>
          </view>
          <view class="people-scroll">
            <view v-for="(person, index) in peopleList" :key="index" class="people-item" @click="openPeopleDetail(person)">
              <image class="people-avatar" :src="person.imageUrl" mode="aspectFill"></image>
              <text class="people-name">{{person.title}}</text>
            </view>
            <!-- 空状态 -->
            <view class="empty-state horizontal" v-if="peopleList.length === 0">
              <text class="empty-text">暂无数据</text>
            </view>
          </view>
        </view>
      </view>

    <!-- 动态资讯模块 -->
      <view class="section-container mt24">
        <view class="section-inner">
          <view class="news-box">
            <view class="news-tabs flex alc">
              <view class="news-tab" :class="{ active: newsTabActive === 'school' }" @click="switchNewsTab('school')">
                <text class="news-tab-text">学校动态</text>
              </view>
              <view class="news-tab" :class="{ active: newsTabActive === 'admission' }" @click="switchNewsTab('admission')">
                <text class="news-tab-text">招生动态</text>
              </view>
            </view>
            <view class="news-divider" v-if="(newsTabActive === 'school' ? schoolNewsList : admissionNewsList).length > 0"></view>
            <view class="news-list" :class="{ 'no-padding': (newsTabActive === 'school' ? schoolNewsList : admissionNewsList).length === 0 }">
              <view v-for="(item, index) in (newsTabActive === 'school' ? schoolNewsList : admissionNewsList)" :key="index" class="news-item" @click="goToNewsDetail(item)">
                <text class="news-title">{{item.title}}</text>
                <text class="news-date">{{item.date}}</text>
              </view>
              <!-- 空状态 -->
              <view class="empty-state" v-if="(newsTabActive === 'school' ? schoolNewsList : admissionNewsList).length === 0">
                <text class="empty-text">暂无数据</text>
              </view>
            </view>
          </view>
        </view>
      </view>

      <!-- 绝对定位图片 -->
      <image
        class="absolute-image group-434"
        src="https://cdn.gxhuizhao.com/20260414/9fd3ed75-428e-446a-88b4-45f59503f044_1776160299908.png"
        mode="widthFix"
      ></image>
      <image
        class="phone-consult"
        src="/static/image/电话咨询悬浮入口.png"
        mode="widthFix"
		@click="goToQA"
      ></image>
    </view>

    <!-- 图片预览弹窗 -->
    <view class="image-popup" v-if="showImagePopup">
      <view class="image-popup-mask" @click="closeImagePopup"></view>
      <swiper
        class="image-swiper"
        :current="currentImageIndex"
        @change="onImageChange"
        @click="closeImagePopup"
      >
        <swiper-item v-for="(item, index) in charmList" :key="index">
          <view class="image-swiper-item">
            <image class="image-popup-img" :src="item.imageUrl" mode="widthFix" @click.stop></image>
            <view class="image-popup-title" v-if="item.title">{{item.title}}</view>
          </view>
        </swiper-item>
      </swiper>
      <view class="image-popup-counter">{{currentImageIndex + 1}} / {{charmList.length}}</view>
    </view>

    <!-- 视频播放弹窗 -->
    <view class="video-popup" v-if="showVideoPopup" @click="closeVideoPopup">
      <view class="video-popup-mask"></view>
      <swiper
        class="video-swiper"
        :current="currentVideoIndex"
        @change="onVideoChange"
        @click.stop
      >
        <swiper-item v-for="(item, index) in currentVideoList" :key="index">
          <view class="video-swiper-item" @click.stop>
            <view class="video-popup-header">
              <text class="video-popup-title">{{item.title || '视频播放'}}</text>
              <view class="video-popup-close" @click="closeVideoPopup">✕</view>
            </view>
            <video
              class="video-player"
              :src="item.videoUrl || item.cdnUrl || item.filePath"
              controls
              :autoplay="index === currentVideoIndex"
              object-fit="contain"
            ></video>
            <view class="video-popup-desc" v-if="item.content" v-html="item.content"></view>
          </view>
        </swiper-item>
      </swiper>
      <view class="video-popup-counter">{{currentVideoIndex + 1}} / {{currentVideoList.length}}</view>
    </view>

    <!-- 自定义Tabbar -->
    <custom-tabbar :current="0"></custom-tabbar>
  </view>
</template>

<script>
export default {
  data() {
    return {
      statusBarHeight: 0, // 状态栏高度
      homeData: null, // 首页接口数据
      quickNavList: [
        { title: '校园概览', url: '/pages/school/info', icon: '/static/image/home/campus-overview.png' },
        { title: '招生计划', url: '/pages/plan/index', icon: '/static/image/home/admission-plan.png' },
        { title: '历年分数', url: '/pages/history/index', icon: '/static/image/home/historical-scores.png' },
        { title: '招生简章', url: '/pages/brochure/detail', icon: '/static/image/home/admission-brochure.png' },
        { title: '招生章程', url: '/pages/admission/index', icon: '/static/image/home/admission-regulations.png' }
      ],
      gridNavList: [
        { chars: ['录取', '查询'], url: '/pages/admission-query/index', isTab: true },
        { chars: ['智能', '答疑'], url: '/pages/QA/index' },
        { chars: ['来校', '预约'], url: '/pages/appointment/index' },
        { chars: ['全景', '校园'], url: '/pages/panorama/index' , disabled: true}
      ],
      // 南院人物 - 对应 personList[0].children
      peopleList: [],
      newsTabActive: 'school',
      // 学校动态 - 对应 articleTop5
      schoolNewsList: [],
      // 招生动态 - 对应 articleList 第一个栏目
      admissionNewsList: [],
      // 魅力南院 - 对应 imageList
      charmList: [],
      // 专业视频 - 对应 videoList
      videoList: [],

      // 弹窗状态
      showImagePopup: false,
      currentImage: {},
      currentImageIndex: 0,
      showVideoPopup: false,
      currentVideo: {},
      currentVideoIndex: 0,
      currentVideoList: [],

      // 院系专业 - 对应 collegeList
      collegeList: [],
      // Loading 计数器，避免多个请求重复弹窗
      loadingCount: 0
    }
  },
  methods: {
    // 显示 loading（带计数器，避免重复弹窗）
    showLoading(title = '加载中...') {
      this.loadingCount++
      if (this.loadingCount === 1) {
        uni.showLoading({ title, mask: true })
      }
    },
    // 隐藏 loading（计数器归零时才真正关闭）
    hideLoading() {
      this.loadingCount = Math.max(0, this.loadingCount - 1)
      if (this.loadingCount === 0) {
        uni.hideLoading()
      }
    },
    // 检查智能答疑是否已开放
    isQAOpen() {
      // 开放时间：2026-05-11 20:00:00
      const openTime = new Date('2026-05-11T20:00:00+08:00').getTime()
      const now = Date.now()
      return now >= openTime
    },
    goToPage(url, isTab = false, disabled = false) {
      // 跳转前关闭当前页面的 loading，避免闪烁
      this.hideLoading()
      
      // 智能答疑特殊处理 - 48小时内暂未开放
      if (url === '/pages/QA/index' && !this.isQAOpen()) {
        uni.showToast({
          title: '暂未开放',
          icon: 'none',
          duration: 1500
        })
        return
      }

      // 如果功能被禁用,显示提示
      if (disabled) {
        uni.showToast({
          title: '功能暂未开放',
          icon: 'none',
          duration: 1500
        })
        return
      }

      uni.showToast({
        title: '跳转中...',
        icon: 'none'
      })
      setTimeout(() => {
        if (isTab) {
          // Tabbar 页面使用 switchTab
          uni.switchTab({
            url: url
          })
        } else {
          uni.navigateTo({
            url: url,
            fail: () => {
              uni.switchTab({
                url: url
              })
            }
          })
        }
      }, 300)
    },
    getGridImage(index) {
      // 4个图片的信息:路径和尺寸(px转rpx)
      const images = [
        {
          src: 'https://cdn.gxhuizhao.com/20260414/094d8b89-5c65-4439-b13e-d6c005ba0e92_1776160170053.png', // 录取查询
          width: 152, // 76px * 2 = 152rpx
          height: 126  // 63px * 2 = 126rpx
        },
        {
          src: 'https://cdn.gxhuizhao.com/20260414/38c1f0bb-c968-476e-99bc-1d543093a320_1776160266566.png', // 智能答疑
          width: 102, // 51px * 2 = 102rpx
          height: 128  // 64px * 2 = 128rpx
        },
        {
          src: 'https://cdn.gxhuizhao.com/20260414/43d96618-bc95-4eb2-b012-830515d2ccdc_1776160149434.png', // 来校预约
          width: 128, // 64px * 2 = 128rpx
          height: 124  // 62px * 2 = 124rpx
        },
        {
          src: 'https://cdn.gxhuizhao.com/20260414/5b8f094c-5be4-41ee-95e7-535c02805b0c_1776160233623.png', // 全景校园
          width: 130, // 65px * 2 = 130rpx
          height: 124  // 62px * 2 = 124rpx
        }
      ]
      const img = images[index]
      if (!img) return { src: '', style: {} }

      // 返回图片信息和样式
      return {
        src: img.src,
        style: {
          width: img.width + 'rpx',
          height: img.height + 'rpx'
        }
      }
    },
    openVideo(item) {
      // 获取当前栏目的视频列表
      let videoList = []
      let videoItem = item

      if (item.children && item.children.length > 0) {
        // 如果有 children,使用 children 作为视频列表
        videoList = item.children.map(child => ({
          ...child,
          videoUrl: child.cdnUrl || child.filePath || child.videoUrl || ''
        }))
        videoItem = videoList[0]
      } else {
        // 否则单独一个视频
        videoList = [{
          ...item,
          videoUrl: item.cdnUrl || item.filePath || item.videoUrl || ''
        }]
      }

      this.currentVideoList = videoList
      this.currentVideoIndex = 0
      this.currentVideo = videoItem
      this.showVideoPopup = true
    },
    onVideoChange(e) {
      this.currentVideoIndex = e.detail.current
      this.currentVideo = this.currentVideoList[this.currentVideoIndex]
    },
    closeVideoPopup() {
      this.showVideoPopup = false
      this.currentVideo = {}
      this.currentVideoIndex = 0
      this.currentVideoList = []
    },
    goToVideoList() {
      uni.navigateTo({
        url: '/pages/video/index'
      })
    },
    goToMajorList() {
      uni.navigateTo({
        url: '/pages/major/index'
      })
    },
    goToCollegeDetail(college) {
      console.log('点击学院卡片:', college)
      const title = college.title || ''
      const children = college.children || []
      const param = college.param || ''
      console.log('传递的标题:', title, '专业列表:', children, '学院param:', param)
      uni.navigateTo({
        url: `/pages/college/detail?title=${encodeURIComponent(title)}&children=${encodeURIComponent(JSON.stringify(children))}&param=${encodeURIComponent(param)}`
      })
    },
    goToMajorDetail(major, college) {
      console.log('点击专业:', major, '所属学院:', college)
      // 传递专业标题和学院信息
      const title = major.title || ''
      const collegeTitle = college.title || ''
      const param = major.param || ''
      uni.navigateTo({
        url: `/pages/college/major-detail?title=${encodeURIComponent(title)}&college=${encodeURIComponent(collegeTitle)}&param=${encodeURIComponent(param)}`
      })
    },
    goToCharmList() {
      uni.navigateTo({
        url: '/pages/charm/index'
      })
    },
    switchNewsTab(tab) {
      this.newsTabActive = tab
    },
    async goToNewsDetail(item) {
      console.log('点击文章:', item)

      // 如果有 param,先调接口获取详情,判断是否为文件模式
      if (item.param) {
        this.showLoading('加载中...')

        try {
          const res = await this.$http.post('/app-api/cms/ducoment/get_json_url', { param: item.param })
          console.log('文章详情接口返回:', res)

          let data = res
          // 处理返回数据(可能是URL或对象)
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

          this.hideLoading()

          // 判断是否为文件模式 (openMode=3)
          if (data && (data.openMode == 3 || data.openMode === '3') && data.filePath) {
            console.log('文件模式,直接打开PDF:', data.filePath)
            this.openFile(data.filePath, item.title)
          } else {
            // 不是文件模式,进入文章详情页
            const title = item.title || ''
            const date = item.date || item.createTime || ''
            const param = item.param || ''

            uni.navigateTo({
              url: `/pages/article/detail?title=${encodeURIComponent(title)}&date=${encodeURIComponent(date)}&param=${encodeURIComponent(param)}`
            })
          }
        } catch (error) {
          this.hideLoading()
          console.error('获取详情失败:', error)
          // 出错时仍进入详情页
          const title = item.title || ''
          const date = item.date || item.createTime || ''
          const param = item.param || ''

          uni.navigateTo({
            url: `/pages/article/detail?title=${encodeURIComponent(title)}&date=${encodeURIComponent(date)}&param=${encodeURIComponent(param)}`
          })
        }
      } else {
        // 没有 param,直接跳转到详情页
        const title = item.title || ''
        const date = item.date || item.createTime || ''
        const param = item.param || ''

        uni.navigateTo({
          url: `/pages/article/detail?title=${encodeURIComponent(title)}&date=${encodeURIComponent(date)}&param=${encodeURIComponent(param)}`
        })
      }
    },

    // 打开文件(PDF等直接下载后用系统应用打开)
    openFile(filePath, title) {
      if (!filePath) {
        uni.showToast({ title: '文件路径为空', icon: 'none' })
        console.error('filePath为空,无法打开文件')
        return
      }

      console.log('打开文件:', filePath)

      // 确保 filePath 是完整的 URL
      let url = filePath
      if (!url.startsWith('http')) {
        url = 'https://' + url
      }

      this.showLoading('正在打开...')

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
                this.hideLoading()
                console.log('打开文件成功')
              },
              fail: (err) => {
                this.hideLoading()
                console.error('打开文件失败:', err)
                uni.showToast({ title: '打开失败', icon: 'none' })
              }
            })
          } else {
            this.hideLoading()
            uni.showToast({ title: '下载失败', icon: 'none' })
          }
        },
        fail: (err) => {
          this.hideLoading()
          console.error('下载文件失败:', err)
          uni.showToast({ title: '下载失败', icon: 'none' })
        }
      })
    },
    openCharmDetail(item) {
      // 打开图片预览弹窗,设置当前索引
      this.currentImageIndex = this.charmList.findIndex(img => img === item)
      if (this.currentImageIndex === -1) this.currentImageIndex = 0
      this.currentImage = item
      this.showImagePopup = true
    },
    onImageChange(e) {
      this.currentImageIndex = e.detail.current
      this.currentImage = this.charmList[this.currentImageIndex]
    },
    closeImagePopup() {
      this.showImagePopup = false
      this.currentImage = {}
      this.currentImageIndex = 0
    },
    openPeopleDetail(person) {
      // 点击头像跳转到详情页,传递 param 让详情页调接口获取内容
      uni.navigateTo({
        url: `/pages/people/detail?title=${encodeURIComponent(person.title)}&imageUrl=${encodeURIComponent(person.imageUrl)}&remark=${encodeURIComponent(person.remark || '')}&param=${encodeURIComponent(person.param || '')}`
      })
    },
    goToQA() {
      // 智能答疑特殊处理 - 48小时内暂未开放
      if (!this.isQAOpen()) {
        uni.showToast({
          title: '暂未开放',
          icon: 'none',
          duration: 1500
        })
        return
      }
      this.goToPage('/pages/QA/index')
    },
    goToPeopleList() {
      // 将人物数据缓存,供列表页使用
      uni.setStorageSync('peopleListData', this.peopleList)
      uni.navigateTo({
        url: '/pages/people/index'
      })
    },

    // 加载首页数据
    async loadHomeData() {
      try {
        console.log('开始获取首页数据...')

        const rlt = await this.$http.get('/app-api/cms/home/get_json_url', {}, { showLoading: false, silent: true })
		// const rlt = {}
        console.log('获取到 URL:', rlt)

        // 第二步:用获取到的 URL 请求数据
        // rlt 可能是字符串 URL,也可能是对象 { url: 'xxx' }
        const jsonUrl = typeof rlt === 'string' ? rlt : rlt.url

        if (!jsonUrl) {
          console.error('URL 为空')
          return
        }

        const res = await this.$http.get(jsonUrl, {},{
			header: { 'tenant-id': 167 },
			showLoading: false,
			silent: true
		})
        console.log('首页数据:', res)

        // 保存数据
        this.homeData = res

        // 打印 articleList 结构,方便调试
        console.log('articleList 结构:', res.articleList?.map((item, idx) => ({
          index: idx,
          title: item.title,
          childrenCount: item.children?.length || 0
        })))

        // 绑定学校动态 (articleList[0].children)
        if (res.articleList && res.articleList.length > 0 && res.articleList[0].children) {
          this.schoolNewsList = res.articleList[0].children.map(item => ({
            title: item.title,
            date: item.createTime,
            ...item
          }))
          console.log('学校动态来源:', res.articleList[0].title, '数量:', this.schoolNewsList.length)
        }

        // 绑定招生动态 (articleList[2].children)
        if (res.articleList && res.articleList.length > 2 && res.articleList[2].children) {
          this.admissionNewsList = res.articleList[2].children.map(item => ({
            title: item.title,
            date: item.createTime,
            ...item
          }))
          console.log('招生动态来源:', res.articleList[2].title, '数量:', this.admissionNewsList.length)
        }

        // 绑定魅力南院 (imageList)
        this.charmList = res.imageList || []

        // 绑定专业视频 (videoList)
        this.videoList = (res.videoList || []).map(item => ({
          ...item,
          // 兼容各种可能的图片字段名
          imageUrl: item.imageUrl || item.coverUrl || item.cover || item.poster || item.thumbnail || ''
        }))
        console.log('专业视频数据:', this.videoList)

        // 绑定院系专业 (collegeList)
        this.collegeList = res.collegeList || []
        console.log('院系专业数据:', this.collegeList)
        if (this.collegeList.length > 0) {
          console.log('第一个学院:', this.collegeList[0])
        }

        // 绑定南院人物 (personList[0].children)
        if (res.personList && res.personList.length > 0 && res.personList[0].children) {
          this.peopleList = res.personList[0].children.map(item => ({
            title: item.title,
            imageUrl: item.imageUrl,
            remark: item.remark,
            content: item.content,
            ...item
          }))
          console.log('南院人物来源:', res.personList[0].title, '数量:', this.peopleList.length)
        }

        console.log('数据绑定完成:', {
          schoolNews: this.schoolNewsList.length,
          admissionNews: this.admissionNewsList.length,
          charm: this.charmList.length,
          video: this.videoList.length,
          college: this.collegeList.length
        })

      } catch (error) {
        console.error('获取首页数据失败:', error)
      }
    }
  },
  onLoad() {
    console.log('首页加载 - 简化版')

    // 从缓存获取状态栏高度,适配刘海屏
    try {
      const headerInfo = uni.getStorageSync('headerInfo')
      if (headerInfo && headerInfo.statusBarHeight) {
        this.statusBarHeight = headerInfo.statusBarHeight
      } else {
        // 如果缓存中没有,重新获取
        const systemInfo = uni.getSystemInfoSync()
        this.statusBarHeight = systemInfo.statusBarHeight || 0
      }
      console.log('状态栏高度:', this.statusBarHeight, 'px')
    } catch (e) {
      console.error('获取状态栏高度失败:', e)
      // 默认状态栏高度
      this.statusBarHeight = 20
    }

    // 加载首页数据
    this.loadHomeData()
  },
}
</script>

<style scoped>
.page {
  width: 100%;
  min-height: 100vh;
  background: #F0F3F5;
  padding-bottom: calc(120rpx + env(safe-area-inset-bottom));
  position: relative; /* 给背景定位用 */
}

/* 状态栏占位 */
.status-bar {
  width: 100%;
  background: transparent; /* 首页背景图透明,不遮挡背景 */
  position: relative;
  z-index: 3; /* 在背景图之上,内容之下 */
}


.bg-container {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  min-height: 100%;
  z-index: 1;
  display: flex;
  flex-direction: column;
}

.bg-top {
  width: 100%;
  display: block;
  flex-shrink: 0;
}

.bg-gradient {
  width: 100%;
  flex-grow: 1;
  background: linear-gradient(180deg, #A8E3FF 0%, #01B3FF 100%);
}

.content-overlay {
  position: relative;
  z-index: 2;
  width: 100%;
  padding-top: calc(1100rpx - var(--status-bar-height-fallback, 0px));
  padding-bottom: calc(100rpx + env(safe-area-inset-bottom)); /* 👈 解决遮挡 */
  background: transparent;
}

.nav-grid {
  display: flex;
  flex-wrap: nowrap;
  justify-content: space-between;
}

.nav-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 0;
}

.nav-icon {
  width: 84rpx;
  height: 84rpx;
  border-radius: 16rpx;
  margin-bottom: 12rpx;
}

.nav-title {
  color: #262525;
  text-align: center;
  line-height: 28rpx; /* 14px = 28rpx */
  font-size: 24rpx; /* 12px = 24rpx */
  font-weight: 400; /* Regular */
  font-family: 'HarmonyOS Sans SC-Regular', 'HarmonyOS Sans SC', sans-serif;
  word-break: break-all;
}

.grid-box {
  /* padding由 with-title-padding 统一控制 */
}

.grid-container {
  display: grid;
  grid-template-columns: repeat(2, 328rpx); /* 164px = 328rpx */
  grid-template-rows: repeat(2, 108rpx); /* 54px = 108rpx */
  gap: 12px;
  justify-content: center; /* 居中显示 */
  /* 确保图片超出不会被裁剪 */
  overflow: visible;
}

.grid-item {
  /* 高度由grid-template-rows控制 */
  display: flex;
  align-items: center;
  justify-content: center;
  background: #E7F8FF;
  border-radius: 24rpx;
  /* 确保图片超出不会被裁剪 */
  overflow: visible;
}

.grid-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 100%;
  padding: 0 32rpx 0 32rpx; /* 左右各16px */
  /* 确保图片超出上方有足够空间 */
  overflow: visible;
}

.grid-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  /* 文字在.grid-content的padding内,所以不需要额外margin */
}

.grid-char {
  color: #1C56BB;
  font-size: 32rpx; /* 16px = 32rpx */
  font-weight: 700; /* Bold */
  line-height: 41.6rpx; /* 20.8px = 41.6rpx */
  font-family: 'HarmonyOS Sans SC-Bold', 'HarmonyOS Sans SC', sans-serif;
}

.grid-img-container {
  position: relative;
  width: 160rpx; /* 足够容纳最宽的图片(152rpx) */
  height: 100%; /* 高度100%,与父容器同高 */
  display: flex;
  align-items: flex-end; /* 底部对齐 */
  justify-content: center;
}

.grid-img {
  position: relative;
  /* 图片底部与容器底部对齐 */
  bottom: 0;
  /* 保证图片不变形 */
  object-fit: contain;
  /* 宽高通过内联样式动态设置 */
}

.video-scroll {
  display: flex;
  gap: 24rpx;
  overflow-x: auto;
  padding-top: 28rpx; /* 14px转换为rpx */
}

.video-scroll::-webkit-scrollbar {
  display: none;
}

.video-item {
  flex: 0 0 auto;
  width: 422rpx; /* 211px = 422rpx */
  height: 270rpx; /* 135px = 270rpx */
  background: #164596; /* 卡片背景颜色 */
  border-radius: 16rpx; /* 8px = 16rpx */
  overflow: hidden;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  position: relative;
}

.video-cover {
  width: 100%;
  height: 210rpx;
  border-radius: 12rpx 12rpx 0 0;
}

.video-item::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 48rpx;
  height: 48rpx;
  background-image: url('/static/image/home/播放.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.video-title {
  flex: 1;
  display: flex;
  align-items: center;
  padding: 0 16rpx;
  color: #fff;
  font-size: 24rpx; /* 12px = 24rpx */
  font-weight: 500;
  text-align: left; /* 左对齐 */
  flex: 1; /* 占据剩余空间 */
}

.college-container {
  overflow-x: auto;
  margin-top: 28rpx; /* 内容区域整体向上的14px margin */
  /* 顶部和底部padding在.section-inner .college-container中设置 */
  -webkit-overflow-scrolling: touch; /* 改善移动端滚动体验 */
  min-width: 100%; /* 确保容器至少占满父容器宽度 */
}

.college-container::-webkit-scrollbar {
  display: none;
}

.college-row {
  display: flex;
  flex-wrap: nowrap; /* 不换行,横向排列 */
  gap: 24rpx; /* 卡片之间的间距,12px = 24rpx */
  margin-bottom: 24rpx; /* 行之间的间距 */
  /* 不设置宽度,自适应内容 */
}

.college-row:last-child {
  margin-bottom: 0; /* 最后一行不需要底部margin */
}

/* 现在容器已经有padding,不需要给卡片单独设置左右margin */

.college-card {
  background: white;
  border-radius: 32rpx;
  padding: 20rpx; /* 统一padding */
  box-shadow: 0 8rpx 24rpx rgba(0, 97, 142, 0.08);
  border: 1px solid rgba(0, 97, 142, 0.1);
  width: 424rpx; /* 212px = 424rpx */
  height: 240rpx; /* 120px = 240rpx */
  display: flex;
  flex-direction: column;
  flex-shrink: 0; /* 防止卡片被压缩 */
}

.college-header {
  margin-bottom: 12rpx;
}

.college-name {
  color: #1C56BB;
  font-size: 32rpx;
  font-weight: 700;
  font-family: 'HarmonyOS Sans SC-Bold', 'HarmonyOS Sans SC', sans-serif;
  line-height: 38rpx;
  width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: block;
}

.divider {
  height: 1px;
  background: linear-gradient(90deg, rgba(28, 86, 187, 0.2) 0%, rgba(28, 86, 187, 0.1) 50%, rgba(28, 86, 187, 0.2) 100%);
  margin: 12rpx 0; /* 减小margin */
}

.major-list {
  display: flex;
  flex-wrap: wrap;
  gap: 3px; /* 减小间隙 */
  flex: 1;
  align-content: flex-start;
  min-height: 60px; /* 减小最小高度,适应更小的卡片 */
}

.major-item {
  background: #E1E6EF;
  border-radius: 10px; /* 减小圆角 */
  padding: 0 10rpx; /* 左右5px=10rpx,上下0 */
  flex-shrink: 0;
  min-height: 24px; /* 减小最小高度 */
  height: auto; /* 高度自动 */
  display: flex;
  align-items: center;
  justify-content: center;
}

.major-name {
  color: #1C56BB;
  font-size: 24rpx; /* 12px = 24rpx */
  font-weight: 400; /* Regular */
  font-family: 'HarmonyOS Sans SC-Regular', 'HarmonyOS Sans SC', sans-serif;
  line-height: 28rpx; /* 14px = 28rpx */
  white-space: nowrap;
  text-align: center;
}

.news-box {
  overflow: hidden;
}

.news-tabs {
  display: flex;
  gap: 16px;
  padding: 38rpx 16px 34rpx 29px; /* 上边距19px=38rpx,右边距16px,下边距17px=34rpx,左边距29px */
}

.news-tab {
  padding: 0 8px; /* 取消上下边距,左右8px */
  border-radius: 72rpx; /* 36px = 72rpx */
  background: transparent; /* 常态不需要背景 */
  cursor: pointer;
  transition: all 0.3s ease;
}

.news-tab-text {
  font-size: 36rpx; /* 18px = 36rpx */
  line-height: 1.2; /* 调整行高,适应无上下padding */
  color: #1C56BB; /* 非激活态:蓝色字体 */
  font-weight: 700;
  font-family: 'HarmonyOS Sans SC', 'HarmonyOS Sans SC', sans-serif;
}

.news-tab.active {
  background: #1C56BB;
}

.news-tab.active .news-tab-text {
  color: white;
}

.news-divider {
  height: 1px;
  background: linear-gradient(90deg, rgba(0, 97, 142, 0.05) 0%, rgba(0, 97, 142, 0.15) 50%, rgba(0, 97, 142, 0.05) 100%);
  margin: 0 29px; /* 左右边距29px */
}

.news-list {
  padding: 12px 16px 16px 29px; /* 左边距29px */
  max-height: 360px;
  overflow-y: auto;
}

.news-list::-webkit-scrollbar {
  display: none;
}

.news-item {
  padding: 14px 0;
  border-bottom: 1px solid #E5E8EB;
  cursor: pointer;
}

.news-item:last-child {
  border-bottom: none;
}

.news-title {
  display: block;
  font-size: 26rpx; /* 13px = 26rpx */
  color: #262525;
  font-weight: 400; /* Regular */
  font-family: 'HarmonyOS Sans SC-Regular', 'HarmonyOS Sans SC', sans-serif;
  line-height: 30rpx; /* 15px = 30rpx */
  padding-right: 8px;
  margin-bottom: 8px;
}

.news-date {
  font-size: 18rpx; /* 9px = 18rpx */
  color: #666363;
  font-weight: 400; /* Regular */
  font-family: 'HarmonyOS Sans SC-Regular', 'HarmonyOS Sans SC', sans-serif;
  line-height: 22rpx; /* 11px = 22rpx */
  margin-bottom: 14rpx; /* 日期距离底部分割线间距7px = 14rpx */
}

.charm-scroll {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding-bottom: 8px;
  padding-top: 28rpx; /* 14px转换为rpx */
}

.charm-scroll::-webkit-scrollbar {
  display: none;
}

.charm-item {
  flex: 0 0 auto;
  cursor: pointer;
}

.charm-img {
  width: 200px;
  height: 120px;
  border-radius: 16px;
}

.people-scroll {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  padding-bottom: 8px;
  padding-top: 28rpx; /* 14px转换为rpx */
}

.people-scroll::-webkit-scrollbar {
  display: none;
}

.people-item {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
}

.people-avatar {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, rgba(0, 97, 142, 0.2) 0%, rgba(28, 86, 187, 0.15) 100%);
  border-radius: 20px;
  margin-bottom: 8px;
}

.people-name {
  font-size: 24rpx; /* 12px = 24rpx */
  color: #1C56BB;
  font-weight: 400; /* Regular */
  font-family: 'HarmonyOS Sans SC-Regular', 'HarmonyOS Sans SC', sans-serif;
  line-height: 28rpx; /* 14px = 28rpx */
  text-align: center;
}

.section-container {
  background: #FFFFFF;
  margin-left: 0;
  margin-right: 0;
  padding-left: 0;
  padding-right: 0;
  border-radius: 24rpx;
}

.section-inner {
  padding-left: 32rpx;
  padding-right: 32rpx;
}

.section-inner.with-title-padding {
  padding-top: 28rpx !important; /* 恢复为28rpx,约14px */
  padding-bottom: 28rpx !important;
}

/* 调整内容区域边距 */
.section-inner .video-scroll,
.section-inner .charm-scroll,
.section-inner .people-scroll {
  margin-left: 0;
  margin-right: 0;
  padding-left: 0;
  padding-right: 0;
}

/* 院系专业容器 - 清空左侧边距 */
.section-inner .college-container {
  margin-left: 0;
  margin-right: 0;
  padding-left: 0; /* 清空左侧边距 */
  padding-right: 0; /* 清空右侧边距 */
}

/* 调整院系专业容器的内边距 */
.section-inner .college-container {
  padding-bottom: 16px;
}

.section-title {
  background: #FFFFFF;
  border: none;
  box-shadow: none;
}



.title-image {
  width: 100%;
  display: block;
  height: 80rpx;
  object-fit: contain;
  pointer-events: none; /* 允许点击穿透到父元素 */
}



.mlr16 { margin-left: 16px; margin-right: 16px; }
.mt24 { margin-top: 14px; } /* 从24px减少到14px */
.mb16 { margin-bottom: 16px; }
.mt8 { margin-top: 8px; }
.pb24 { padding-bottom: 24px; }
.fz18 { font-size: 18px; }
.fz14 { font-size: 14px; }
.fz12 { font-size: 12px; }
.fw { font-weight: 500; }
.text-dominant { color: #333; }
.text-color-grey { color: #666; }
.flex { display: flex; }
.jsp { justify-content: space-between; }
.alc { align-items: center; }

/* 绝对定位图片样式 */
.absolute-image {
  position: absolute;
  z-index: 10;
  pointer-events: auto;
}

.group-434 {
  top: 32rpx; /* 51px * 2 = 102rpx */
  left: 60rpx; /* 30px * 2 = 60rpx */
  width: 398rpx;
  height: 246rpx;
}

.phone-consult {
  position: fixed;
  right: 24rpx;
  bottom: calc(15vh + env(safe-area-inset-bottom));
  width: 87.6rpx;
  height: 90rpx;
  z-index: 100;
}

/* ========== 图片预览弹窗 ========== */
.image-popup {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 9999;
}

.image-popup-mask {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.9);
}

.image-swiper {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
}

.image-swiper-item {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 120rpx 40rpx;
  box-sizing: border-box;
}

.image-popup-img {
  width: 100%;
  max-height: 70vh;
  border-radius: 16rpx;
}

.image-popup-title {
  margin-top: 24rpx;
  font-size: 32rpx;
  color: #FFFFFF;
  text-align: center;
}

.image-popup-close {
  position: absolute;
  top: 60rpx;
  right: 40rpx;
  width: 60rpx;
  height: 60rpx;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  color: #FFFFFF;
  z-index: 10;
}

.image-popup-counter {
  position: absolute;
  bottom: 60rpx;
  left: 50%;
  transform: translateX(-50%);
  padding: 12rpx 32rpx;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 32rpx;
  font-size: 28rpx;
  color: #FFFFFF;
  z-index: 10;
}

/* ========== 视频播放弹窗 ========== */
.video-popup {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 9999;
}

.video-popup-mask {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.95);
}

.video-swiper {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
}

.video-swiper-item {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 120rpx 40rpx;
  box-sizing: border-box;
}

.video-popup-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24rpx;
}

.video-popup-title {
  font-size: 32rpx;
  color: #FFFFFF;
  font-weight: 500;
  flex: 1;
  margin-right: 20rpx;
}

.video-popup-close {
  width: 48rpx;
  height: 48rpx;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
  color: #FFFFFF;
  flex-shrink: 0;
}

.video-player {
  width: 100%;
  height: 400rpx;
  border-radius: 16rpx;
}

.video-popup-desc {
  margin-top: 24rpx;
  max-height: 200rpx;
  overflow-y: auto;
}

.video-popup-desc >>> rich-text,
.video-popup-desc >>> .rich-text {
  font-size: 28rpx;
  color: #CCCCCC;
  line-height: 1.6;
}

.video-popup-counter {
  position: absolute;
  bottom: 60rpx;
  left: 50%;
  transform: translateX(-50%);
  padding: 12rpx 32rpx;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 32rpx;
  font-size: 28rpx;
  color: #FFFFFF;
  z-index: 10;
}

/* ========== 空状态样式 ========== */
.empty-state {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 80rpx 40rpx;
  width: 100%;
  min-height: 200rpx;
}

/* 动态资讯空状态 - 需要在news-list中居中 */
.news-list .empty-state {
  min-height: 360rpx;
  height: 360rpx;
  padding: 0;
}

/* 空状态时没有边距 */
.news-list.no-padding {
  padding: 0;
  height: 360rpx;
  max-height: 360rpx;
}

.empty-state.horizontal {
  min-width: 300rpx;
  min-height: 240rpx;
}

.empty-text {
  font-size: 28rpx;
  color: #999999;
}

.college-empty {
  grid-column: span 4;
  background: rgba(255, 255, 255, 0.5);
  border-radius: 20rpx;
  margin: 20rpx 0;
  min-height: 300rpx;
}
</style>
