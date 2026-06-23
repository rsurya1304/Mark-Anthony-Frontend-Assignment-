import axios from 'axios'

const apiKey = import.meta.env.VITE_OMDB_API_KEY

const searchTerms = {
  Action: 'mission',
  Comedy: 'comedy',
  Drama: 'drama',
  Music: 'music',
  Sports: 'sports',
  Thriller: 'thriller',
  Fantasy: 'fantasy',
  Romance: 'romance',
}

const fallbackPoster =
  'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=900&q=80'

export const fallbackMovies = {
  Action: [
    {
      imdbID: 'fallback-action-1',
      title: 'Velocity Run',
      year: '2025',
      poster:
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
      rating: '8.1',
      runtime: '128 min',
      genre: 'Action, Adventure',
      cast: 'Ari Khan, Lena Morris, Dev Hale',
      plot: 'A rescue pilot crosses a locked-down city to stop a weapons convoy before sunrise.',
    },
    {
      imdbID: 'fallback-action-2',
      title: 'Blackline Protocol',
      year: '2024',
      poster:
        'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80',
      rating: '7.7',
      runtime: '116 min',
      genre: 'Action, Crime',
      cast: 'Mira Stone, Noel Price, Karthik Rao',
      plot: 'An analyst turns field agent after a silent cyberattack freezes a capital city.',
    },
    {
      imdbID: 'fallback-action-3',
      title: 'Steel Harbor',
      year: '2023',
      poster:
        'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=900&q=80',
      rating: '7.4',
      runtime: '121 min',
      genre: 'Action, Thriller',
      cast: 'Jae Morgan, Priya Nair, Caleb Fox',
      plot: 'A dockworker and a detective uncover a smuggling ring hidden inside a naval yard.',
    },
  ],
  Comedy: [
    {
      imdbID: 'fallback-comedy-1',
      title: 'Office Encore',
      year: '2025',
      poster:
        'https://images.unsplash.com/photo-1527224857830-43a7acc85260?auto=format&fit=crop&w=900&q=80',
      rating: '7.2',
      runtime: '101 min',
      genre: 'Comedy',
      cast: 'Sam Weaver, Nia Brooks, Milo Fernandes',
      plot: 'A remote team accidentally signs up for a corporate talent show with a massive prize.',
    },
    {
      imdbID: 'fallback-comedy-2',
      title: 'The Backup Groom',
      year: '2024',
      poster:
        'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=900&q=80',
      rating: '6.9',
      runtime: '96 min',
      genre: 'Comedy, Romance',
      cast: 'Ira Shah, Ben Miles, Alisha Gray',
      plot: 'A meticulous wedding planner becomes the accidental stand-in for a runaway groom.',
    },
    {
      imdbID: 'fallback-comedy-3',
      title: 'Late Fee',
      year: '2023',
      poster:
        'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80',
      rating: '7.0',
      runtime: '92 min',
      genre: 'Comedy',
      cast: 'Dylan Roy, Hana Patel, Peter Kim',
      plot: 'Two friends chase a missing library book through one chaotic festival weekend.',
    },
  ],
  Drama: [
    {
      imdbID: 'fallback-drama-1',
      title: 'After the Rain',
      year: '2025',
      poster:
        'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80',
      rating: '8.3',
      runtime: '134 min',
      genre: 'Drama',
      cast: 'Nora Ellis, Vikram Sen, Jules Park',
      plot: 'A pianist returns home and rebuilds a family bond through an unfinished composition.',
    },
    {
      imdbID: 'fallback-drama-2',
      title: 'Letters from Window 9',
      year: '2024',
      poster:
        'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80',
      rating: '7.8',
      runtime: '119 min',
      genre: 'Drama',
      cast: 'Rhea Woods, Omar Lane, Chen Li',
      plot: 'Neighbors in an old apartment building connect through anonymous notes during a blackout.',
    },
    {
      imdbID: 'fallback-drama-3',
      title: 'North Platform',
      year: '2022',
      poster:
        'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=80',
      rating: '7.6',
      runtime: '110 min',
      genre: 'Drama',
      cast: 'Evan Cole, Megha Das, Sophie Bell',
      plot: 'A delayed train changes the course of four strangers making impossible decisions.',
    },
  ],
  Music: [
    {
      imdbID: 'fallback-music-1',
      title: 'Neon Raga',
      year: '2025',
      poster:
        'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=80',
      rating: '8.0',
      runtime: '123 min',
      genre: 'Music, Drama',
      cast: 'Anya Rao, Felix Young, Tara Mehta',
      plot: 'A classical singer and an electronic producer clash their way into a breakthrough album.',
    },
    {
      imdbID: 'fallback-music-2',
      title: 'Backstage Static',
      year: '2024',
      poster:
        'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=900&q=80',
      rating: '7.5',
      runtime: '104 min',
      genre: 'Music',
      cast: 'Kai Rivers, Mina Holt, Zoya Malik',
      plot: 'A tour manager tries to save a band from imploding before their biggest show.',
    },
    {
      imdbID: 'fallback-music-3',
      title: 'Cassette City',
      year: '2023',
      poster:
        'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=900&q=80',
      rating: '7.1',
      runtime: '98 min',
      genre: 'Music, Comedy',
      cast: 'Leo Jain, Ruby Quinn, Marco Silva',
      plot: 'A broke record shop owner turns lost mixtapes into a neighborhood radio sensation.',
    },
  ],
  Sports: [
    {
      imdbID: 'fallback-sports-1',
      title: 'Final Whistle',
      year: '2025',
      poster:
        'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=80',
      rating: '7.8',
      runtime: '112 min',
      genre: 'Sports, Drama',
      cast: 'Marcus Lee, Sana Kapoor, Diego Cruz',
      plot: 'A retired coach builds an underdog team from players everyone else gave up on.',
    },
    {
      imdbID: 'fallback-sports-2',
      title: 'Court Five',
      year: '2024',
      poster:
        'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80',
      rating: '7.3',
      runtime: '107 min',
      genre: 'Sports',
      cast: 'Tessa Reed, Ishan Gill, Blake Ford',
      plot: 'A streetball champion gets one last shot at the professional league.',
    },
    {
      imdbID: 'fallback-sports-3',
      title: 'The Split Second',
      year: '2023',
      poster:
        'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=80',
      rating: '7.0',
      runtime: '103 min',
      genre: 'Sports, Biography',
      cast: 'Noah Singh, Alina Price, Ro Park',
      plot: 'A sprinter rebuilds confidence after losing a national title by one hundredth of a second.',
    },
  ],
  Thriller: [
    {
      imdbID: 'fallback-thriller-1',
      title: 'The Signal Room',
      year: '2025',
      poster:
        'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?auto=format&fit=crop&w=900&q=80',
      rating: '8.2',
      runtime: '118 min',
      genre: 'Thriller, Mystery',
      cast: 'Ella Frost, Naveen Shah, Victor Ames',
      plot: 'A radio operator hears a distress call that appears to come from tomorrow.',
    },
    {
      imdbID: 'fallback-thriller-2',
      title: 'Glass Exit',
      year: '2024',
      poster:
        'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=80',
      rating: '7.6',
      runtime: '109 min',
      genre: 'Thriller',
      cast: 'Ivy Moore, Rehan Das, Clara Voss',
      plot: 'A witness protection identity begins unraveling when every exit is watched.',
    },
    {
      imdbID: 'fallback-thriller-3',
      title: 'Silent Ledger',
      year: '2023',
      poster:
        'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=900&q=80',
      rating: '7.4',
      runtime: '114 min',
      genre: 'Thriller, Crime',
      cast: 'Dana Noel, Amir West, Priya Shah',
      plot: 'A forensic accountant follows a hidden transaction into a corporate conspiracy.',
    },
  ],
  Fantasy: [
    {
      imdbID: 'fallback-fantasy-1',
      title: 'Moon Orchard',
      year: '2025',
      poster:
        'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80',
      rating: '7.9',
      runtime: '126 min',
      genre: 'Fantasy, Adventure',
      cast: 'Lina Chen, Mateo Gray, Arjun Bose',
      plot: 'A cartographer discovers a forest that redraws itself under every full moon.',
    },
    {
      imdbID: 'fallback-fantasy-2',
      title: 'The Seventh Door',
      year: '2024',
      poster:
        'https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=900&q=80',
      rating: '7.5',
      runtime: '117 min',
      genre: 'Fantasy',
      cast: 'Mara Finn, Yusuf Khan, Elena Vale',
      plot: 'A museum guard unlocks a portal hidden behind paintings that keep changing.',
    },
    {
      imdbID: 'fallback-fantasy-3',
      title: 'Starfall Bakery',
      year: '2023',
      poster:
        'https://images.unsplash.com/photo-1518562180175-34a163b1a9a9?auto=format&fit=crop&w=900&q=80',
      rating: '7.2',
      runtime: '100 min',
      genre: 'Fantasy, Family',
      cast: 'Pia Stone, Jonas Lee, Farah Ali',
      plot: 'A baker finds that her midnight recipes can alter tiny pieces of fate.',
    },
  ],
  Romance: [
    {
      imdbID: 'fallback-romance-1',
      title: 'June in Lisbon',
      year: '2025',
      poster:
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
      rating: '7.4',
      runtime: '105 min',
      genre: 'Romance, Drama',
      cast: 'Maya Ross, Andre Silva, Nikhil Rao',
      plot: 'Two architects competing for the same restoration project fall for the city and each other.',
    },
    {
      imdbID: 'fallback-romance-2',
      title: 'Postcards at Midnight',
      year: '2024',
      poster:
        'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=80',
      rating: '7.1',
      runtime: '99 min',
      genre: 'Romance',
      cast: 'Elena Park, Toby Miles, Sana Shah',
      plot: 'A travel writer and a stationer exchange anonymous postcards across one summer.',
    },
    {
      imdbID: 'fallback-romance-3',
      title: 'Two Seats Left',
      year: '2023',
      poster:
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80',
      rating: '6.9',
      runtime: '94 min',
      genre: 'Romance, Comedy',
      cast: 'Nolan Reed, Dia Kapoor, Mei Chen',
      plot: 'A booking mistake puts rival podcasters next to each other on a sold-out train.',
    },
  ],
}

