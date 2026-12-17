import React, { useEffect, useState } from 'react';
import './Player.css';
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom';

const Player = () => {

  // URL-la irunthu movie id edukkurom: /player/:id
  const { id } = useParams();
  const navigate = useNavigate();

  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    type: ""
  });

  const options = {
    method: 'GET',
    headers: {accept: 'application/json', Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`}
  };

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => {
        // YouTube Trailer irunthaa athu, illainaa mudhal video
        const videos = res.results || [];
        const trailer = videos.find(v => v.site === "YouTube" && v.type === "Trailer") || videos[0];
        if (trailer) setApiData(trailer);
      })
      .catch(err => console.error(err));
  }, [id])

  return (
    <div className='player'>      <img src={back_arrow_icon} alt="" onClick={() => navigate(-1)} />
      {apiData.key
        ? <iframe width='90%' height='90%' src={`https://www.youtube.com/embed/${apiData.key}`} title='trailer' frameBorder='0' allowFullScreen></iframe>
        : <div className="player-empty">Trailer loading... (illainaa intha movie-ku video illa)</div>
      }
      <div className="player-info">
        <p>{apiData.published_at.slice(0, 10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  )
}

export default Player;
