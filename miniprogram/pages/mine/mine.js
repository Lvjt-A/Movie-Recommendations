
Page({

  /**
   * 页面的初始数据
   */
  data: {
    login: false,
        avatarUrl: '',
        nickName: '',
    like_movie_list:[],
    want_movie_list:[],
    likecommentlist:[],
    starcommentlist:[]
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
        const updatedList = this.data.like_movie_list.map(item => {
          if (item.grade !== undefined) { // 检查rating属性是否存在
            return this.updateStarsForItem(item, item.grade);
          } else {
            // 如果rating不存在，可以返回原项目或进行其他处理
            console.warn('Item missing rating:', item);
            return item;
          }
        });
    const updatedList1 = this.data.want_movie_list.map(item => {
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
      like_movie_list: updatedList,
      want_movie_list: updatedList1
        });
      },

  /**
   * 生命周期函数--监听页面加载
   */
  onChooseAvatar(e) {
    const { avatarUrl } = e.detail 
    this.setData({
      avatarUrl,
    })
     // 获取当前缓存的用户信息并更新头像
     let userInfo = wx.getStorageSync('userInfo') || {};
     userInfo.avatarUrl = avatarUrl;
     wx.setStorageSync('userInfo', userInfo);
   
  },
  onNickNameChange(e) {
    const { value } = e.detail;
    this.setData({
        nickName: value
    })

    // 获取当前缓存的用户信息并更新昵称
    let userInfo = wx.getStorageSync('userInfo') || {};
    userInfo.nickName = value;
    wx.setStorageSync('userInfo', userInfo);
},
  toDetail(e) {
    const { page } = e.currentTarget.dataset;
    if (page){
        wx.navigateTo({
            url: page,          
        })
    } else {
        wx.showModal({
          title: '提示',
          content: '确定退出吗?',
          success: (res) => {
              const { confirm} = res;
              if (confirm) {
                  wx.removeStorageSync('login');
                  wx.removeStorageSync('userInfo');
                  this.setData({
                      login: false
                  })
              }
          }
        })
    }
},
toLogin() {
  wx.getUserProfile({
    desc: '获取用户信息',
    success: (res) => {
        const { userInfo: { avatarUrl, nickName } } = res;
        // 获取缓存中的 userInfo，确保存储结构一致
        let userInfo = wx.getStorageSync('userInfo') || {};
        userInfo.avatarUrl = avatarUrl;
        userInfo.nickName = nickName;
        wx.setStorageSync('userInfo', userInfo); // 存储完整的 userInfo 对象
        wx.setStorageSync('login', true);
        this.setData({
            login: true,
            avatarUrl,
            nickName
        });
    }
  })
},

  onLoad(options) {
    const login = wx.getStorageSync('login');
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo) {
        const { avatarUrl, nickName } = userInfo;
        this.setData({
          avatarUrl: userInfo.avatarUrl || '',  // 从缓存中恢复头像
          nickName: userInfo.nickName || '微信用户',  // 从缓存中恢复昵称
        })
    }
    this.setData({
        login: !!login
    })
    this.visitmovie();
    this.visitmoviewant();
    this.visitcommentlike();
    this.visitstarremark();
  },
  
  visitmovie(){
    const db = wx.cloud.database(); // 初始化云数据库
    const collection = db.collection('like-movie'); // 访问 movie-sort 表
    collection.get({
      success: res => {
        console.log('llll数据库查询成功:', res);
        this.setData({
          like_movie_list: res.data, // 将查询到的数据更新到页面
        });
        this.updateAllStars();
      },
      fail: err => {
        console.error('数据库查询失败:', err);
      }
    });
  },
  visitmoviewant(){
    const db = wx.cloud.database(); // 初始化云数据库
    const collection = db.collection('want-movie'); // 访问 movie-sort 表
    collection.get({
      success: res => {
        console.log('llll数据库查询成功:', res);
        this.setData({
          want_movie_list: res.data, // 将查询到的数据更新到页面
        });
        this.updateAllStars();
      },
      fail: err => {
        console.error('数据库查询失败:', err);
      }
    });
  },
  visitcommentlike(){
    const db = wx.cloud.database(); // 初始化云数据库
    const collection = db.collection('like-remark'); // 访问 movie-sort 表
    collection.get({
      success: res => {
        console.log('llll数据库查询成功:', res);
        this.setData({
          likecommentlist: res.data, // 将查询到的数据更新到页面
        });
        this.updateAllStars();
      },
      fail: err => {
        console.error('数据库查询失败:', err);
      }
    });
  },
  visitstarremark(){
    const db = wx.cloud.database(); // 初始化云数据库
    const collection = db.collection('star-remark'); // 访问 movie-sort 表
    collection.get({
      success: res => {
        console.log('llll数据库查询成功:', res);
        this.setData({
          starcommentlist: res.data, // 将查询到的数据更新到页面
        });
        this.updateAllStars();
      },
      fail: err => {
        console.error('数据库查询失败:', err);
      }
    });
  },
  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({
          select: 4
      })
  }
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