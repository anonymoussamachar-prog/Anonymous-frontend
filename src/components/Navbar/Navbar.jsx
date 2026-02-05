import React, { useState } from 'react';
import { Container, Box, Typography, InputBase, IconButton } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const navItems = [
    { name: 'Home', link: '/' },
    { name: 'Tech', link: '/tech' },
    { name: 'Entertainment', link: '/entertainment' },
    { name: 'Business', link: '/business' },
    { name: 'LifeStyle', link: '/lifestyle' },
    { name: 'Sports', link: '/sports' },
  ];

  const handleSearch = async (e) => {
    e.preventDefault();
    const keyword = query.trim();
    if (!keyword) return;

    try {
      // Fetch news by keyword
      const res = await fetch(`http://localhost:4040/api/news/keyword/${encodeURIComponent(keyword)}`);
      const data = await res.json();
      
      // Navigate to a search page with results as state
      navigate('/search', { state: { results: data, keyword } });
      setQuery('');
    } catch (err) {
      console.error("Search API error:", err);
    }
  };

  return (
    <Box className="bg-white border-b border-slate-200 sticky top-0 z-[1000] shadow-sm">
      <Container maxWidth="lg">
        {/* Top Row: Logo & Search */}
        <Box className="flex flex-col md:flex-row justify-between items-center py-6 gap-4">
          <Typography 
            variant="h3" 
            className="font-[1000] tracking-tighter text-slate-900 cursor-pointer text-3xl md:text-4xl"
            onClick={() => navigate('/')}
          >
            GLOBE<span className="text-[#c00]">NEWS</span>
          </Typography>

          {/* Search Bar */}
          <Box 
            component="form"
            onSubmit={handleSearch}
            className="flex items-center bg-slate-100 px-4 py-2 rounded-full group focus-within:bg-white focus-within:ring-2 focus-within:ring-slate-200 transition-all"
          >
            <InputBase
              placeholder="Search news..."
              className="ml-2 text-sm w-full md:w-48 lg:w-64"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <IconButton type="submit" size="small" className="text-slate-400">
              <SearchIcon />
            </IconButton>
          </Box>
        </Box>

        {/* Bottom Row: Categories */}
        <Box className="flex justify-center md:justify-start gap-4 md:gap-8 pb-4 overflow-x-auto no-scrollbar">
          {navItems.map((item) => (
            <span 
              key={item.name}
              className="text-[11px] font-black uppercase tracking-widest cursor-pointer transition-all pb-2 border-b-2 border-transparent hover:border-[#c00] hover:text-[#c00] whitespace-nowrap"
              onClick={() => navigate(item.link)}
            >
              {item.name}
            </span>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Navbar;
