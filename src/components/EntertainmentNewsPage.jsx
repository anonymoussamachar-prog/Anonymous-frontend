import React, { useEffect, useState } from 'react';
import { Container, Box, Typography, CircularProgress, Divider } from '@mui/material';

const EntertainmentNewsPage = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  // Use API image only, fallback to placeholder if missing
  const getImage = (item) => item?.imageUrl || "https://via.placeholder.com/800x450?text=No+Image";

  useEffect(() => {
    fetch('http://localhost:4040/api/news/category/ENTERTAINMENT')
      .then(res => res.json())
      .then(data => {
        setNews(data || []);
        setLoading(false);
      })
      .catch(err => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <Box className="flex justify-center items-center h-screen">
        <CircularProgress sx={{ color: '#c00' }} />
      </Box>
    );

  if (!news.length)
    return <Typography className="text-center mt-20 text-slate-700">No entertainment news available</Typography>;

  // Separate featured, sidebar, and remaining
  const featuredArticle = news[0];
  const sideStories = news.slice(1, 4);
  const gridStories = news.slice(4);

  return (
    <Box className="bg-white min-h-screen pb-20 font-sans text-[#121212]">
      
      {/* CATEGORY BANNER */}
      <Box className="bg-[#121212] text-white py-12 mb-10">
        <Container maxWidth="lg">
          <Typography variant="h2" className="font-black uppercase tracking-tighter">
            Entertainment <span className="text-[#c00]">.</span>
          </Typography>
          <Typography className="text-slate-400 max-w-2xl mt-2">
            The latest from Hollywood, Tollywood, Streaming, and Global Pop Culture.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg">
        {/* FEATURED ARTICLE */}
        {featuredArticle && (
          <Box className="group cursor-pointer mb-16">
            <div className="overflow-hidden rounded-sm mb-6 bg-slate-100 aspect-video">
              <img 
                src={getImage(featuredArticle)} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                alt={featuredArticle.title}
              />
            </div>
            <Typography variant="h3" className="font-black leading-tight mb-4 group-hover:text-[#c00] transition-colors">
              {featuredArticle.title}
            </Typography>
            <Typography className="text-slate-600 text-lg leading-relaxed mb-4">
              {featuredArticle.description}
            </Typography>
            <Typography className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              {featuredArticle.authorName || 'Entertainment Desk'} • FEB 05, 2026
            </Typography>
            <Divider className="my-10" />
          </Box>
        )}

        {/* SIDEBAR: TRENDING STORIES */}
        <Box className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-4 lg:col-start-9">
            <Typography className="font-black text-sm border-b-4 border-[#c00] inline-block mb-6 uppercase">
              Now Trending
            </Typography>
            {sideStories.map((item) => (
              <div key={item.id} className="flex gap-4 mb-8 group cursor-pointer border-b border-slate-50 pb-4">
                <div className="flex-1">
                  <Typography className="font-bold leading-tight group-hover:text-[#c00] text-sm line-clamp-2">
                    {item.title}
                  </Typography>
                  <Typography className="text-[9px] text-slate-400 mt-2 uppercase font-bold">
                    15M AGO
                  </Typography>
                </div>
                <div className="w-20 h-20 shrink-0 overflow-hidden rounded-sm bg-slate-100">
                  <img src={getImage(item)} className="w-full h-full object-cover" alt="thumb" />
                </div>
              </div>
            ))}
          </div>
        </Box>

        {/* BOTTOM GRID: MORE ENTERTAINMENT NEWS */}
        <Typography variant="h5" className="font-black mb-8 uppercase tracking-tighter">
          More from the Scene
        </Typography>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {gridStories.map((item) => (
            <div key={item.id} className="flex flex-col group cursor-pointer">
              <div className="h-40 w-full overflow-hidden rounded-sm mb-3 bg-slate-100">
                <img 
                  src={getImage(item)} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-all" 
                  alt={item.title}
                />
              </div>
              <Typography className="font-bold text-sm leading-snug group-hover:text-[#c00] line-clamp-2">
                {item.title}
              </Typography>
              <Typography className="text-[9px] text-slate-400 mt-2 uppercase font-bold">
                {item.authorName || 'Staff'}
              </Typography>
            </div>
          ))}
        </div>
      </Container>
    </Box>
  );
};

export default EntertainmentNewsPage;
