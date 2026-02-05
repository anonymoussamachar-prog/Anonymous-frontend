import React, { useEffect, useState } from 'react';
import { Container, Box, Typography, CircularProgress, Chip } from '@mui/material';
import LiveTvIcon from '@mui/icons-material/LiveTv';
import MemoryIcon from '@mui/icons-material/Memory';

const Tech = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  // Use API image only, fallback to simple placeholder if missing
  const getImage = (item) => item?.imageUrl || "https://via.placeholder.com/800x450?text=No+Image";

  useEffect(() => {
    fetch('http://localhost:4040/api/news/category/TECH')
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
      <Box className="flex justify-center items-center h-[60vh]">
        <CircularProgress sx={{ color: '#c00' }} />
      </Box>
    );

  if (!news.length)
    return <Typography className="text-center mt-20 text-slate-700">No news available</Typography>;

  const heroItem = news[0];
  const archiveItems = news.slice(1);

  return (
    <Box className="bg-white min-h-screen font-sans text-[#121212]">

      {/* Section Ticker */}
      <Box className="bg-[#c00] text-white py-2 mb-8 shadow-sm">
        <Container maxWidth="lg" className="flex items-center">
          <Chip 
            icon={<LiveTvIcon style={{ color: 'white', fontSize: '14px' }} />} 
            label="TECH RADAR" 
            className="bg-black/20 text-white font-bold text-[10px] rounded-none mr-4"
          />
          <marquee className="text-sm font-bold tracking-tight">
            {news.map(n => n.title).join(" • ")}
          </marquee>
        </Container>
      </Box>

      <Container maxWidth="lg">
        {/* Hero Section */}
        <Box className="group cursor-pointer mb-16">
          <div className="relative overflow-hidden rounded-lg mb-6 bg-slate-100 aspect-video shadow-md">
            <img 
              src={getImage(heroItem)} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              alt="tech-hero"
            />
            <div className="absolute top-4 left-4">
              <span className="bg-[#c00] text-white text-[10px] font-black px-3 py-1 uppercase tracking-widest">
                Featured Signal
              </span>
            </div>
          </div>

          <Typography variant="h2" className="font-black text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-5 group-hover:text-[#c00] transition-colors">
            {heroItem?.title}
          </Typography>

          <Typography className="text-slate-600 text-lg leading-relaxed mb-6 line-clamp-3">
            {heroItem?.content}
          </Typography>

          <div className="flex items-center gap-2">
            <MemoryIcon sx={{ fontSize: 16, color: '#c00' }} />
            <Typography className="text-xs font-black text-[#c00] uppercase tracking-[0.2em]">
              {heroItem?.categoryName || 'TECH'} • DATA RECAP
            </Typography>
          </div>
        </Box>

        {/* Zig-Zag Archive Section */}
        <Box className="space-y-16">
          {archiveItems.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <Box
                key={item.id || index}
                className={`flex flex-col md:flex-row items-center gap-8 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Image */}
                <Box className="md:w-1/2 w-full h-64 md:h-80 overflow-hidden rounded-lg shadow-lg">
                  <img
                    src={getImage(item)}
                    alt={item.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </Box>

                {/* Text */}
                <Box className="md:w-1/2 w-full flex flex-col justify-center p-4 md:p-8">
                  <Typography className="text-red-600 font-bold text-xs uppercase mb-2">
                    {item.categoryName || 'TECH'}
                  </Typography>
                  <Typography variant="h4" className="font-black mb-4 hover:text-[#c00] cursor-pointer">
                    {item.title}
                  </Typography>
                  <Typography className="text-slate-600 mb-4 line-clamp-4">
                    {item.content || 'Read the full article for more details.'}
                  </Typography>
                  <button
                    className="text-xs font-bold border-b-2 border-slate-900 pb-1 hover:text-red-600 hover:border-red-600 transition-all w-fit"
                    onClick={() => window.location.href = `/news/${item.id || index + 1}`}
                  >
                    READ ARTICLE
                  </button>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
};

export default Tech;
