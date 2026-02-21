import React from 'react'

function TestApp() {
  return (
    <div className="min-h-screen bg-blue-500 flex items-center justify-center">
      <div className="text-center text-white">
        <h1 className="text-4xl font-bold mb-4">ClassTrack Test</h1>
        <p className="text-xl">If you can see this, React is working!</p>
        <div className="mt-8">
          <button className="bg-white text-blue-500 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100">
            Test Button
          </button>
        </div>
      </div>
    </div>
  )
}

export default TestApp