export async function searchMoviesByCategory(category) {
  if (!apiKey) {
    return fallbackMovies[category] || []
  }

  try {
    const response = await axios.get('https://www.omdbapi.com/', {
      params: {
        s: searchTerms[category] || category,
        type: 'movie',
        apikey: apiKey,
      },
    })

    if (response.data.Response !== 'True') {
      return fallbackMovies[category] || []
    }

    return response.data.Search.slice(0, 6).map((movie) => ({
      imdbID: movie.imdbID,
      title: movie.Title,
      year: movie.Year,
      poster: movie.Poster !== 'N/A' ? movie.Poster : fallbackPoster,
      genre: category,
      fromOmdb: true,
    }))
  } catch {
    return fallbackMovies[category] || []
  }
}

export async function fetchMovieDetails(movie) {
  if (!apiKey || !movie.fromOmdb) {
    return movie
  }

  try {
    const response = await axios.get('https://www.omdbapi.com/', {
      params: {
        i: movie.imdbID,
        plot: 'full',
        apikey: apiKey,
      },
    })

    if (response.data.Response !== 'True') {
      return movie
    }

    return {
      imdbID: response.data.imdbID,
      title: response.data.Title,
      year: response.data.Year,
      poster: response.data.Poster !== 'N/A' ? response.data.Poster : movie.poster,
      rating: response.data.imdbRating,
      runtime: response.data.Runtime,
      genre: response.data.Genre,
      cast: response.data.Actors,
      plot: response.data.Plot,
    }
  } catch {
    return movie
  }
}
