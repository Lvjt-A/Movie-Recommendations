// pages/search/search.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    showSearch: false,
    inputFocus: false,
    dataArray:[],
    searchContent:''
  },
  onFocus: function() {
    this.setData({
      inputFocus: true,
      showSearch: true,
      isshow:false
    });
  },
  onInput:function (e) {
    this.setData({
      searchContent: e.detail.value // 更新数据绑定的输入内容
    });
  },
  onBlur: function(e) {
    this.setData({
      isshow:false,
      showSearch: true,
      searchResult:null,
      Searchtxt:e.detail.value
    })
    var txt=this.data.Searchtxt;
    var dataArray=this.data.dataArray
    console.log("开始搜索"+txt);
    const searchResult = this.fuzzySearch(dataArray, txt);
    console.log(searchResult);
    this.setData({
      searchResult:searchResult
    })
    this.updateAllStars();
  },
  quxiao: function() {
    this.setData({
      showSearch: false,
    })
  },
  fuzzySearch(arr, searchText) {
    const filteredArray = arr.filter(item => {
      const nameMatch = item.name?.toLowerCase().includes(searchText.toLowerCase());
      return nameMatch;
    });
    return filteredArray;
  },
  movie_total(){
    const db = wx.cloud.database(); // 初始化云数据库
    const collection = db.collection('movie-total'); // 访问 movie-sort 表

    collection.get({
      success: res => {
        console.log('数据库查询成功:', res);
        this.setData({
          dataArray: res.data, // 将查询到的数据更新到页面
        });
      },
      fail: err => {
        console.error('数据库查询失败:', err);
      }
    });
  },
  movie_to(){
    const db = wx.cloud.database();
    const collection = db.collection('movie-total');
    const searchContent = this.data.searchContent;
    const reg = new RegExp(searchContent, 'i');
    collection.where({
      name: db.RegExp({
        regexp: reg, // 使用正则表达式进行模糊搜索
        options: '', // 根据需要设置正则表达式选项
      })
    })
  .get()
  .then(res => {
    console.log('查询结果：', res.data);
    this.setData({
      dataArray1: res.data, // 将查询到的数据更新到页面
    });
  })
  .catch(err => {
    console.error('查询失败：', err);
  });
  },
  gotomovie:function (e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/total/total?id=${id}`,
      success: function() {
        console.log('跳转成功');
      },
      fail: function(err) {
        console.error('跳转失败', err);
      }
    })
  },
  updateStarsForItem(item, rating) {
        const stars = [];
        for (let i = 0; i < 5; i++) {
          if (rating >= (i + 1) * 2) {
            stars.push('https://636c-cloud1-9gqthg1d3ad5aff7-1334367416.tcb.qcloud.la/star.png?sign=ebf091b61f0728c2c0f253d000cd6729&t=1736139518'); // 金色星星图片
          } else if (rating >= (i*2 + 1) && rating < (i + 1)*2) {
            stars.push('https://636c-cloud1-9gqthg1d3ad5aff7-1334367416.tcb.qcloud.la/halfstar.png?sign=8d2be8187c8cc5487fb7035ed6c5bce5&t=1736139541'); // 半星图片
          } else {
            stars.push('https://636c-cloud1-9gqthg1d3ad5aff7-1334367416.tcb.qcloud.la/emptystar.png?sign=cbcb2d178dd13413292dc34c57b6e30e&t=1736139478'); // 空星图片
          }
        }
        // 返回一个新对象，其中包含了更新后的星星数组
        return { ...item, stars };
      },
      updateAllStars() {
        const updatedList = this.data.searchResult.map(item => {
          if (item.grade !== undefined) { // 检查rating属性是否存在
            return this.updateStarsForItem(item, item.grade);
          } else {
            // 如果rating不存在，可以返回原项目或进行其他处理
            console.warn('Item missing rating:', item);
            return item;
          }
        });
        
        // 使用 setData 更新页面数据
        this.setData({
          list: updatedList,
        });
      },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.movie_total();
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