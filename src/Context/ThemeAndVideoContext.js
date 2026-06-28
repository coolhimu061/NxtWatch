import React from 'react'

const ThemeAndVideoContext = React.createContext({
  isDarkTheme: false,
  savedVideos: [],
  addVideo: () => {},
})

export default ThemeAndVideoContext
