import { use, useState } from 'react'
import './style.css'

const MusicLog = () => {
    const [isVisible, setIsVisible] = useState(false)
    return <div className='music'>
        <button onClick={() => setIsVisible(true)} className="music_btn">show the 'Hotel in Minsk'</button>
        {isVisible && <iframe data-testid="embed-iframe"  src="https://open.spotify.com/embed/track/127zmcX6KMfXLPJXwdU1Bv?utm_source=generator" frameBorder="0" allowFullScreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>}
    </div>
}
export default MusicLog