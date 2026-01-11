import { starNavData } from '../index/initData'

Page({
  data: {
    loading: false,
    starList: starNavData,
    selectedStar1: null,
    selectedStar2: null,
    matchResult: null
  },

  onLoad() {
    // 页面加载完成
  },

  // 选择第一个星座
  selectStar1(e) {
    const index = e.currentTarget.dataset.index
    this.setData({
      selectedStar1: index
    })
  },

  // 选择第二个星座
  selectStar2(e) {
    const index = e.currentTarget.dataset.index
    this.setData({
      selectedStar2: index
    })
  },

  // 开始配对
  startMatch() {
    const { selectedStar1, selectedStar2, starList } = this.data
    
    if (selectedStar1 === null || selectedStar2 === null) {
      return
    }
    
    this.setData({
      loading: true
    })
    
    // 模拟API请求延迟
    setTimeout(() => {
      const star1 = starList[selectedStar1]
      const star2 = starList[selectedStar2]
      
      // 生成模拟的配对结果
      const score = Math.floor(Math.random() * 40) + 60 // 60-100分
      const loveScore = Math.floor(Math.random() * 30) + 70 // 70-100分
      const careerScore = Math.floor(Math.random() * 30) + 70 // 70-100分
      const moneyScore = Math.floor(Math.random() * 30) + 70 // 70-100分
      
      // 根据分数生成描述
      const description = this.getDescription(star1.astroname, star2.astroname, score)
      const loveDesc = this.getLoveDesc(loveScore)
      const careerDesc = this.getCareerDesc(careerScore)
      const moneyDesc = this.getMoneyDesc(moneyScore)
      const suggestion = this.getSuggestion(score)
      
      const matchResult = {
        score: `${score}%`,
        description,
        loveScore,
        careerScore,
        moneyScore,
        loveDesc,
        careerDesc,
        moneyDesc,
        suggestion
      }
      
      this.setData({
        matchResult,
        loading: false
      })
    }, 1000)
  },

  // 生成配对描述
  getDescription(star1, star2, score) {
    if (score >= 90) {
      return `${star1}和${star2}是天生一对！你们的配对指数极高，彼此之间有着强烈的吸引力和默契，是令人羡慕的佳偶。`
    } else if (score >= 75) {
      return `${star1}和${star2}的配对指数不错，你们之间有着良好的互补性，能够互相理解和支持，共同创造美好的未来。`
    } else if (score >= 60) {
      return `${star1}和${star2}的配对指数一般，你们需要更多的沟通和磨合，才能建立稳定的关系。`
    } else {
      return `${star1}和${star2}的配对指数较低，你们需要付出更多的努力和耐心，才能让这段关系持续发展。`
    }
  },

  // 生成爱情指数描述
  getLoveDesc(score) {
    if (score >= 90) {
      return '你们的爱情充满激情和浪漫，彼此深深吸引，是完美的爱情伴侣。'
    } else if (score >= 75) {
      return '你们的爱情稳定而温馨，互相包容和理解，能够共同面对生活中的挑战。'
    } else if (score >= 60) {
      return '你们的爱情需要更多的沟通和信任，学会欣赏对方的优点，包容对方的缺点。'
    } else {
      return '你们的爱情道路充满挑战，需要双方共同努力，才能让感情持久发展。'
    }
  },

  // 生成事业指数描述
  getCareerDesc(score) {
    if (score >= 90) {
      return '你们在事业上有着共同的目标和理想，能够互相支持和鼓励，共同创造辉煌的成就。'
    } else if (score >= 75) {
      return '你们在事业上能够互相帮助，互补长短，共同进步，实现各自的职业目标。'
    } else if (score >= 60) {
      return '你们在事业上需要更多的合作和沟通，学会尊重对方的意见和想法。'
    } else {
      return '你们在事业上的理念和目标有所不同，需要更多的理解和妥协，才能共同发展。'
    }
  },

  // 生成财运指数描述
  getMoneyDesc(score) {
    if (score >= 90) {
      return '你们的财运非常好，能够共同创造财富，合理规划和管理财务，实现财务自由。'
    } else if (score >= 75) {
      return '你们的财运不错，能够互相支持和帮助，共同积累财富，改善生活质量。'
    } else if (score >= 60) {
      return '你们的财运一般，需要更多的理财规划和沟通，避免财务上的分歧和矛盾。'
    } else {
      return '你们的财运需要更多的努力和规划，学会合理消费和投资，才能改善财务状况。'
    }
  },

  // 生成配对建议
  getSuggestion(score) {
    if (score >= 90) {
      return '珍惜这段美好的缘分，保持沟通和理解，共同创造幸福的未来。'
    } else if (score >= 75) {
      return '继续保持良好的沟通和互动，学会欣赏对方的优点，包容对方的缺点。'
    } else if (score >= 60) {
      return '多花时间了解对方，增强彼此的信任和默契，共同面对生活中的挑战。'
    } else {
      return '需要更多的耐心和努力，学会妥协和包容，才能让这段关系持续发展。'
    }
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {
    return {
      title: '星座配对 - 看看你和TA的匹配度',
      path: '/pages/match/match',
      imageUrl: '../../assets/images/share.png'
    }
  },

  /**
   * 朋友圈分享
   */
  onShareTimeline() {
    return {
      title: '星座配对 - 看看你和TA的匹配度',
      imageUrl: '../../assets/images/share.png'
    }
  }
})