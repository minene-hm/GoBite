import React, { useRef, useEffect } from 'react';
import './VideoBanner.css';
import video1 from '../../assets/video-oven-bake.mp4';
import video2 from '../../assets/video-dough-spin.mp4';
import video3 from '../../assets/video-slicing-steam.mp4';

const VideoBanner = () => {
  const videoRefs = [useRef(), useRef(), useRef()];

  useEffect(() => {
    videoRefs.forEach((ref) => {
      if (ref.current) {
        ref.current.playbackRate = 2.5;
      }
    });
  }, []);

  return (
    <section className="video-banner">
      <div className="video-grid">
        <div className="video-slot">
          <video
            ref={videoRefs[0]}
            src={video1}
            autoPlay
            loop
            muted
            playsInline
            className="video-element"
            
          />
        </div>
        <div className="video-slot">
          <video
            ref={videoRefs[1]}
            src={video2}
            autoPlay
            loop
            muted
            playsInline
            className="video-element"
           
          />
        </div>
        <div className="video-slot">
          <video
            ref={videoRefs[2]}
            src={video3}
            autoPlay
            loop
            muted
            playsInline
            className="video-element"
          />
        </div>
      </div>
    </section>
  );
};

export default VideoBanner;