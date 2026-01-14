import Head from 'next/head'
import { useState, useEffect } from 'react'

export default function Home() {
  const [apiStatus, setApiStatus] = useState('Loading...')

  useEffect(() => {
    // Test the merged API
    fetch('/api')
      .then(res => res.json())
      .then(data => setApiStatus(data.message))
      .catch(() => setApiStatus('API connection failed'))
  }, [])

  return (
    <>
      <Head>
        <title>Assist Holdings Limited</title>
        <meta name="description" content="Professional real estate services and land share investments" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              Assist Holdings Limited
            </h1>
            <p className="text-xl mb-8 text-gray-300">
              Better To Be Trusted Than Famous
            </p>
            
            <div className="bg-gray-800 rounded-lg p-8 max-w-2xl mx-auto">
              <h2 className="text-2xl font-semibold mb-4">Full-Stack Application</h2>
              <p className="text-gray-300 mb-4">
                Frontend and Backend successfully merged into a single Next.js application.
              </p>
              
              <div className="bg-gray-700 rounded p-4 mb-6">
                <p className="text-sm text-gray-400">API Status:</p>
                <p className="text-green-400 font-mono">{apiStatus}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                <div className="bg-gray-700 rounded p-4">
                  <h3 className="font-semibold text-yellow-400">Frontend</h3>
                  <p className="text-sm text-gray-300">React/Next.js UI</p>
                </div>
                <div className="bg-gray-700 rounded p-4">
                  <h3 className="font-semibold text-blue-400">Backend</h3>
                  <p className="text-sm text-gray-300">API Routes</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a 
                href="https://github.com/iammaksudul/assist-holdings-fullstack"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
