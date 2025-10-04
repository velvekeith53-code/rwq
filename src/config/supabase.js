import { createClient } from '@supabase/supabase-js'

// Supabase配置
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key'

// 创建Supabase客户端
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// 数据库表结构示例
export const TABLES = {
  INVESTORS: 'investors',
  PORTFOLIOS: 'portfolios',
  AI_STRATEGIES: 'ai_strategies',
  RWA_ASSETS: 'rwa_assets'
}

// API函数示例
export const supabaseAPI = {
  // 获取投资者数据
  async getInvestorData(investorId) {
    const { data, error } = await supabase
      .from(TABLES.INVESTORS)
      .select('*')
      .eq('id', investorId)
      .single()
    
    if (error) throw error
    return data
  },

  // 获取投资组合收益数据
  async getPortfolioReturns(portfolioId, startDate, endDate) {
    const { data, error } = await supabase
      .from(TABLES.PORTFOLIOS)
      .select('returns_data')
      .eq('id', portfolioId)
      .gte('date', startDate)
      .lte('date', endDate)
      .order('date', { ascending: true })
    
    if (error) throw error
    return data
  },

  // 获取AI策略列表
  async getAIStrategies() {
    const { data, error } = await supabase
      .from(TABLES.AI_STRATEGIES)
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data
  },

  // 获取RWA资产数据
  async getRWAAssets() {
    const { data, error } = await supabase
      .from(TABLES.RWA_ASSETS)
      .select('*')
      .order('market_cap', { ascending: false })
    
    if (error) throw error
    return data
  },

  // 实时订阅数据变化
  subscribeToChanges(table, callback) {
    return supabase
      .channel('public:' + table)
      .on('postgres_changes', 
        { event: '*', schema: 'public', table },
        callback
      )
      .subscribe()
  }
}

export default supabase