import React from 'react';
import { Container, Box, Typography, Divider, Grid, IconButton } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';

const Footer = () => {
  return (
    <Box className="bg-[#121212] text-white pt-16 pb-8 mt-20">
      <Container maxWidth="lg">
        <Grid container spacing={8}>
          
          {/* 1. Brand & About */}
          <Grid item xs={12} md={4}>
            <Typography variant="h4" className="font-black tracking-tighter mb-4">
              GLOBE<span className="text-[#c00]">NEWS</span>
            </Typography>
            <Typography className="text-slate-400 text-sm leading-relaxed mb-6">
              The world's leading source for breaking news, providing trusted reporting from every corner of the globe since 1996. Dedicated to transparency and journalistic integrity.
            </Typography>
            <Box className="flex gap-2">
              <IconButton className="bg-white/5 text-white hover:bg-[#c00] transition-colors">
                <FacebookIcon fontSize="small" />
              </IconButton>
              <IconButton className="bg-white/5 text-white hover:bg-[#c00] transition-colors">
                <TwitterIcon fontSize="small" />
              </IconButton>
              <IconButton className="bg-white/5 text-white hover:bg-[#c00] transition-colors">
                <InstagramIcon fontSize="small" />
              </IconButton>
              <IconButton className="bg-white/5 text-white hover:bg-[#c00] transition-colors">
                <YouTubeIcon fontSize="small" />
              </IconButton>
            </Box>
          </Grid>

          {/* 2. Navigation Links */}
          <Grid item xs={6} md={2}>
            <Typography className="font-black text-xs uppercase tracking-widest mb-6 text-white">Sections</Typography>
            <ul className="list-none p-0 space-y-3 text-slate-400 text-sm">
              <li className="hover:text-white cursor-pointer transition-colors">World</li>
              <li className="hover:text-white cursor-pointer transition-colors">Politics</li>
              <li className="hover:text-white cursor-pointer transition-colors">Technology</li>
              <li className="hover:text-white cursor-pointer transition-colors">Science</li>
              <li className="hover:text-white cursor-pointer transition-colors">Health</li>
            </ul>
          </Grid>

          {/* 3. Company Links */}
          <Grid item xs={6} md={2}>
            <Typography className="font-black text-xs uppercase tracking-widest mb-6 text-white">Company</Typography>
            <ul className="list-none p-0 space-y-3 text-slate-400 text-sm">
              <li className="hover:text-white cursor-pointer transition-colors">About Us</li>
              <li className="hover:text-white cursor-pointer transition-colors">Contact</li>
              <li className="hover:text-white cursor-pointer transition-colors">Careers</li>
              <li className="hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer transition-colors">Terms of Service</li>
            </ul>
          </Grid>

          {/* 4. Contact/Newsletter */}
          <Grid item xs={12} md={4}>
            <Typography className="font-black text-xs uppercase tracking-widest mb-6 text-white">Get Updates</Typography>
            <Typography className="text-slate-400 text-sm mb-4">
              Subscribe to get the latest headlines delivered to your inbox daily.
            </Typography>
            <div className="flex overflow-hidden rounded">
              <input 
                placeholder="Email address" 
                className="bg-white/10 border-none outline-none text-white px-4 py-2 w-full text-sm"
              />
              <button className="bg-[#c00] text-white px-6 py-2 text-xs font-black uppercase hover:bg-red-700 transition-colors">
                JOIN
              </button>
            </div>
          </Grid>
        </Grid>

        <Divider className="bg-white/10 my-12" />

        {/* 5. Copyright Bar */}
        <Box className="flex flex-col md:flex-row justify-between items-center gap-4">
          <Typography className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">
            © 2026 GLOBE NEWS NETWORK. ALL RIGHTS RESERVED.
          </Typography>
          <Box className="flex gap-6 text-[10px] font-bold uppercase tracking-widest text-slate-500">
            <span className="hover:text-white cursor-pointer">Ad Choices</span>
            <span className="hover:text-white cursor-pointer">Cookies</span>
            <span className="hover:text-white cursor-pointer">Sitemap</span>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;