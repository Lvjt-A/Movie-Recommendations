// pages/hot/hot.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    list:[],
    activeIndex: 2, // 当前选中的索引
    wanted:[],
    want_img:[]
  },
  gotohot(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/hot/hot?id=${id}`,
      success: function() {
        console.log('跳转成功');
      },
      fail: function(err) {
        console.error('跳转失败', err);
      }
    })
  },
  onTabClick(e) {
    const index = parseInt(e.currentTarget.dataset.index, 10); // 获取点击的索引
    
    // 更新选中的索引
    this.setData({
      activeIndex: index, // 当前激活的索引
      underlineIndex: index, // 动态控制下划线的位置
    });
  
    // 根据索引跳转到不同页面
    if (index === 0) {
      wx.navigateTo({
        url: '/pages/top/top', // 跳转到 "Top 页面"
      });
    } else if (index === 1) {
      wx.navigateTo({
        url: '/pages/week/week', // 跳转到 "Week 页面"
      });
    } else if (index === 2) {
      wx.navigateTo({
        url: '/pages/hotlist/hotlist', // 跳转到 "Hot 页面"
      });
    }
  },
  
  
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.visit();
    const initialWanted = Array(10).fill(false);
    const initialWantImg = Array(10).fill("https://636c-cloud1-9gqthg1d3ad5aff7-1334367416.tcb.qcloud.la/want.png?sign=c2dbb6f815fe1f544a6e1c2f7006a221&t=1736131783");

    this.setData({
      wanted: initialWanted,
      want_img:initialWantImg
    });
  },

  wantinfo: function (e) {
    //const index = (e.currentTarget.dataset.id - 1); // 获取当前点击的索引 const 
    const index = e.currentTarget.dataset.id; // 获取点击的索引
    //let { wanted } = this.data;
      var data = this.data;
     //let wanted =data.wanted;
    let { wanted, want_img } = this.data;
    console.log(index);
    //var img=data.want_img;
    // 判断当前状态是否为点赞状态
    if(wanted[index]) {
    // 如果是点赞状态，将状态切换为未点赞状态，数量减1
    wanted[index] = false;
    want_img[index] ="https://636c-cloud1-9gqthg1d3ad5aff7-1334367416.tcb.qcloud.la/want.png?sign=c2dbb6f815fe1f544a6e1c2f7006a221&t=1736131783";
    //data.like=-1;
    //data.item.likes = Number(data.item.likes) + Number(data.like) 
    } else {
    // 如果是未点赞状态，将状态切换为点赞状态，数量加1
    wanted[index] = true;
    want_img[index] ="https://636c-cloud1-9gqthg1d3ad5aff7-1334367416.tcb.qcloud.la/want2.png?sign=ed554f6c0aa9890950977764eae9c9aa&t=1736131811";
    //data.like=1;
    //data.item.likes = Number(data.item.likes) + Number(data.like) 
    }
    // 更新页面数据
    this.setData({
      want_img,
      wanted
    });
    },

    updateStarsForItem(item, rating) {
      const stars = [];
      for (let i = 0; i < 5; i++) {
        if (rating >= (i + 1) * 2) {
          stars.push('https://636c-cloud1-9gqthg1d3ad5aff7-1334367416.tcb.qcloud.la/star.png?sign=70994d02ab5b57f04e63b71da90d0c34&t=1736139485'); // 金色星星图片
        } else if (rating >= (i*2 + 1) && rating < (i + 1)*2) {
          stars.push('https://636c-cloud1-9gqthg1d3ad5aff7-1334367416.tcb.qcloud.la/halfstar.png?sign=87ca2fba070bdb413a2fc38cfd2cda6a&t=1736139437'); // 半星图片
        } else {
          stars.push('https://636c-cloud1-9gqthg1d3ad5aff7-1334367416.tcb.qcloud.la/emptystar.png?sign=88ce771707e4b6453d3d4bd361933d5a&t=1736139360'); // 空星图片
        }
      }
      // 返回一个新对象，其中包含了更新后的星星数组
      return { ...item, stars };
    },

    updateAllStars() {
      const updatedList = this.data.list.map(item => {
        if (item.grade !== undefined) { // 检查rating属性是否存在
          return this.updateStarsForItem(item, item.grade);
        } else {
          // 如果rating不存在，可以返回原项目或进行其他处理
          console.warn('Item missing rating:', item);
          return item;
        }
      });
      // 使用 setData 更新页面数据
      this.setData({
        list: updatedList
      });
    },

    visit(){
      const db = wx.cloud.database(); // 初始化云数据库
      const collection = db.collection('movie-hot1'); // 访问 movie-sort 表
  
      collection.get({
        success: res => {
          console.log('数据库查询成功:', res);
          this.setData({
            list: res.data, // 将查询到的数据更新到页面
          });
  
          this.updateAllStars();
        },
        fail: err => {
          console.error('数据库查询失败:', err);
        }
      });
    },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})