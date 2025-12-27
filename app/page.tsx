'use client'

import { useState, useEffect } from 'react'
import { TrendingUp, Video, Calendar, Settings, RefreshCw, Play } from 'lucide-react'

interface ViralTopic {
  id: string
  topic: string
  score: number
  category: string
  timestamp: string
}

interface ScheduledVideo {
  id: string
  topic: string
  status: 'pending' | 'generating' | 'completed' | 'scheduled'
  scheduledDate: string
  prompt: string
}

export default function Home() {
  const [viralTopics, setViralTopics] = useState<ViralTopic[]>([])
  const [scheduledVideos, setScheduledVideos] = useState<ScheduledVideo[]>([])
  const [loading, setLoading] = useState(false)
  const [apiKey, setApiKey] = useState('')
  const [channelSettings, setChannelSettings] = useState({
    channelName: '',
    postingFrequency: 'daily',
    categories: ['tech', 'entertainment', 'lifestyle'],
  })

  const fetchViralTopics = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/viral-topics')
      const data = await response.json()
      setViralTopics(data.topics || [])
    } catch (error) {
      console.error('Error fetching topics:', error)
    }
    setLoading(false)
  }

  const generateVideo = async (topic: ViralTopic) => {
    const newVideo: ScheduledVideo = {
      id: Date.now().toString(),
      topic: topic.topic,
      status: 'generating',
      scheduledDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      prompt: `Create an engaging video about: ${topic.topic}`,
    }
    setScheduledVideos([newVideo, ...scheduledVideos])

    try {
      const response = await fetch('/api/generate-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: topic.topic, apiKey }),
      })
      const data = await response.json()

      setScheduledVideos(prev =>
        prev.map(v =>
          v.id === newVideo.id
            ? { ...v, status: 'completed' as const }
            : v
        )
      )
    } catch (error) {
      console.error('Error generating video:', error)
      setScheduledVideos(prev =>
        prev.map(v =>
          v.id === newVideo.id
            ? { ...v, status: 'pending' as const }
            : v
        )
      )
    }
  }

  const scheduleAutomation = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/schedule-automation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          frequency: channelSettings.postingFrequency,
          categories: channelSettings.categories,
          apiKey,
        }),
      })
      const data = await response.json()
      alert('Automation scheduled successfully!')
    } catch (error) {
      console.error('Error scheduling automation:', error)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchViralTopics()
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-black text-white p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
            Sora Channel Automation Agent
          </h1>
          <p className="text-xl text-gray-300">
            Automate your content with AI-powered viral topic discovery
          </p>
        </header>

        {/* Settings Section */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-8">
          <div className="flex items-center mb-4">
            <Settings className="mr-3" />
            <h2 className="text-2xl font-semibold">Channel Settings</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-2">Channel Name</label>
              <input
                type="text"
                value={channelSettings.channelName}
                onChange={(e) =>
                  setChannelSettings({ ...channelSettings, channelName: e.target.value })
                }
                className="w-full px-4 py-2 rounded-lg bg-white/20 border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="My Sora Channel"
              />
            </div>
            <div>
              <label className="block text-sm mb-2">OpenAI API Key (for Sora)</label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-white/20 border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="sk-..."
              />
            </div>
            <div>
              <label className="block text-sm mb-2">Posting Frequency</label>
              <select
                value={channelSettings.postingFrequency}
                onChange={(e) =>
                  setChannelSettings({ ...channelSettings, postingFrequency: e.target.value })
                }
                className="w-full px-4 py-2 rounded-lg bg-white/20 border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="daily">Daily</option>
                <option value="twice-daily">Twice Daily</option>
                <option value="weekly">Weekly</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={scheduleAutomation}
                disabled={loading || !apiKey}
                className="w-full px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                <Play className="mr-2" size={20} />
                Start Automation
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Viral Topics Section */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <TrendingUp className="mr-3" />
                <h2 className="text-2xl font-semibold">Viral Topics</h2>
              </div>
              <button
                onClick={fetchViralTopics}
                disabled={loading}
                className="px-4 py-2 bg-purple-500/30 rounded-lg hover:bg-purple-500/50 transition disabled:opacity-50"
              >
                <RefreshCw className={loading ? 'animate-spin' : ''} size={20} />
              </button>
            </div>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {viralTopics.length === 0 && !loading && (
                <p className="text-gray-400 text-center py-8">
                  Click refresh to discover viral topics
                </p>
              )}
              {loading && (
                <div className="text-center py-8">
                  <RefreshCw className="animate-spin mx-auto mb-2" size={32} />
                  <p className="text-gray-400">Discovering trending topics...</p>
                </div>
              )}
              {viralTopics.map((topic) => (
                <div
                  key={topic.id}
                  className="bg-white/10 rounded-lg p-4 hover:bg-white/20 transition"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">{topic.topic}</h3>
                      <div className="flex items-center text-sm text-gray-300 space-x-3">
                        <span className="bg-purple-500/30 px-2 py-1 rounded">
                          {topic.category}
                        </span>
                        <span>Score: {topic.score}/100</span>
                      </div>
                    </div>
                    <button
                      onClick={() => generateVideo(topic)}
                      className="ml-4 px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg font-semibold hover:from-green-600 hover:to-blue-600 transition flex items-center"
                    >
                      <Video className="mr-1" size={16} />
                      Generate
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Scheduled Videos Section */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
            <div className="flex items-center mb-6">
              <Calendar className="mr-3" />
              <h2 className="text-2xl font-semibold">Scheduled Videos</h2>
            </div>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {scheduledVideos.length === 0 && (
                <p className="text-gray-400 text-center py-8">
                  No videos scheduled yet. Generate from viral topics!
                </p>
              )}
              {scheduledVideos.map((video) => (
                <div
                  key={video.id}
                  className="bg-white/10 rounded-lg p-4 hover:bg-white/20 transition"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold flex-1">{video.topic}</h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        video.status === 'completed'
                          ? 'bg-green-500/30'
                          : video.status === 'generating'
                          ? 'bg-yellow-500/30'
                          : 'bg-blue-500/30'
                      }`}
                    >
                      {video.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-300 mb-2">{video.prompt}</p>
                  <p className="text-xs text-gray-400">
                    Scheduled: {new Date(video.scheduledDate).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-purple-500/20 to-purple-700/20 backdrop-blur-lg rounded-2xl p-6 text-center">
            <p className="text-3xl font-bold mb-2">{viralTopics.length}</p>
            <p className="text-gray-300">Viral Topics Found</p>
          </div>
          <div className="bg-gradient-to-br from-blue-500/20 to-blue-700/20 backdrop-blur-lg rounded-2xl p-6 text-center">
            <p className="text-3xl font-bold mb-2">{scheduledVideos.length}</p>
            <p className="text-gray-300">Videos in Queue</p>
          </div>
          <div className="bg-gradient-to-br from-green-500/20 to-green-700/20 backdrop-blur-lg rounded-2xl p-6 text-center">
            <p className="text-3xl font-bold mb-2">
              {scheduledVideos.filter((v) => v.status === 'completed').length}
            </p>
            <p className="text-gray-300">Videos Generated</p>
          </div>
        </div>
      </div>
    </main>
  )
}
