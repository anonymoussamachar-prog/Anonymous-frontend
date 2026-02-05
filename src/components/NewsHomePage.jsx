import React, { useEffect, useState } from 'react';
import { Container, Box, Typography, CircularProgress, Divider, Chip } from '@mui/material';
import LiveTvIcon from '@mui/icons-material/LiveTv';

const NewsHomePage = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  // Use API imageUrl directly; fallback only if missing
  const getImage = (item) => item?.imageUrl || "https://via.placeholder.com/400x250?text=No+Image";

  useEffect(() => {
    fetch('http://localhost:4040/api/news') // Your API endpoint
      .then(res => res.json())
      .then(data => {
        setNews(data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <Box className="flex justify-center items-center h-screen">
      <CircularProgress sx={{ color: '#c00' }} />
    </Box>
  );

  if (!news.length) return (
    <Typography className="text-center mt-20 text-slate-700 underline">
      No news available at the moment. Please check your API connection.
    </Typography>
  );

  // Layout Logic
  const hero = news[0];
  const sidebarNews = news.slice(1, 5); // Next 4 for sidebar
  const remainingNews = news.slice(5);  // Bottom grid

  return (
    <Box className="bg-white min-h-screen pb-20 font-sans text-[#121212]">

      {/* BREAKING NEWS TICKER */}
      <Box className="bg-[#c00] text-white py-2 sticky top-0 z-50 shadow-lg">
        <Container maxWidth="lg" className="flex items-center">
          <Chip 
            icon={<LiveTvIcon style={{ color: 'white', fontSize: '16px' }} />} 
            label="BREAKING" 
            className="bg-black text-white font-bold text-xs rounded-none mr-4 animate-pulse"
          />
          <marquee className="text-sm font-bold tracking-wide uppercase">
            {news.map(n => n.title).join(" • ")}
          </marquee>
        </Container>
      </Box>

      {/* MAIN CONTENT */}
      <Container maxWidth="lg" className="mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* HERO ARTICLE */}
          {hero && (
            <div className="lg:col-span-8">
              <div className="relative overflow-hidden mb-6 rounded-sm shadow-sm group">
                <img 
                  src={getImage(hero)} 
                  className="w-full aspect-[16/9] object-cover group-hover:scale-105 transition-transform duration-1000"
                  alt={hero.title}
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#c00] text-white px-3 py-1 text-xs font-black uppercase">
                    {hero.categoryName || 'Feature'}
                  </span>
                </div>
              </div>
              <Typography variant="h2" className="font-black leading-tight mb-4 hover:text-[#c00] cursor-pointer transition-colors text-4xl md:text-5xl">
                {hero.title}
              </Typography>
              <Typography className="text-slate-700 text-xl leading-relaxed mb-6 border-l-4 border-slate-200 pl-4 italic">
                {hero.description}
              </Typography>
              <Typography className="text-slate-600 text-md leading-relaxed mb-4">
                {hero.content}
              </Typography>
              <Box className="flex items-center gap-3">
                 <Typography className="text-xs font-bold text-slate-500 uppercase">
                   BY {hero.authorName || 'Staff Writer'} • FEB 05, 2026
                 </Typography>
              </Box>
            </div>
          )}

          {/* TOP STORIES SIDEBAR */}
          <div className="lg:col-span-4 border-l border-slate-100 pl-0 lg:pl-8">
            <Typography variant="h6" className="font-black border-b-2 border-black pb-2 mb-6 flex justify-between items-center">
              TOP STORIES <span className="w-2 h-2 bg-[#c00] rounded-full animate-ping"></span>
            </Typography>
            
            {sidebarNews.map((item, idx) => (
              <div key={item.id || idx} className="flex gap-4 mb-8 group cursor-pointer">
                <div className="flex-1">
                  <Typography className="text-[10px] text-[#c00] font-black uppercase mb-1">
                    {item.categoryName || 'Update'}
                  </Typography>
                  <Typography className="font-bold leading-tight group-hover:text-[#c00] text-md line-clamp-3">
                    {item.title}
                  </Typography>
                </div>
                <div className="w-20 h-20 shrink-0 rounded-sm overflow-hidden shadow-inner bg-slate-100">
                  <img 
                    src={getImage(item)} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:opacity-80 transition-opacity" 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MORE NEWS GRID */}
        <Divider className="my-16 shadow-sm" />
        <Typography variant="h4" className="font-black mb-10 text-center tracking-tighter uppercase underline decoration-[#c00] decoration-4 underline-offset-8">
          The Latest Headlines
        </Typography>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {remainingNews.map((item, idx) => (
            <div key={item.id || idx} className="flex flex-col group cursor-pointer border-b border-slate-50 pb-6">
              <div className="h-52 w-full overflow-hidden rounded-sm mb-4 relative bg-slate-100">
                <img 
                  src={getImage(item)} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  alt={item.title}
                />
                <div className="absolute bottom-0 left-0 bg-black/70 text-white text-[9px] px-2 py-1 font-bold">
                  {item.categoryName || 'Update'}
                </div>
              </div>
              <Typography className="font-bold text-lg leading-snug group-hover:text-[#c00] transition-colors mb-2">
                {item.title}
              </Typography>
              <Typography className="text-slate-500 text-sm line-clamp-2">
                {item.description}
              </Typography>
              <Typography className="text-[10px] text-slate-400 mt-4 font-black uppercase tracking-widest">
                {item.authorName || 'Staff Writer'} • 1H AGO
              </Typography>
            </div>
          ))}
        </div>
      </Container>
    </Box>
  );
};

export default NewsHomePage;
