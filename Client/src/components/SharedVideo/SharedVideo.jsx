import { Outlet } from 'react-router-dom'
import AppleYouTubeVideos from '../YouTube/AppleYouTubeVideos'
import YouTubeVideos from '../YouTube/YouTubeVideos'

export default function SharedVideo() {
  return (
    <>
        <Outlet />
        <YouTubeVideos/>
        <AppleYouTubeVideos/>
    </>
  )
}
