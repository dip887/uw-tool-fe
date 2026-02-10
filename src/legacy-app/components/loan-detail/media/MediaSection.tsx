import { useState } from 'react';
import { Card, CardHeader, CardBody } from '../../common/Card';
import type { ExtendedLoanData } from '../../../data/mockData';
import {
  Newspaper,
  Globe,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  ExternalLink,
  Calendar,
  ThumbsUp,
  ThumbsDown,
  Minus,
  Filter,
  BarChart3,
  MessageSquare,
  Share2,
} from 'lucide-react';

interface MediaSectionProps {
  loan: ExtendedLoanData;
}

export default function MediaSection({ loan }: MediaSectionProps) {
  const [activeTab, setActiveTab] = useState<'news' | 'social'>('news');
  const [newsFilter, setNewsFilter] = useState<'all' | 'positive' | 'negative' | 'neutral'>('all');

  // Mock news articles data
  const newsArticles = [
    {
      id: '1',
      title: `${loan.companyName} Reports Strong Q3 Results, Revenue Up 18%`,
      source: 'Economic Times',
      date: '15 Jan 2024',
      sentiment: 'positive',
      category: 'Financial Performance',
      summary: 'The company reported exceptional quarterly results with revenue growth of 18% YoY driven by strong demand in domestic markets and new client acquisitions.',
      url: '#',
      relevance: 95,
    },
    {
      id: '2',
      title: `${loan.companyName} Expands Manufacturing Capacity with New Plant`,
      source: 'Business Standard',
      date: '10 Jan 2024',
      sentiment: 'positive',
      category: 'Expansion',
      summary: 'The company announced a Rs 50 crore investment in a new manufacturing facility in Gujarat, expected to increase production capacity by 40%.',
      url: '#',
      relevance: 90,
    },
    {
      id: '3',
      title: `Industry Faces Raw Material Price Pressure: Analysts`,
      source: 'Mint',
      date: '08 Jan 2024',
      sentiment: 'negative',
      category: 'Industry Risk',
      summary: 'Rising commodity prices and supply chain disruptions may impact margins for manufacturing companies in the sector over the next two quarters.',
      url: '#',
      relevance: 75,
    },
    {
      id: '4',
      title: `${loan.companyName} Wins Major Government Contract Worth Rs 25 Crore`,
      source: 'Financial Express',
      date: '05 Jan 2024',
      sentiment: 'positive',
      category: 'Business Development',
      summary: 'The company has been awarded a significant government contract for supply of industrial equipment, strengthening its order book visibility.',
      url: '#',
      relevance: 92,
    },
    {
      id: '5',
      title: `Credit Rating Agencies Maintain Stable Outlook for SME Sector`,
      source: 'Reuters',
      date: '02 Jan 2024',
      sentiment: 'neutral',
      category: 'Industry News',
      summary: 'Major rating agencies have maintained a stable outlook for the Indian SME sector despite global economic headwinds.',
      url: '#',
      relevance: 65,
    },
    {
      id: '6',
      title: `${loan.borrowerName} Featured in Forbes India 30 Under 30`,
      source: 'Forbes India',
      date: '28 Dec 2023',
      sentiment: 'positive',
      category: 'Leadership',
      summary: 'The company promoter has been recognized for entrepreneurial excellence and innovation in the manufacturing sector.',
      url: '#',
      relevance: 80,
    },
    {
      id: '7',
      title: `Labor Dispute at Competitor Factory Raises Industry Concerns`,
      source: 'Business Today',
      date: '20 Dec 2023',
      sentiment: 'neutral',
      category: 'Industry Risk',
      summary: 'A major labor dispute at a competitor facility highlights potential workforce management challenges in the sector.',
      url: '#',
      relevance: 55,
    },
    {
      id: '8',
      title: `RBI Signals Supportive Stance for MSME Lending`,
      source: 'Economic Times',
      date: '15 Dec 2023',
      sentiment: 'positive',
      category: 'Regulatory',
      summary: 'The central bank has indicated continued policy support for MSME sector lending, with potential rate benefits for priority sector loans.',
      url: '#',
      relevance: 70,
    },
  ];

  // Mock social media data
  const socialMediaData = {
    overallSentiment: 72, // 0-100 score
    mentionsLast30Days: 847,
    engagementRate: 4.2,
    platforms: [
      { name: 'LinkedIn', followers: 12500, sentiment: 78, posts: 24 },
      { name: 'Twitter/X', followers: 8200, sentiment: 65, posts: 45 },
      { name: 'Facebook', followers: 5600, sentiment: 71, posts: 18 },
      { name: 'Instagram', followers: 3400, sentiment: 80, posts: 12 },
    ],
    recentMentions: [
      {
        id: '1',
        platform: 'LinkedIn',
        author: 'Industry Expert',
        content: `Great to see ${loan.companyName} investing in sustainable manufacturing practices. A positive step for the industry.`,
        date: '2 days ago',
        sentiment: 'positive',
        engagement: { likes: 234, comments: 18, shares: 45 },
      },
      {
        id: '2',
        platform: 'Twitter/X',
        author: 'Market Analyst',
        content: `${loan.companyName} Q3 results beat expectations. Strong fundamentals and good management execution.`,
        date: '5 days ago',
        sentiment: 'positive',
        engagement: { likes: 156, comments: 12, shares: 34 },
      },
      {
        id: '3',
        platform: 'LinkedIn',
        author: 'Former Employee',
        content: `Had a great experience working with the team at ${loan.companyName}. Professional environment and growth opportunities.`,
        date: '1 week ago',
        sentiment: 'positive',
        engagement: { likes: 89, comments: 8, shares: 5 },
      },
      {
        id: '4',
        platform: 'Twitter/X',
        author: 'Customer Review',
        content: `Delivery delays from ${loan.companyName} this month. Hope they sort out their supply chain issues soon.`,
        date: '1 week ago',
        sentiment: 'negative',
        engagement: { likes: 12, comments: 5, shares: 2 },
      },
      {
        id: '5',
        platform: 'Facebook',
        author: 'Business Partner',
        content: `Another successful project completed with ${loan.companyName}. Reliable partner for industrial solutions.`,
        date: '2 weeks ago',
        sentiment: 'positive',
        engagement: { likes: 67, comments: 4, shares: 8 },
      },
    ],
    keyTopics: [
      { topic: 'Product Quality', mentions: 234, sentiment: 82 },
      { topic: 'Customer Service', mentions: 189, sentiment: 68 },
      { topic: 'Delivery', mentions: 156, sentiment: 55 },
      { topic: 'Innovation', mentions: 123, sentiment: 85 },
      { topic: 'Pricing', mentions: 98, sentiment: 62 },
    ],
  };

  // Filter news by sentiment
  const filteredNews = newsFilter === 'all'
    ? newsArticles
    : newsArticles.filter(n => n.sentiment === newsFilter);

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'negative': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const getSentimentBarColor = (score: number) => {
    if (score >= 70) return 'bg-emerald-500';
    if (score >= 50) return 'bg-amber-500';
    return 'bg-red-500';
  };

  // Calculate news sentiment summary
  const newsSentimentSummary = {
    positive: newsArticles.filter(n => n.sentiment === 'positive').length,
    negative: newsArticles.filter(n => n.sentiment === 'negative').length,
    neutral: newsArticles.filter(n => n.sentiment === 'neutral').length,
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Media Analytics</h1>
          <p className="text-sm text-slate-500 mt-1">
            News and social media analysis for {loan.companyName}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">Last updated: 2 hours ago</span>
        </div>
      </div>

      {/* Sentiment Overview Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <BarChart3 className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Overall Sentiment</p>
              <div className="flex items-center gap-2">
                <p className="text-xl font-semibold text-slate-900">{socialMediaData.overallSentiment}%</p>
                <span className="text-xs text-emerald-600 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-0.5" /> +5%
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-50 rounded-lg">
              <Newspaper className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">News Articles (30d)</p>
              <p className="text-xl font-semibold text-slate-900">{newsArticles.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-violet-50 rounded-lg">
              <MessageSquare className="w-5 h-5 text-violet-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Social Mentions (30d)</p>
              <p className="text-xl font-semibold text-slate-900">{socialMediaData.mentionsLast30Days.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-50 rounded-lg">
              <Share2 className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Engagement Rate</p>
              <p className="text-xl font-semibold text-slate-900">{socialMediaData.engagementRate}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* UW Risk Assessment from Media */}
      <Card>
        <CardHeader
          title="Media Risk Assessment"
          subtitle="AI-powered analysis of media sentiment for underwriting"
          action={<AlertTriangle className="w-5 h-5 text-amber-600" />}
        />
        <CardBody>
          <div className="grid grid-cols-3 gap-6">
            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                <h4 className="font-semibold text-emerald-800">Positive Indicators</h4>
              </div>
              <ul className="space-y-2 text-sm text-emerald-700">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 bg-emerald-500 rounded-full flex-shrink-0" />
                  Strong Q3 financial results with 18% revenue growth
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 bg-emerald-500 rounded-full flex-shrink-0" />
                  Expansion plans with Rs 50 Cr new facility investment
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 bg-emerald-500 rounded-full flex-shrink-0" />
                  Government contract win strengthens order book
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 bg-emerald-500 rounded-full flex-shrink-0" />
                  Positive leadership recognition (Forbes 30 Under 30)
                </li>
              </ul>
            </div>
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <h4 className="font-semibold text-amber-800">Watch Items</h4>
              </div>
              <ul className="space-y-2 text-sm text-amber-700">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 bg-amber-500 rounded-full flex-shrink-0" />
                  Industry facing raw material price pressure
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 bg-amber-500 rounded-full flex-shrink-0" />
                  Some customer complaints about delivery delays
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 bg-amber-500 rounded-full flex-shrink-0" />
                  Competitor labor disputes may affect sector
                </li>
              </ul>
            </div>
            <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="w-5 h-5 text-blue-600" />
                <h4 className="font-semibold text-blue-800">UW Recommendation</h4>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-blue-700">Media Risk Score</span>
                    <span className="font-semibold text-blue-800">Low Risk</span>
                  </div>
                  <div className="w-full h-2 bg-blue-200 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: '78%' }} />
                  </div>
                </div>
                <p className="text-sm text-blue-700">
                  Overall positive media sentiment with strong business fundamentals. Minor concerns around industry-wide margin pressure should be factored into stress testing.
                </p>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Tab Navigation */}
      <div className="flex items-center gap-4 border-b border-slate-200">
        <button
          onClick={() => setActiveTab('news')}
          className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
            activeTab === 'news'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          <Newspaper className="w-4 h-4" />
          <span className="font-medium">News Media</span>
        </button>
        <button
          onClick={() => setActiveTab('social')}
          className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
            activeTab === 'social'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-700'
          }`}
        >
          <Globe className="w-4 h-4" />
          <span className="font-medium">Social Media</span>
        </button>
      </div>

      {/* News Tab Content */}
      {activeTab === 'news' && (
        <div className="space-y-4">
          {/* News Sentiment Summary */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-slate-600">Positive News</span>
                <ThumbsUp className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="flex items-center gap-3">
                <p className="text-2xl font-bold text-emerald-600">{newsSentimentSummary.positive}</p>
                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full"
                    style={{ width: `${(newsSentimentSummary.positive / newsArticles.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-slate-600">Neutral News</span>
                <Minus className="w-4 h-4 text-slate-500" />
              </div>
              <div className="flex items-center gap-3">
                <p className="text-2xl font-bold text-slate-600">{newsSentimentSummary.neutral}</p>
                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-slate-400 rounded-full"
                    style={{ width: `${(newsSentimentSummary.neutral / newsArticles.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-slate-600">Negative News</span>
                <ThumbsDown className="w-4 h-4 text-red-600" />
              </div>
              <div className="flex items-center gap-3">
                <p className="text-2xl font-bold text-red-600">{newsSentimentSummary.negative}</p>
                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-red-500 rounded-full"
                    style={{ width: `${(newsSentimentSummary.negative / newsArticles.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* News Filter */}
          <Card>
            <div className="p-4 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-500">Filter by sentiment:</span>
                <div className="flex gap-2 ml-2">
                  {(['all', 'positive', 'neutral', 'negative'] as const).map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setNewsFilter(filter)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                        newsFilter === filter
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {filter.charAt(0).toUpperCase() + filter.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* News Articles List */}
            <div className="divide-y divide-slate-200">
              {filteredNews.map((article) => (
                <div key={article.id} className="p-4 hover:bg-slate-50 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${getSentimentColor(article.sentiment)}`}>
                          {article.sentiment}
                        </span>
                        <span className="text-xs text-slate-500">{article.category}</span>
                        <span className="text-xs text-slate-400">|</span>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {article.date}
                        </span>
                      </div>
                      <h4 className="font-medium text-slate-900 mb-1">{article.title}</h4>
                      <p className="text-sm text-slate-600 mb-2">{article.summary}</p>
                      <div className="flex items-center gap-4 text-xs">
                        <span className="text-slate-500">Source: {article.source}</span>
                        <span className="text-blue-600">Relevance: {article.relevance}%</span>
                      </div>
                    </div>
                    <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Social Media Tab Content */}
      {activeTab === 'social' && (
        <div className="space-y-4">
          {/* Platform Overview */}
          <div className="grid grid-cols-4 gap-4">
            {socialMediaData.platforms.map((platform) => (
              <div key={platform.name} className="bg-white rounded-xl border border-slate-200 p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-slate-900">{platform.name}</h4>
                  <Globe className="w-4 h-4 text-slate-400" />
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Followers</span>
                    <span className="font-medium text-slate-900">{platform.followers.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Posts (30d)</span>
                    <span className="font-medium text-slate-900">{platform.posts}</span>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-slate-500">Sentiment</span>
                      <span className="font-medium text-slate-900">{platform.sentiment}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${getSentimentBarColor(platform.sentiment)}`}
                        style={{ width: `${platform.sentiment}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Key Topics Analysis */}
          <Card>
            <CardHeader title="Topic Sentiment Analysis" subtitle="Key topics being discussed about the company" />
            <CardBody>
              <div className="grid grid-cols-5 gap-4">
                {socialMediaData.keyTopics.map((topic) => (
                  <div key={topic.topic} className="p-4 bg-slate-50 rounded-xl">
                    <h4 className="font-medium text-slate-900 mb-2">{topic.topic}</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500">Mentions</span>
                        <span className="font-medium">{topic.mentions}</span>
                      </div>
                      <div>
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-slate-500">Sentiment</span>
                          <span className={topic.sentiment >= 70 ? 'text-emerald-600' : topic.sentiment >= 50 ? 'text-amber-600' : 'text-red-600'}>
                            {topic.sentiment}%
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${getSentimentBarColor(topic.sentiment)}`}
                            style={{ width: `${topic.sentiment}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>

          {/* Recent Mentions */}
          <Card>
            <CardHeader title="Recent Social Mentions" subtitle="Latest mentions across social platforms" />
            <div className="divide-y divide-slate-200">
              {socialMediaData.recentMentions.map((mention) => (
                <div key={mention.id} className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-slate-100 rounded-lg">
                      <Globe className="w-5 h-5 text-slate-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-slate-900">{mention.author}</span>
                        <span className="text-xs text-slate-400">on {mention.platform}</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${getSentimentColor(mention.sentiment)}`}>
                          {mention.sentiment}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 mb-2">{mention.content}</p>
                      <div className="flex items-center gap-4 text-xs text-slate-500">
                        <span>{mention.date}</span>
                        <span className="flex items-center gap-1">
                          <ThumbsUp className="w-3 h-3" /> {mention.engagement.likes}
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageSquare className="w-3 h-3" /> {mention.engagement.comments}
                        </span>
                        <span className="flex items-center gap-1">
                          <Share2 className="w-3 h-3" /> {mention.engagement.shares}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
