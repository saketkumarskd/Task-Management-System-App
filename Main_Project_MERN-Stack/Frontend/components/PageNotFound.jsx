import React from 'react'

const PageNotFound = () => {
  return (
    <>
      <div className="flex h-screen flex-col items-center justify-center space-y-4">
        <span className="text-6xl font-bold text-red-700">404</span>
        <div className="text-xl font-semibold text-red-900">
          Page Not Found
        </div>
      </div>
    </>
  )
}

export default PageNotFound
