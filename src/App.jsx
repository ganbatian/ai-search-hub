import React, { useState } from 'react'
import { Search, Globe, Zap, TrendingUp, Star, ExternalLink, Copy, Check, Mic } from 'lucide-react'

const searchEngines = [
  { name: 'Perplexity', url: 'https://perplexity.ai', desc: 'AI原生答案引擎', hot: true, icon: '🔮' },
  { name: '秘塔AI搜索', url: 'https://metaso.cn', desc: '中文AI搜索引擎', hot: true, icon: '🔍' },
  { name: 'Kimi', url: 'https://kimi.moonshot.cn', desc: '长文本AI助手', hot: true, icon: '🌙' },
  { name: '夸克AI', url: 'https://quark.cn', desc: '智能搜索助手', hot: false, icon: '🚀' },
  { name: '360AI搜索', url: 'https://ai.so.com', desc: '360智能搜索', hot: false, icon: '🔒' },
  { name: '天工AI搜索', url: 'https://tiangong.cn', desc: '昆仑万维AI搜索', hot: false, icon: '⚡' },
  { name: '百小度', url: 'https://dushou.cn', desc: '百度AI搜索', hot: false, icon: '🦋' },
  { name: 'Metaphor', url: 'https://metaphor.ad', desc: 'AI驱动的网络搜索', hot: false, icon: '✨' },
]

const trendingSearches = [
  { text: '2026年AI最新发展趋势', heat: 98 },
  { text: '如何用AI提升工作效率', heat: 95 },
  { text: 'GPT-5最新功能解析', heat: 92 },
  { text: 'AI编程工具对比测评', heat: 89 },
  { text: '国内AI大模型最新动态', heat: 87 },
  { text: 'AI视频生成工具推荐', heat: 85 },
]

function App() {
  const [query, setQuery] = useState('')
  const [copied, setCopied] = useState('')

  const handleSearch = (engineUrl) => {
    if (!query.trim()) {
      window.open(engineUrl, '_blank')
    } else {
      window.open(`${engineUrl}?q=${encodeURIComponent(query)}`, '_blank')
    }
  }

  const handleTrendingClick = (text) => {
    setQuery(text)
    // Open Perplexity by default
    window.open(`https://perplexity.ai?q=${encodeURIComponent(text)}`, '_blank')
  }

  const copyLink = (url) => {
    navigator.clipboard.writeText(url)
    setCopied(url)
    setTimeout(() => setCopied(''), 2000)
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-gray-900/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center">
              <Search className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl font-bold">AI Search Hub</h1>
              <p className="text-sm text-white/50">AI 搜索引擎聚合</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Hero */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            一个入口，搜索全网
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            聚合多个AI搜索引擎，一键切换，轻松找到最精准的答案
          </p>
        </div>

        {/* Search Box */}
        <div className="mb-12">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-white/40" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch('https://perplexity.ai')}
              placeholder="输入搜索内容，按回车跳转..."
              className="w-full pl-14 pr-24 py-4 bg-white/5 border border-white/10 rounded-2xl text-lg outline-none focus:border-cyan-500 transition-colors"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
              <Mic className="w-5 h-5 text-white/40" />
            </button>
          </div>
        </div>

        {/* Search Engines Grid */}
        <div className="mb-12">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <Globe className="w-5 h-5 text-cyan-400" />
            AI 搜索引擎
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {searchEngines.map((engine, i) => (
              <div key={i} className="group relative">
                <button
                  onClick={() => handleSearch(engine.url)}
                  className="w-full bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-5 text-left transition-all hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl">{engine.icon}</span>
                    {engine.hot && (
                      <span className="flex items-center gap-1 text-xs text-cyan-400">
                        <Star className="w-3 h-3 fill-current" />
                        热门
                      </span>
                    )}
                  </div>
                  <h4 className="font-semibold mb-1 group-hover:text-cyan-400 transition-colors">{engine.name}</h4>
                  <p className="text-sm text-white/50">{engine.desc}</p>
                </button>
                <button
                  onClick={() => copyLink(engine.url)}
                  className="absolute top-2 right-2 p-1.5 bg-white/5 hover:bg-white/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  title="复制链接"
                >
                  {copied === engine.url ? (
                    <Check className="w-3 h-3 text-green-400" />
                  ) : (
                    <Copy className="w-3 h-3 text-white/40" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Trending Searches */}
        <div>
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-orange-400" />
            热门搜索
          </h3>
          <div className="flex flex-wrap gap-2">
            {trendingSearches.map((item, i) => (
              <button
                key={i}
                onClick={() => handleTrendingClick(item.text)}
                className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm transition-all hover:-translate-y-0.5"
              >
                <span className="text-orange-400 font-bold">{i + 1}</span>
                <span>{item.text}</span>
                <span className="text-white/30">{item.heat}%</span>
              </button>
            ))}
          </div>
        </div>

        {/* Quick Search */}
        <div className="mt-12 text-center">
          <p className="text-white/30 text-sm mb-4">直接搜索</p>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              onClick={() => handleSearch('https://perplexity.ai')}
              className="px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 rounded-xl text-sm transition-colors"
            >
              Perplexity
            </button>
            <button
              onClick={() => handleSearch('https://metaso.cn')}
              className="px-4 py-2 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 rounded-xl text-sm transition-colors"
            >
              秘塔AI
            </button>
            <button
              onClick={() => handleSearch('https://kimi.moonshot.cn')}
              className="px-4 py-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-xl text-sm transition-colors"
            >
              Kimi
            </button>
          </div>
        </div>
      </div>

      <footer className="border-t border-white/10 py-6 mt-12">
        <div className="text-center text-white/30 text-sm">
          已收录 {searchEngines.length} 款 AI 搜索引擎 · 持续更新中
        </div>
      </footer>
    </div>
  )
}

export default App
