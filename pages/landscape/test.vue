
<template>
	<u-sticky bgColor="#fff" class="sk">
		<u-tabs :list="tabList" keyName="title" :status="true" @change="tabChange" lineColor="#00618E"></u-tabs>
	</u-sticky>
  <view class="waterfall-container">
    <view class="column" v-for="(col, index) in columns" :key="index">
      <view class="rx" v-for="(item, i) in col">
      	<image
			style="background-color: #f1f1f1;"
      	  :key="i"
      	  :src="item.imageUrl" 
      	  mode="widthFix"
      	  @click="previewImage(item.imageUrl, item.previewIndex)"
      	/>
      	<text>{{item.title}}</text>
      </view>
    </view>
	<swiperBox :show="showImage" :images="imageList" field="imageUrl" @close="close" :current="currentPre" />
  </view>
</template>

<script>
import swiperBox from '../../wxcomponents/swiperBox'
export default {
	components: { swiperBox },
  data() {
    return {
		showImage: false,
	  currentPre: 0,
      columns: [[], []], // 两列瀑布流
	  tabList: [],
      imageList: [
      ],
	  options: {},
	  current: 0
    }
  },
  onLoad(options) {
			uni.setNavigationBarTitle({
				title: '校园风光'
			});
  	this.options = options
	this.getData()
  },
  mounted() {
	// 初始化数据
	// this.initMockData();
    // this.distributeImages();
  },
  methods: {
	  close() {
		  this.showImage = false
	  },
	tabChange(e) {
		const { children } = e
		this.imageList = children
		this.columns = [[], []]
		this.distributeImages()
	},
	async getData() {
		const rlt = await this.$http.post('/app-api/cms/categoryList/getJsonUrl', { param: 'categoryType=8', redisKey: '' })
		if (rlt) {
			const res = await this.$http.get(rlt, {})
			this.tabList = res
			if (this.tabList.length > 0) {
				this.imageList = this.tabList[this.current].children
				this.distributeImages();
			}
		}
	},
	// 初始化模拟数据
	initMockData() {
		this.imageList = ["http://www.bhzyxy.net/images/19/09/03/14xha5tmo8/tu1.jpg","http://www.bhzyxy.net/images/19/09/03/14xha5tmo8/tu2.jpg","http://www.bhzyxy.net/images/19/09/03/14xha5tmo8/tu3.jpg","http://www.bhzyxy.net/images/19/09/03/14xha5tmo8/tu4.jpg","http://www.bhzyxy.net/images/19/09/03/14xha5tmo8/tu79.jpg","http://www.bhzyxy.net/images/19/09/03/14xha5tmo8/tu80.jpg","http://www.bhzyxy.net/images/19/09/03/14xha5tmo8/tu81.jpg","http://www.bhzyxy.net/images/19/09/03/14xha5tmo8/tu8.jpg","http://www.bhzyxy.net/images/19/09/03/14xha5tmo8/tu142.jpg","http://www.bhzyxy.net/images/19/09/03/14xha5tmo8/tu143.jpg","http://www.bhzyxy.net/images/19/09/03/14xha5tmo8/tu77.jpg","http://www.bhzyxy.net/images/19/09/03/14xha5tmo8/tu144.jpg","http://www.bhzyxy.net/images/19/09/03/1vkas3jmq9/tu9.jpg","http://www.bhzyxy.net/images/19/09/03/1vkas3jmq9/tu10.jpg","http://www.bhzyxy.net/images/19/09/03/1vkas3jmq9/tu11.jpg","http://www.bhzyxy.net/images/19/09/03/1vkas3jmq9/tu12.jpg","http://www.bhzyxy.net/images/19/09/03/1vkas3jmq9/tu145.jpg","http://www.bhzyxy.net/images/19/09/03/1vkas3jmq9/tu146.jpg","http://www.bhzyxy.net/images/19/09/03/1vkas3jmq9/tu147.jpg","http://www.bhzyxy.net/images/19/09/03/1vkas3jmq9/tu148.jpg","http://www.bhzyxy.net/images/19/09/03/1m0ljtfmts/tu17.jpg","http://www.bhzyxy.net/images/19/09/03/1m0ljtfmts/tu149.jpg","http://www.bhzyxy.net/images/19/09/03/1m0ljtfmts/tu150.jpg","http://www.bhzyxy.net/images/19/09/03/1m0ljtfmts/tu151.jpg","http://www.bhzyxy.net/images/19/09/03/1m0ljtfmts/tu152.jpg","http://www.bhzyxy.net/images/19/09/03/1m0ljtfmts/tu21.jpg","http://www.bhzyxy.net/images/19/09/03/1m0ljtfmts/tu20.jpg","http://www.bhzyxy.net/images/19/09/03/1m0ljtfmts/tu24.jpg","http://www.bhzyxy.net/images/19/09/03/16yhztqmw2/tu26.jpg","http://www.bhzyxy.net/images/19/09/03/16yhztqmw2/tu153.jpg","http://www.bhzyxy.net/images/19/09/03/16yhztqmw2/tu154.jpg","http://www.bhzyxy.net/images/19/09/03/16yhztqmw2/tu155.jpg","http://www.bhzyxy.net/images/19/09/03/16yhztqmw2/tu156.jpg","http://www.bhzyxy.net/images/19/09/03/16yhztqmw2/tu157.jpg","http://www.bhzyxy.net/images/19/09/03/16yhztqmw2/tu158.jpg","http://www.bhzyxy.net/images/19/09/03/16yhztqmw2/tu159.jpg","http://www.bhzyxy.net/images/19/09/03/16yhztqmw2/tu160.jpg","http://www.bhzyxy.net/images/19/09/03/16yhztqmw2/tu161.jpg","http://www.bhzyxy.net/images/19/09/03/16yhztqmw2/tu31.jpg","http://www.bhzyxy.net/images/19/09/03/16yhztqmw2/tu162.jpg","http://www.bhzyxy.net/images/19/09/03/1dnif1ymxy/tu33.jpg","http://www.bhzyxy.net/images/19/09/03/1dnif1ymxy/tu34.jpg","http://www.bhzyxy.net/images/19/09/03/1dnif1ymxy/tu35.jpg","http://www.bhzyxy.net/images/19/09/03/1dnif1ymxy/tu36.jpg","http://www.bhzyxy.net/images/19/09/03/1dnif1ymxy/tu37.jpg","http://www.bhzyxy.net/images/19/09/03/1dnif1ymxy/tu38.jpg","http://www.bhzyxy.net/images/19/09/03/1dnif1ymxy/tu39.jpg","http://www.bhzyxy.net/images/19/09/03/1dnif1ymxy/tu40.jpg","http://www.bhzyxy.net/images/19/09/03/1c00rzon1r/tu83.jpg","http://www.bhzyxy.net/images/19/09/03/1c00rzon1r/tu163.jpg","http://www.bhzyxy.net/images/19/09/03/1c00rzon1r/tu164.jpg","http://www.bhzyxy.net/images/19/09/03/1c00rzon1r/tu165.jpg","http://www.bhzyxy.net/images/19/09/03/1c00rzon1r/tu166.jpg","http://www.bhzyxy.net/images/19/09/03/1c00rzon1r/tu167.jpg","http://www.bhzyxy.net/images/19/09/03/1c00rzon1r/tu168.jpg","http://www.bhzyxy.net/images/19/09/03/1c00rzon1r/tu141.jpg","http://www.bhzyxy.net/images/19/09/03/1qvhi6yn3e/tu91.jpg","http://www.bhzyxy.net/images/19/09/03/1qvhi6yn3e/tu92.jpg","http://www.bhzyxy.net/images/19/09/03/1qvhi6yn3e/tu93.jpg","http://www.bhzyxy.net/images/19/09/03/1qvhi6yn3e/tu94.jpg","http://www.bhzyxy.net/images/19/09/03/1igq0dqn4o/tu172.jpg","http://www.bhzyxy.net/images/19/09/03/1igq0dqn4o/tu171.jpg","http://www.bhzyxy.net/images/19/09/03/1igq0dqn4o/tu170.jpg","http://www.bhzyxy.net/images/19/09/03/1igq0dqn4o/tu97.jpg","http://www.bhzyxy.net/images/19/09/03/1dih8imn56/tu111.jpg","http://www.bhzyxy.net/images/19/09/03/1dih8imn56/tu112.jpg","http://www.bhzyxy.net/images/19/09/03/1dih8imn56/tu113.jpg","http://www.bhzyxy.net/images/19/09/03/1dih8imn56/tu114.jpg","http://www.bhzyxy.net/images/19/09/03/1elvge3n5x/tu117.jpg","http://www.bhzyxy.net/images/19/09/03/1elvge3n5x/tu115.jpg","http://www.bhzyxy.net/images/19/09/03/1vuxkhyn6g/tu124.jpg","http://www.bhzyxy.net/images/19/09/03/1vuxkhyn6g/tu184.jpg","http://www.bhzyxy.net/images/19/09/03/1pmmv4hn6p/tu185.jpg","http://www.bhzyxy.net/images/19/09/03/1pmmv4hn6p/tu126.jpg","http://www.bhzyxy.net/images/19/09/03/1kcfk7sn7e/tu186.jpg","http://www.bhzyxy.net/images/19/09/03/1kcfk7sn7e/tu129.jpg"]
		
	},
    distributeImages() {
      this.imageList.forEach((img, index) => {
        // 简单按奇偶分配
		img.previewIndex = index
        const colIndex = index % 2;
		
        this.columns[colIndex].push(img);
      });
    },
    previewImage(url, index) {
		this.currentPre = index
		this.showImage = true
		return
      uni.previewImage({
        urls: this.imageList.map(item => item.imageUrl),
        current: url
      });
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
.waterfall-container {
  display: flex;
  padding: vw(12);
  gap: vw(12);
}
.column {
  flex: 1;
}
.column .rx {
	margin-bottom: vw(12)!important;
}
.column image {
  width: 100%;
  
  border-radius: 8px;
}
::v-deep  .u-sticky {
	box-shadow: 0 3px 3px #f1f1f1;
}
.ress {
	position: fixed;
	left: 0;
	bottom: 0;
	background-color: #00000050;
	padding: vw(12);
	color: #ffffff;
}
</style>
