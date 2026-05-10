<template>
    <view class="container">
        <!-- 瀑布流布局 -->
        <view class="waterfall-container flex px-2 jsp">
            <!-- 左侧列 -->
            <view class="waterfall-column flex-1 mr-2 flex1" style="flex: 0 0 50%" >
                <view class="image-item" v-for="(item, index) in leftColumn" :key="index" :style="{marginBottom: '8px'}">
                    <!-- <image :src="item.url" mode="aspectFill" class="w-full rounded-lg" lazy-load @click="previewImage(item.url)"></image> -->
                    <view class="image-info p-2 bg-white rounded-b-lg shadow-sm">
                        <image :src="item.url" style="width: 100%; height: auto;" mode="widthFix" class="w-6 h-6 rounded-full mr-2"></image>
						<text class="text-xs text-gray-700">用户昵称</text>
                    </view>
                </view>
            </view>
            
            <!-- 右侧列 -->
            <view class="waterfall-column flex-1 ml-2 flex1" style="flex: 0 0 50%" >
                <view class="image-item" v-for="(item, index) in rightColumn" :key="index" :style="{marginBottom: '8px'}">
                    <!-- <image :src="item.url" mode="aspectFill" class="w-full rounded-lg" lazy-load @click="previewImage(item.url)"></image> -->
                    <view class="image-info p-2 bg-white rounded-b-lg shadow-sm">
						<view class="image-info p-2 bg-white rounded-b-lg shadow-sm">
							<image :src="item.url" style="width: 100%; height: auto;" mode="widthFix" class="w-6 h-6 rounded-full mr-2"></image>
							<text class="text-xs text-gray-700">用户昵称</text>
						</view>
                    </view>
                </view>
            </view>
        </view>
        
        <!-- 加载提示 -->
        <view class="loading-tip py-4 text-center" v-show="loading">
            <text class="text-gray-500 text-sm">加载更多中...</text>
        </view>
        
        <!-- 无更多数据提示 -->
        <view class="no-more-data py-4 text-center" v-show="!loading && hasMore === false">
            <text class="text-gray-500 text-sm">已经到底啦</text>
        </view>
    </view>
</template>

<script>
export default {
    data() {
        return {
            // 瀑布流左右两列数据
            leftColumn: [],
            rightColumn: [],
            // 当前页码
            page: 1,
            // 每页数量
            pageSize: 20,
            // 是否正在加载
            loading: false,
            // 是否还有更多数据
            hasMore: true,
            // 模拟图片数据
            mockImages: []
        }
    },
    onLoad() {
        // 初始化数据
        this.initMockData();
        // 加载第一页数据
        this.loadData();
    },
    methods: {
        // 初始化模拟数据
        initMockData() {
            // 生成100条模拟图片数据
            for (let i = 1; i <= 30; i++) {
                // 随机生成宽高比例，使瀑布流效果更自然
                const ratio = Math.random() * 0.6 + 0.7; // 0.7-1.3之间
                const width = 100;
                const height = Math.floor(width / ratio);
                // this.mockImages.push({
                    // id: i,
					// url: `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}'%3E%3Crect width='100%25' height='100%25' fill='%23f8f9fa'/%3E%3Cpath d='M0 0 L400 300 M400 0 L0 300' stroke='%23e9ecef' stroke-width='1'/%3E%3C/svg%3E`,
                    // url: `https://picsum.photos/seed/image${i}/${width}/${height}`,
                    // likes: Math.floor(Math.random() * 1000)
                // });
            }
        },
        
        // 加载数据
        loadData() {
            if (this.loading || !this.hasMore) return;
            
            this.loading = true;
            
            // 模拟网络请求延迟
            setTimeout(() => {
                // 计算当前页的数据起始和结束索引
                const start = (this.page - 1) * this.pageSize;
                const end = start + this.pageSize;
                
                // 获取当前页的数据
                const currentPageData = this.mockImages.slice(start, end);
                
                // 如果没有数据了，标记没有更多数据
                if (currentPageData.length === 0) {
                    this.hasMore = false;
                    this.loading = false;
                    return;
                }
                
                // 将数据分配到左右两列
                this.assignToColumns(currentPageData);
                
                // 页码加1
                this.page++;
                this.loading = false;
            }, 800);
        },
        
        // 将数据分配到左右两列
        assignToColumns(data) {
            data.forEach(item => {
                // 比较左右两列的高度，将新图片添加到较短的一列
                const leftHeight = this.getColumnHeight(this.leftColumn);
                const rightHeight = this.getColumnHeight(this.rightColumn);
                
                if (leftHeight <= rightHeight) {
                    this.leftColumn.push(item);
                } else {
                    this.rightColumn.push(item);
                }
            });
        },
        
        // 计算列的高度
        getColumnHeight(column) {
            return column.reduce((height, item) => {
                // 这里简化处理，假设每个图片的高度与其宽度成比例
                // 实际项目中可以通过图片的宽高比来计算
                return height + 100; // 每个图片大约高度
            }, 0);
        },
        
        // 预览图片
        previewImage(url) {
            uni.previewImage({
                urls: [url],
                current: url
            });
        },
        
        // 下拉刷新
        onPullDownRefresh() {
            // 重置数据
            this.leftColumn = [];
            this.rightColumn = [];
            this.page = 1;
            this.hasMore = true;
            
            // 加载第一页数据
            this.loadData();
            
            // 停止下拉刷新
            uni.stopPullDownRefresh();
        },
        
        // 上拉加载更多
        onReachBottom() {
            this.loadData();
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

<style lang="scss">
.container {
    background-color: #f7f7f7;
    min-height: 100vh;
}

.nav-bar {
    padding: 10px 15px;
}

.search-box {
    height: 32px;
}

.category-tabs {
    border-bottom: 1px solid #eee;
}

.tab-item {
    font-size: 14px;
    padding: 2px 5px;
}

.waterfall-container {
    padding-top: 8px;
}

.waterfall-column {
    display: flex;
    flex-direction: column;
}

.image-info {
    margin-top: -4px;
}

.loading-tip, .no-more-data {
    font-size: 12px;
}
.w-full {
	width: vw(200);
	height: auto;
}
.rounded-full {
	background-color: #f1fff1
}
</style>    