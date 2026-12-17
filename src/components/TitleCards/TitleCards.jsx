import React, { useEffect, useRef, useState } from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Cards_data'
import { Link } from 'react-router-dom'

const IMAGE_URL = 'https://image.tmdb.org/t/p/w500';


const TitleCards = ({ title, category }) => {


    const [apiData, setApiData] = useState([]);
    const cardsRef = useRef();
    // TMDB "API Read Access Token" - .env.local file-la irunthu varum
    const options = {
      method: 'GET',
      headers: {accept: 'application/json', Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`}
    };


    // Mouse wheel scroll-a left/right scroll-aa maathurom
    const handleWheel = (event) => {
        event.preventDefault();
        cardsRef.current.scrollLeft += event.deltaY;
    }

    useEffect(() => {
        const cards = cardsRef.current;
        cards.addEventListener('wheel', handleWheel, { passive: false });
        return () => cards.removeEventListener('wheel', handleWheel);
    }, [])

    useEffect(() => {
        // "trending" mattum vera URL, matha ellaam /movie/{category}
        const path = category === "trending" ? "trending/movie/week" : `movie/${category ? category : "now_playing"}`;

        fetch(`https://api.themoviedb.org/3/${path}?language=en-US&page=1`, options)
            .then(res => res.json())
            .then(res => setApiData(res.results || []))
            .catch(err => console.error(err));
    }, [category])

    // TMDB data vanthaa athai kaattum, illainaa local cards_data-va kaattum
    const movies = apiData.length > 0
        ? apiData.map(movie => ({ id: movie.id, image: IMAGE_URL + movie.backdrop_path, name: movie.original_title }))
        : cards_data;

    return (

        <div className='titleCards'>
            <h2>{title ? title : "Popular on Netflix"}</h2>
            <div className="card-list" ref={cardsRef}>
              {movies.map((card, index) => {
                // Card click panna /player/{movie id} page-ku pogum
                return <Link to={card.id ? `/player/${card.id}` : '#'} className="card" key={index}>
                <img src={card.image} alt="" />
                <p>{card.name}</p>

                </Link>

              })}

            </div>

        </div>
    )

}

export default TitleCards
