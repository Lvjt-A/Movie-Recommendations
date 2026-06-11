// pages/hot/hot.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    liked:false,//点赞的初始状态
    like_img: "https://636c-cloud1-9gqthg1d3ad5aff7-1334367416.tcb.qcloud.la/like1.png?sign=e98bebc6bec60bd7af58abe109fa146c&t=1736141266",
    wanted:false,
    want_img:"https://636c-cloud1-9gqthg1d3ad5aff7-1334367416.tcb.qcloud.la/want.png?sign=51b2ab12f81f96f5ab2f7945db8ad717&t=1736141230",
    list:[],
    list1:[]
  },
  likeinfo: function (e) {
    var data = this.data;
    var liked = data.liked;
    var img=data.like_img;
  // 判断当前状态是否为点赞状态
  if(liked) {
  // 如果是点赞状态，将状态切换为未点赞状态，数量减1
  data.liked = false;
  img="https://636c-cloud1-9gqthg1d3ad5aff7-1334367416.tcb.qcloud.la/like1.png?sign=c9d3da1f7e8f986457848c9c49321dbe&t=1736139790"
  //data.like=-1;
  //data.item.likes = Number(data.item.likes) + Number(data.like) 
  } else {
  // 如果是未点赞状态，将状态切换为点赞状态，数量加1
  data.liked = true;
  img="https://636c-cloud1-9gqthg1d3ad5aff7-1334367416.tcb.qcloud.la/like2.png?sign=42edf9707dead13ddcfc04ce8450f4c5&t=1736139804"
  //data.like=1;
  //data.item.likes = Number(data.item.likes) + Number(data.like) 
  }
  // 更新页面数据
  this.setData({
    like_img:img
  });
  },
  wantinfo: function (e) {
    var data = this.data;
    var wanted = data.wanted;
    var img=data.want_img;
  // 判断当前状态是否为点赞状态
  if(wanted) {
  // 如果是点赞状态，将状态切换为未点赞状态，数量减1
  data.wanted = false;
  img="https://636c-cloud1-9gqthg1d3ad5aff7-1334367416.tcb.qcloud.la/want.png?sign=80e7722a1f161a187093908643141184&t=1736139773"
  //data.like=-1;
  //data.item.likes = Number(data.item.likes) + Number(data.like) 
  } else {
  // 如果是未点赞状态，将状态切换为点赞状态，数量加1
  data.wanted = true;
  img="https://636c-cloud1-9gqthg1d3ad5aff7-1334367416.tcb.qcloud.la/want2.png?sign=280a583d4ef050f3adba71919d7807fd&t=1736139718"
  //data.like=1;
  //data.item.likes = Number(data.item.likes) + Number(data.like) 
  }
  // 更新页面数据
  this.setData({
    want_img:img
  });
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
        const updatedList = this.data.list.map(item => {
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
          list: updatedList
        });
      },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    const id = parseInt(options.id, 10);  // 获取传递的参数 id
    this.visit_top(id);
    this.visit_person(id);
  },
  visit_top(id){
    const db = wx.cloud.database();
    const collection = db.collection('movie-total'); 
    collection.where({
      num: id  // 查找与 id 相等的记录
    }).get({
      success: res => {
        console.log('查询成功：', res.data);  // 打印查询结果
        this.setData({
          list: res.data  // 将查询结果存储到 data 中
        });
        this.updateAllStars();
      },
      fail: err => {
        console.error('查询失败：', err);
      }
    });
  },
  visit_person(id){
    const db = wx.cloud.database();
    const collection = db.collection('hot-person'); 
    collection.where({
      no: id  // 查找与 id 相等的记录
    }).get({
      success: res => {
        console.log('查询成功：', res.data);  // 打印查询结果
        this.setData({
          list1: res.data  // 将查询结果存储到 data 中
        });
      },
      fail: err => {
        console.error('查询失败：', err);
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