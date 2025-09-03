"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, FileText, Sparkles, AlertCircle } from "lucide-react"

export default function SomaliNewsSummarizer() {
  const [newsText, setNewsText] = useState("")
  const [summary, setSummary] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSummarize = async () => {
    if (!newsText.trim()) return

    setIsLoading(true)
    setError("")
    setSummary("")

    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: newsText }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to summarize")
      }

      setSummary(data.summary)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const clearAll = () => {
    setNewsText("")
    setSummary("")
    setError("")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy via-blue-900 to-blue-800">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <h1 className="text-5xl font-serif font-extrabold text-white drop-shadow">Somali News Summarizer</h1>
          </div>
          <p className="text-light-blue text-xl font-medium">
            AI-powered tool to quickly summarize news articles into Somali
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Input Section */}
          <Card className="bg-black/80 border-none shadow-xl rounded-2xl">
            <CardHeader>
              <CardTitle className="text-white font-serif text-xl flex items-center gap-2">
                <FileText className="h-5 w-5 text-light-blue" />
                Paste News Article
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Paste your news article here (any language)..."
                value={newsText}
                onChange={(e) => setNewsText(e.target.value)}
                className="min-h-[300px] bg-gray-900 border-gray-600 text-white placeholder:text-gray-400 focus:border-light-blue focus:ring-light-blue resize-none"
              />

              <div className="flex gap-3">
                <Button
                  onClick={handleSummarize}
                  disabled={!newsText.trim() || isLoading}
                  className="flex-1 bg-navy-dark hover:bg-blue-600 text-white font-medium py-3 text-lg"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Summarizing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-5 w-5" />
                      Summarize to Somali
                    </>
                  )}
                </Button>

                <Button
                  onClick={clearAll}
                  variant="outline"
                  className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white bg-transparent"
                >
                  Clear
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Summary Section */}
          <Card className="bg-black/80 border-none shadow-xl rounded-2xl">
            <CardHeader>
              <CardTitle className="text-white font-serif text-xl flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-light-blue" />
                Somali Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              {error ? (
                <div className="bg-red-900/20 border border-red-700 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-red-400">
                    <AlertCircle className="h-5 w-5" />
                    <p className="font-medium">Error</p>
                  </div>
                  <p className="text-red-300 mt-2">{error}</p>
                </div>
              ) : summary ? (
                <div className="bg-gray-900 rounded-lg p-4 border border-gray-600">
                  <p className="text-white leading-relaxed whitespace-pre-line">{summary}</p>
                </div>
              ) : (
                <div className="bg-gray-900 rounded-lg p-8 border border-gray-600 text-center">
                  <FileText className="h-12 w-12 text-gray-500 mx-auto mb-4" />
                  <p className="text-gray-400 text-lg">Your Somali summary will appear here</p>
                  <p className="text-gray-500 text-sm mt-2">
                    Paste any news article and click "Summarize to Somali" to get started
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

      
      </div>
    </div>
  )
}
