
// pages/index/index.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    //activeTab: 'old',
    list:[],
    list1:[],
    hotlist:[],
    weeklist:[],
    toplist:[],
    commentlist:[],
    totallist:[],
    liked:[],
    like_img:[],
    store:[],
    store_img:[],
    image:null
  },
  visit(){
    const db = wx.cloud.database(); // 初始化云数据库
    const collection = db.collection('Top10'); // 访问 movie-sort 表
    const collection2 = db.collection('movie-hot1'); // 访问 movie-sort 表
    const collection3 = db.collection('movie-week'); // 访问 movie-sort 表

    collection.get({
      success: res => {
        console.log('数据库1查询成功:', res);
        this.setData({
          toplist: res.data, // 将查询到的数据更新到页面
        });

      },
      fail: err => {
        console.error('数据库1查询失败:', err);
      }
    });

    collection2.get({
        success: res => {
          console.log('数据库2查询成功:', res);
          this.setData({
            hotlist: res.data, // 将查询到的数据更新到页面
          });
        },
        fail: err => {
          console.error('数据库2查询失败:', err);
        }
      });

      collection3.get({
          success: res => {
            console.log('数据库3查询成功:', res);
            this.setData({
              weeklist: res.data, // 将查询到的数据更新到页面
            });
    
            this.updateAllStars();
          },
          fail: err => {
            console.error('数据库3查询失败:', err);
          }
        });
  },
  gotoweek(){
    wx.navigateTo({
      url: '/pages/week/week',
    })
  },
  goTop(){
    wx.navigateTo({
      url: '/pages/top/top',//在tabBar 配置的页面 无法通过此种方式跳转
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.movie_sort();
    this.movie_top();
    this.visit();
    this.visitcomments().then(()=>{
  const initialliked = Array(99).fill(false);
  const initiallikeImg = Array(99).fill("https://636c-cloud1-9gqthg1d3ad5aff7-1334367416.tcb.qcloud.la/good.png?sign=80fb9288106589961ce1291eaad9d383&t=1736160738");
  console.log(this.data.commentlist.length);
  console.log(this.data.commentlist);
  for (let i = 0; i < this.data.commentlist.length; i++) {
    if(this.data.commentlist[i].like==1){
      console.log("111");
      initialliked[i]=true;
      initiallikeImg[i]="https://636c-cloud1-9gqthg1d3ad5aff7-1334367416.tcb.qcloud.la/good1.png?sign=304f10b01daedc7db5037dd1fda0a2c0&t=1736160841";
    }
  }
  console.log("likelist:",initialliked);
    const initialstore = Array(101).fill(false);
    const initialstoreImg = Array(101).fill("https://636c-cloud1-9gqthg1d3ad5aff7-1334367416.tcb.qcloud.la/emptystar.png?sign=c5e1c49f44c2f893e48138b9bba88e2b&t=1736161036");
    for (let i = 0; i < this.data.commentlist.length; i++) {
      if(this.data.commentlist[i].star==1){
        console.log("111");
        initialstore[i]=true;
        initialstoreImg[i]="https://636c-cloud1-9gqthg1d3ad5aff7-1334367416.tcb.qcloud.la/star.png?sign=034b19d698c02de372bd747e7eb4a48b&t=1736161152";
      }
    }

    this.setData({
      liked: initialliked,
      like_img:initiallikeImg,
      store:initialstore,
      store_img:initialstoreImg
    });
  });
  },
  likeinfo: function (e) {
    const index = e.currentTarget.dataset.id; // 获取点击的索引
    //let { wanted } = this.data;
      var data = this.data;
     //let wanted =data.wanted;
    let { liked, like_img } = this.data;
    const db = wx.cloud.database(); // 初始化云数据库
  const likeRemarkCollection = db.collection('like-remark'); 
    console.log(index);
    //var img=data.want_img;
    // 判断当前状态是否为点赞状态
    if(liked[index]) {
    liked[index] = false;
    like_img[index] ="https://636c-cloud1-9gqthg1d3ad5aff7-1334367416.tcb.qcloud.la/good.png?sign=80fb9288106589961ce1291eaad9d383&t=1736160738";

    //data.like=-1;
    //data.item.likes = Number(data.item.likes) + Number(data.like) 
    } else {
    // 如果是未点赞状态，将状态切换为点赞状态，数量加1
    liked[index] = true;
    like_img[index] ="https://636c-cloud1-9gqthg1d3ad5aff7-1334367416.tcb.qcloud.la/good1.png?sign=304f10b01daedc7db5037dd1fda0a2c0&t=1736160841";
    //data.like=1;
    //data.item.likes = Number(data.item.likes) + Number(data.like) 
    }
    // 更新页面数据
    this.setData({
      like_img,
      liked
    });
    if (liked[index]) {
      // 点赞状态，添加记录到 like-remark 表中
      likeRemarkCollection.add({
        data: {
          COMMENT_ID: this.data.commentlist[index].COMMENT_ID, // 假设每个评论都有一个 _id
          CONTENT:this.data.commentlist[index].CONTENT,
          MOVIE_ID:this.data.commentlist[index].MOVIE_ID,
          User_nickname:this.data.commentlist[index].User_nickname,
        },
        success: function(res) {
          console.log('点赞记录添加成功', res);
        },
        fail: function(err) {
          console.error('点赞记录添加失败', err);
        }
      });
    }else {
      // 取消点赞状态，从 like-remark 表中删除记录
      likeRemarkCollection.where({
        COMMENT_ID: this.data.commentlist[index].COMMENT_ID,
        
      }).get({
        success: function(res) {
          if (res.data.length > 0) {
            likeRemarkCollection.doc(res.data[0]._id).remove({
              success: function(res) {
                console.log('取消点赞记录删除成功', res);
              },
              fail: function(err) {
                console.error('取消点赞记录删除失败', err);
              }
            });
          }
        },
        fail: function(err) {
          console.error('查询点赞记录失败', err);
        }
      });
    }
    },
  storeinfo: function (e){
    //const index = (e.currentTarget.dataset.id - 1); // 获取当前点击的索引 const 
    const index = e.currentTarget.dataset.id; // 获取点击的索引
    //let { wanted } = this.data;
      var data = this.data;
     //let wanted =data.wanted;
    let { store, store_img } = this.data;
    const db = wx.cloud.database(); // 初始化云数据库
  const likeRemarkCollection = db.collection('star-remark'); 
    console.log(index);
    //var img=data.want_img;
    // 判断当前状态是否为点赞状态
    if(store[index]) {
    // 如果是点赞状态，将状态切换为未点赞状态，数量减1
    store[index] = false;
    store_img[index] ="https://636c-cloud1-9gqthg1d3ad5aff7-1334367416.tcb.qcloud.la/emptystar.png?sign=c5e1c49f44c2f893e48138b9bba88e2b&t=1736161036";
    //data.like=-1;
    //data.item.likes = Number(data.item.likes) + Number(data.like) 
    } else {
    // 如果是未点赞状态，将状态切换为点赞状态，数量加1
    store[index] = true;
    store_img[index] ="https://636c-cloud1-9gqthg1d3ad5aff7-1334367416.tcb.qcloud.la/star.png?sign=034b19d698c02de372bd747e7eb4a48b&t=1736161152";
    //data.like=1;
    //data.item.likes = Number(data.item.likes) + Number(data.like) 
    }
    // 更新页面数据
    this.setData({
      store_img,
      store
    });
    if (store[index]) {
      // 点赞状态，添加记录到 like-remark 表中
      likeRemarkCollection.add({
        data: {
          COMMENT_ID: this.data.commentlist[index].COMMENT_ID, // 假设每个评论都有一个 _id
          CONTENT:this.data.commentlist[index].CONTENT,
          MOVIE_ID:this.data.commentlist[index].MOVIE_ID,
          User_nickname:this.data.commentlist[index].User_nickname,
        },
        success: function(res) {
          console.log('收藏记录添加成功', res);
        },
        fail: function(err) {
          console.error('收藏记录添加失败', err);
        }
      });
    }else {
      // 取消点赞状态，从 like-remark 表中删除记录
      likeRemarkCollection.where({
        COMMENT_ID: this.data.commentlist[index].COMMENT_ID,
        
      }).get({
        success: function(res) {
          if (res.data.length > 0) {
            likeRemarkCollection.doc(res.data[0]._id).remove({
              success: function(res) {
                console.log('取消点赞记录删除成功', res);
              },
              fail: function(err) {
                console.error('取消点赞记录删除失败', err);
              }
            });
          }
        },
        fail: function(err) {
          console.error('查询点赞记录失败', err);
        }
      });
    }
  },
  goHot(){
    wx.navigateTo({
      url: '/pages/hotlist/hotlist',//在tabBar 配置的页面 无法通过此种方式跳转
    })
  },
  movie_sort(){
    const db = wx.cloud.database(); // 初始化云数据库
    const collection = db.collection('movie-hot1'); // 访问 movie-sort 表

    collection.get({
      success: res => {
        console.log('数据库查询成功:', res);
        this.setData({
          list: res.data, // 将查询到的数据更新到页面
        });
        this.updateAllStars();
      },
      fail: err => {
        console.error('数据库查询失败:', err);
      }
    });
  },
  movie_top(){
    const db = wx.cloud.database(); // 初始化云数据库
    const collection = db.collection('Top10'); // 访问 movie-sort 表

    collection.get({
      success: res => {
        console.log('数据库查询成功:', res);
        this.setData({
          list1: res.data, // 将查询到的数据更新到页面
        });
      },
      fail: err => {
        console.error('数据库查询失败:', err);
      }
    });
  },
 
  visitcomments(){
    const db = wx.cloud.database(); // 初始化云数据库
    const collection = db.collection('comments'); // 访问 comments 集合

    return collection.get()
        .then(res => {
            console.log('comments数据库查询成功:', res);
            this.setData({
                commentlist: res.data, // 更新评论列表
            });
        })
        .catch(err => {
            console.error('数据库查询失败:', err);
            throw err; // 抛出错误，使得后续代码能捕获到
        });
  },
  loadMovieDetails() {
    let { commentlist } = this.data;
    console.log('评论列表：', commentlist); // 检查 commentlist 是否正确
    //index=0;
    commentlist.forEach((comment) => {
      
        console.log('MOVIE_ID：', comment.MOVIE_ID); // 调试输出 MOVIE_ID
        this.visittotal(comment.MOVIE_ID);
        //index=index+1;
    });
},

  visittotal(id) {
    //const id = parseInt(e.currentTarget.dataset.id, 10); // 获取点击元素的 id 并转换为整数
    let{image}=this.data;
    //const img;
    console.log(id);
    const id1 = parseInt(id, 10);
    const db = wx.cloud.database(); // 初始化云数据库
    const collection = db.collection('movie-total'); // 访问 movie-total 集合
    // 查询与 id 匹配的记录
    collection
      .where({
        num: id1 // 查找与 id 相等的记录
      })
      
      .get()
      .then(res => {
        console.log('total查询成功：', res.data); // 打印查询结果
        this.setData({
          image: res.data.map(item => item.image) // 将查询结果存储到 data 中
        });
      })
      .catch(err => {
        console.error('查询失败：', err);
      });
  },
  gotomore(){
    wx.navigateTo({
      url: '/pages/more/more',
    })
  },
  gotodetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}`,
      success: function() {
        console.log('跳转成功');
      },
      fail: function(err) {
        console.error('跳转失败', err);
      }
    })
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
        const updatedList1 = this.data.hotlist.map(item => {
            if (item.grade !== undefined) { // 检查rating属性是否存在
              return this.updateStarsForItem(item, item.grade);
            } else {
              // 如果rating不存在，可以返回原项目或进行其他处理
              console.warn('Item missing rating:', item);
              return item;
            }
          });
        const updatedList2 = this.data.toplist.map(item => {
            if (item.grade !== undefined) { // 检查rating属性是否存在
              return this.updateStarsForItem(item, item.grade);
            } else {
              // 如果rating不存在，可以返回原项目或进行其他处理
              console.warn('Item missing rating:', item);
              return item;
            }
          });
          const updatedList3 = this.data.weeklist.map(item => {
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
          hotlist: updatedList1,
          toplist: updatedList2,
          weeklist: updatedList3
        });
      },

    gotosearch(){
      wx.navigateTo({
        url: '/pages/search/search',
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