<template>
  <view class="page">
    <!-- 状态栏占位 -->
    <view class="status-bar" :style="{ height: statusBarHeight + 'px' }"></view>
    
    <!-- 顶部标题区域 -->
    <view class="header-area">
      <view class="header">
        <view class="back-btn" @click="goBack">
          <image class="back-icon" src="/static/image/返回.png" mode="aspectFit" />
        </view>
        <text class="header-title">历年分数</text>
        <view class="header-placeholder"></view>
      </view>
    </view>

    <!-- 内容区域 -->
    <view class="content">
      <image class="bg-content" src="/static/image/contactUs/矩形 214.png" />
      <scroll-view class="scroll-area" scroll-y="true">
        <view class="content-inner">
          <!-- 筛选栏 -->
          <view class="filter-wrapper">
            <view class="filter-bar">
              <view class="filter-btn" @click="openFilter">
                <image class="filter-icon" src="/static/image/筛选.png" />
                <text class="filter-text">{{ filterText }}</text>
              </view>
              <view class="search-box">
                <image class="search-icon" src="/static/image/搜索.png" />
                <input 
                  class="search-input" 
                  type="text" 
                  placeholder="输入专业名" 
                  placeholder-class="search-placeholder"
                  v-model="major"
                />
              </view>
            </view>
          </view>

          <!-- 分专业计划情况 -->
          <view class="section section-bottom">
            <view class="section-title">分专业录取情况</view>
            <view class="table table-4col">
              <view class="table-row table-header">
                <view class="table-cell">专业</view>
                <view class="table-cell">最高分</view>
                <view class="table-cell">最低分</view>
                <view class="table-cell">录取最低分排位</view>
              </view>
              <!-- 空状态 -->
              <view v-if="majorList.length === 0" class="empty-row">
                <view class="empty-cell">
                  <text class="empty-text">暂无数据</text>
                </view>
              </view>
              <view v-else class="table-row" v-for="(item, index) in majorList" :key="index">
                <view class="table-cell">{{ item.name }}</view>
                <view class="table-cell">{{ item.topScore }}</view>
                <view class="table-cell">{{ item.lowScore }}</view>
                <view class="table-cell">{{ item.lowRank }}</view>
              </view>
            </view>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 筛选侧边栏 -->
    <view class="filter-modal" v-if="showFilter" @click="closeFilter">
      <view class="filter-drawer" @click.stop>
        <!-- 滚动内容区 -->
        <scroll-view class="filter-content" scroll-y="true">
          <!-- 年份 -->
          <view class="filter-group">
            <view class="group-label">年份</view>
            <view class="group-options">
              <view 
                class="option-item" 
                :class="{ active: yearPlan === item }"
                v-for="(item, index) in yearOptions"
                :key="index"
                @click="selectYear(item)"
              >
                <text class="option-text">{{ item }}</text>
              </view>
            </view>
          </view>

          <!-- 地区 -->
          <view class="filter-group">
            <view class="group-label">地区</view>
            <view class="group-options">
              <view 
                class="option-item" 
                :class="{ active: area === item }"
                v-for="(item, index) in areaOptions"
                :key="index"
                @click="selectArea(item)"
              >
                <text class="option-text">{{ item }}</text>
              </view>
            </view>
          </view>

          <!-- 批次 -->
          <view class="filter-group">
            <view class="group-label">批次</view>
            <view class="group-options">
              <view 
                class="option-item" 
                :class="{ active: batch === item }"
                v-for="(item, index) in batchOptions"
                :key="index"
                @click="selectBatch(item)"
              >
                <text class="option-text">{{ item }}</text>
              </view>
            </view>
          </view>

          <!-- 科类 -->
          <view class="filter-group">
            <view class="group-label">科类</view>
            <view class="group-options">
              <view 
                class="option-item" 
                :class="{ active: subject === item }"
                v-for="(item, index) in subjectOptions"
                :key="index"
                @click="selectSubject(item)"
              >
                <text class="option-text">{{ item }}</text>
              </view>
            </view>
          </view>
        </scroll-view>

        <!-- 底部按钮 -->
        <view class="filter-footer">
          <view class="footer-btn cancel-btn" @click="closeFilter">
            <text class="btn-text">取消</text>
          </view>
          <view class="footer-btn confirm-btn" @click="confirmFilter">
            <text class="btn-text">确定</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      statusBarHeight: 20,
      showFilter: false,
      // 后端接口字段映射
      yearPlan: 2025,        // 年份 -> yearPlan (数字)
      area: '广西壮族自治区', // 地区 -> area
      batch: '普通本科批',    // 批次 -> batch
      subject: '物理+化学',   // 科类 -> subject
      major: '',            // 专业名 -> major
      yearOptions: [],  // 从接口获取
      areaOptions: [],  // 从接口获取
      batchOptions: [],  // 从接口获取
      subjectOptions: [],  // 从接口获取
      majorList: [],
      // Loading 计数器，避免多个请求重复弹窗
      loadingCount: 0
    }
  },
  computed: {
    filterText() {
      return `${this.yearPlan}-${this.area}-${this.batch}-${this.subject}`
    }
  },
  async onLoad() {
    const systemInfo = uni.getSystemInfoSync()
    this.statusBarHeight = systemInfo.statusBarHeight || 20
    // 页面加载时自动获取数据（无loading）
    // 第一步：加载基础筛选项（地区、年份）
    await this.loadAreaList(false)
    await this.loadYearList(false)
    
    // 第二步：初始化默认值
    this.initDefaultValues()
    
    // 第三步：加载级联筛选项（批次、科类）
    await this.loadBatchList(false)
    await this.loadSubjectList(false)
    
    // 第四步：加载列表数据
    await this.fetchHistoryData(false)
  },
  methods: {
    openFilter() {
      this.showFilter = true
    },
    closeFilter() {
      this.showFilter = false
    },
    selectYear(year) {
      this.yearPlan = year
      // 年份变化时重新加载批次和科类
      this.reloadCascadingFilters()
    },
    selectArea(area) {
      this.area = area
      // 地区变化时重新加载批次和科类
      this.reloadCascadingFilters()
    },
    selectBatch(batch) {
      this.batch = batch
      // 批次变化时重新加载科类
      this.loadSubjectList(false)
    },
    selectSubject(subject) {
      this.subject = subject
    },
    // 重新加载级联筛选项
    async reloadCascadingFilters() {
      // 地区依赖年份，也可能需要重新加载
      await this.loadAreaList(false)
      // 保持用户选择的地区——仅当选中的地区在新列表中不存在时才回退到默认
      if (this.areaOptions.length > 0 && !this.areaOptions.includes(this.area)) {
        this.area = this.areaOptions.find(item => item === '广西壮族自治区') || this.areaOptions[0]
      }
      // 清空批次和科类后重新加载
      this.batch = ''
      this.subject = ''
      await this.loadBatchList(false)
      await this.loadSubjectList(false)
    },
    // 初始化默认值
    initDefaultValues() {
      // 设置默认年份：2025
      if (this.yearOptions.length > 0) {
        const defaultYear = this.yearOptions.find(item => String(item) === '2025') || this.yearOptions[0]
        this.yearPlan = defaultYear
      }
      // 设置默认地区：广西壮族自治区
      if (this.areaOptions.length > 0) {
        const defaultArea = this.areaOptions.find(item => item === '广西壮族自治区') || this.areaOptions[0]
        this.area = defaultArea
      }
      // 设置默认批次：普通本科批
      if (this.batchOptions.length > 0) {
        const defaultBatch = this.batchOptions.find(item => item === '普通本科批') || this.batchOptions[0]
        this.batch = defaultBatch
      }
      // 设置默认科类：物理+化学
      if (this.subjectOptions.length > 0) {
        const defaultSubject = this.subjectOptions.find(item => item === '物理+化学') || this.subjectOptions[0]
        this.subject = defaultSubject
      }
    },
    // 加载地区列表
    async loadAreaList(showLoadingFlag = false) {
      try {
        if (showLoadingFlag) this.showLoading()
        const res = await this.$http.get('/app-api/cms/hisscore/areaList', { year: this.yearPlan }, { showLoading: false })
        this.areaOptions = res || []
        console.log('地区列表:', this.areaOptions)
      } catch (error) {
        console.error('加载地区列表失败:', error)
        this.areaOptions = []
      } finally {
        if (showLoadingFlag) this.hideLoading()
      }
    },
    // 加载年份列表
    async loadYearList(showLoadingFlag = false) {
      try {
        if (showLoadingFlag) this.showLoading()
        const res = await this.$http.get('/app-api/cms/hisscore/yearList', {}, { showLoading: false })
        this.yearOptions = res || []
        console.log('年份列表:', this.yearOptions)
      } catch (error) {
        console.error('加载年份列表失败:', error)
        this.yearOptions = []
      } finally {
        if (showLoadingFlag) this.hideLoading()
      }
    },
    // 加载批次列表
    async loadBatchList(showLoadingFlag = false) {
      try {
        if (showLoadingFlag) this.showLoading()
        const params = {
          year: this.yearPlan,
          area: this.area
        }
        const res = await this.$http.get('/app-api/cms/hisscore/batchList', params, { showLoading: false })
        console.log('批次接口原始返回:', JSON.stringify(res))
        this.batchOptions = res || []
        // 设置默认选中：优先匹配"普通本科批"，否则选第一个
        if (this.batchOptions.length > 0) {
          const defaultBatch = this.batchOptions.find(item => item === '普通本科批') || this.batchOptions[0]
          this.batch = defaultBatch
        }
        console.log('批次列表处理结果:', this.batchOptions, '选中:', this.batch)
      } catch (error) {
        console.error('加载批次列表失败:', error)
        this.batchOptions = []
      } finally {
        if (showLoadingFlag) this.hideLoading()
      }
    },
    // 加载科类列表
    async loadSubjectList(showLoadingFlag = false) {
      try {
        if (showLoadingFlag) this.showLoading()
        const params = {
          year: this.yearPlan,
          area: this.area
        }
        // 如果批次有值，才传递batch参数
        // if (this.batch) {
        //   params.category = this.batch
        // }
        const res = await this.$http.get('/app-api/cms/hisscore/subjectList', params, { showLoading: false })
        this.subjectOptions = res || []
        // 设置默认选中：优先匹配"物理+化学"，否则选第一个
        if (this.subjectOptions.length > 0) {
          const defaultSubject = this.subjectOptions.find(item => item === '物理+化学') || this.subjectOptions[0]
          this.subject = defaultSubject
        }
        console.log('科类列表:', this.subjectOptions, '选中:', this.subject)
      } catch (error) {
        console.error('加载科类列表失败:', error)
        this.subjectOptions = []
      } finally {
        if (showLoadingFlag) this.hideLoading()
      }
    },
    async confirmFilter() {
      this.closeFilter()
      await this.fetchHistoryData(false)
    },
    // 显示 loading（带计数器，避免重复弹窗）
    showLoading(title = '加载中...') {
      this.loadingCount++
      if (this.loadingCount === 1) {
        uni.showLoading({ title })
      }
    },
    // 隐藏 loading（计数器归零时才真正关闭）
    hideLoading() {
      this.loadingCount = Math.max(0, this.loadingCount - 1)
      if (this.loadingCount === 0) {
        uni.hideLoading()
      }
    },
    async fetchHistoryData(showLoadingFlag = false) {
      try {
        if (showLoadingFlag) this.showLoading()
        
        const params = {
          area: this.area,
          yearPlan: this.yearPlan,
          batch: this.batch,
          subject: this.subject,
          major: this.major
        }
        
        console.log('请求参数:', params)
        
        const res = await this.$http.post('/app-api/cms/hisscore/list', params, {
          header: { 'tenant-id': 167 },
          showLoading: false
        })
        
        console.log('历年分数数据:', res)
        
        // 处理多种返回格式
        let list = []
        if (Array.isArray(res)) {
          // 直接返回数组
          list = res
        } else if (res.code === 0 || res.code === 200) {
          // 标准格式 { code: 200, data: [...] }
          list = res.data || []
        } else if (typeof res === 'object' && res !== null) {
          // 其他对象格式，尝试提取列表
          list = res.data || res.result || res.list || res.items || []
        }
        
        // 映射字段：专业、最高分、最低分、录取最低分排位
        this.majorList = list.map(item => ({
          name: item.major || item.name || '-',
          topScore: item.topScore || '-',
          lowScore: item.lowScore || '-',
          lowRank: item.controlScoreLow || item.lowRank || '-'
        }))
        
        console.log('历年分数处理后的列表:', this.majorList)
        
        // 只有真正没数据才提示
        if (this.majorList.length === 0) {
          console.log('返回数据为空')
        }
      } catch (error) {
        console.error('获取历年分数失败:', error)
        uni.showToast({ title: '获取数据失败', icon: 'none' })
      } finally {
        if (showLoadingFlag) this.hideLoading()
      }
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
/* 隐藏滚动条 */
::-webkit-scrollbar {
  display: none;
}

/* 页面容器 */
.page {
  width: 100%;
  min-height: 100vh;
  background: #164596;
  display: flex;
  flex-direction: column;
}

/* 状态栏 */
.status-bar {
  width: 100%;
  background: #164596;
}

/* 顶部标题 */
.header-area {
  background: #164596;
}
.header {
  padding: 20rpx 32rpx 40rpx;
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
  font-family: HarmonyOS Sans SC;
  font-weight: 500;
  font-size: 32rpx;
  color: #FFFFFF;
  line-height: 38rpx;
}

/* 内容区 */
.content {
  flex: 1;
  border-radius: 40rpx 40rpx 0 0;
  overflow: hidden;
  position: relative;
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
  height: 100%;
}
.content-inner {
  padding: 28rpx 32rpx;
}

/* 筛选栏 */
.filter-wrapper {
  height: auto;
  min-height: 76rpx;
  background: #FFFFFF;
  border-radius: 20rpx;
  padding: 20rpx 24rpx;
  margin-bottom: 40rpx;
  display: flex;
  align-items: center;
}
.filter-bar {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.filter-btn {
  display: flex;
  align-items: center;
  gap: 12rpx;
}
.filter-icon {
  width: 32rpx;
  height: 32rpx;
  flex-shrink: 0;
}
/* 你要的：固定宽度382rpx + 自动换行 */
.filter-text {
  width: 382rpx;
  font-family: HarmonyOS Sans SC;
  font-weight: 700;
  font-size: 24rpx;
  color: #1C56BB;
  line-height: 36rpx;
  word-wrap: break-word;
  white-space: normal;
}
.search-box {
  width: 192rpx;
  height: 48rpx;
  background: #EAEAEA;
  border-radius: 42rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8rpx;
  padding: 0 16rpx;
  box-sizing: border-box;
  flex-shrink: 0;
}
.search-icon {
  width: 32rpx;
  height: 32rpx;
}
.search-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: 24rpx;
  color: #333;
}
.search-placeholder {
  color: #999;
  font-size: 24rpx;
}

/* 表格 */
.section {
  margin-bottom: 44rpx;
}
.section-bottom {
  margin-top: 44rpx;
  margin-bottom: 0;
}
.section-title {
  font-family: HarmonyOS Sans SC;
  font-weight: 700;
  font-size: 24rpx;
  color: #1C56BB;
  line-height: 28rpx;
  margin-bottom: 16rpx;
}
.table {
  width: 100%;
  background: #fff;
  border: 1rpx solid #E5E7EB;
  box-sizing: border-box;
}
.table-row {
  display: flex;
  width: 100%;
  border-bottom: 1rpx solid #E5E7EB;
}
.table-row:last-child {
  border-bottom: none;
}
.table-header {
  background: #1E5BC5;
}
.table-3col .table-cell { flex: 1; }
.table-4col .table-cell { flex: 1; }
.table-6col .table-cell { flex: 1; }
.table-cell {
  padding: 24rpx 12rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  border-right: 1rpx solid #E5E7EB;
  font-family: HarmonyOS Sans SC;
  font-weight: 400;
  font-size: 24rpx;
  color: #767676;
  line-height: 28rpx;
}
.table-cell:last-child {
  border-right: none;
}
.table-header .table-cell {
  color: #FFFFFF;
}

/* 空状态 */
.empty-row {
  display: flex;
  width: 100%;
}

.empty-cell {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 60rpx 12rpx;
  background: #fff;
}

.empty-text {
  font-family: HarmonyOS Sans SC;
  font-size: 28rpx;
  color: #999999;
  line-height: 32rpx;
}

/* 筛选侧边栏 */
.filter-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
  display: flex;
  justify-content: flex-end;
}
.filter-drawer {
  width: 75vw;
  height: 100vh;
  background: #fff;
  padding-top: calc(var(--status-bar-height, 20px) + 40rpx);
  padding-left: 32rpx;
  padding-right: 32rpx;
  padding-bottom: 40rpx;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
}

/* 滚动内容区 */
.filter-content {
  flex: 1;
  padding-top: 84rpx;
  overflow-y: auto;
  margin-bottom: 20rpx;
}

/* 底部按钮 */
.filter-footer {
  flex-shrink: 0;
  display: flex;
  gap: 20rpx;
  padding-top: 20rpx;
  border-top: 1rpx solid #f0f0f0;
}

.filter-group {
  margin-bottom: 40rpx;
  display: flex;
  align-items: flex-start;
}
.group-label {
  width: 80rpx;
  font-family: HarmonyOS Sans SC;
  font-weight: 700;
  font-size: 24rpx;
  color: #1C56BB;
  line-height: 60rpx;
  white-space: nowrap;
  flex-shrink: 0;
}
.group-options {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 20rpx;
  flex-wrap: wrap;
  padding-top: 8rpx;
}

.option-item {
	padding: 8rpx 18rpx;
	background: #fff;
	border-radius: 25rpx;
	white-space: nowrap;
  display: flex;
  align-items: center;
  justify-content: center;
}
.option-item.active {
  background: #1C56BB;
  border-color: #1C56BB;
}
.option-text {
  font-family: HarmonyOS Sans SC;
  font-size: 24rpx;
  color: #3D3D3D;
  line-height: 28rpx;
}
.option-item.active .option-text {
  color: #fff;
}
.footer-btn {
  flex: 1;
  height: 80rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}
.cancel-btn {
  background: #f5f5f5;
}
.confirm-btn {
  background: #1C56BB;
}
.btn-text {
  font-family: HarmonyOS Sans SC;
  font-size: 28rpx;
  font-weight: 500;
}
.cancel-btn .btn-text {
  color: #666;
}
.confirm-btn .btn-text {
  color: #fff;
}
</style>