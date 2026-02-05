import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Container, Box, Typography, Card, CardMedia, CardContent, Chip, Button } from '@mui/material';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

const SearchResult = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get results and keyword from state
  const { results = [], keyword = '' } = location.state || {};

  const getImage = (item) => item?.imageUrl || "https://images.unsplash.com/photo-1504711432869-efd597cdd045?q=80&w=800";

  if (!results.length)
    return (
      <Box className="flex flex-col justify-center items-center h-screen text-center px-4">
        <Typography variant="h4" className="font-black mb-4 text-red-600">
          No results found for "{keyword}"
        </Typography>
        <Button 
          variant="outlined" 
          color="error"
          onClick={() => navigate(-1)}
        >
          Go Back
        </Button>
      </Box>
    );

  return (
    <Box className="bg-gray-50 min-h-screen font-sans text-[#121212] py-12">
      <Container maxWidth="lg">
        <Typography variant="h4" className="font-black mb-10 uppercase tracking-tight text-center">
          Search Results for "<span className="text-[#c00]">{keyword}</span>"
        </Typography>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {results.map((item) => (
            <Card 
              key={item.id} 
              className="group relative overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-500 cursor-pointer rounded-lg"
            >
              <Box className="relative">
                <CardMedia
                  component="img"
                  height="200"
                  image={getImage(item)}
                  alt={item.title}
                  className="w-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <Chip
                  label={item.categoryName || 'News'}
                  className="absolute top-4 left-4 bg-[#c00] text-white font-bold text-xs uppercase shadow-md"
                  size="small"
                />
              </Box>

              <CardContent className="relative">
                <Typography variant="h6" className="font-black mb-2 group-hover:text-[#c00] transition-colors line-clamp-2">
                  {item.title}
                </Typography>
                <Typography variant="body2" className="text-slate-600 line-clamp-4 mb-4">
                  {item.description || item.content?.substring(0, 120) + '...'}
                </Typography>

                <Box className="flex justify-between items-center">
                  <Typography variant="caption" className="text-slate-400 uppercase font-bold text-[10px]">
                    {item.authorName || 'Staff'} • {new Date(item.createdAt).toLocaleDateString()}
                  </Typography>
                  <Button 
                    size="small" 
                    color="error" 
                    endIcon={<ArrowForwardIosIcon style={{ fontSize: '14px' }} />}
                    onClick={() => window.location.href = `/news/${item.id}`}
                  >
                    Read More
                  </Button>
                </Box>
              </CardContent>

              {/* Gradient overlay on hover */}
              <Box className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></Box>
            </Card>
          ))}
        </div>
      </Container>
    </Box>
  );
};

export default SearchResult;
