import { useState } from "react";
import {
  Menu,
  MenuItem,
  IconButton,
  TextField,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const navItems = [
  { name: "Home" },
  { name: "News", dropdown: ["World", "Politics", "Tech"] },
  { name: "Entertainment", dropdown: ["Movies", "Music", "TV Shows"] },
  { name: "Business", dropdown: ["Markets", "Startups"] },
  { name: "Life Style", dropdown: ["Health", "Food"] },
];

const Navbar = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [currentMenu, setCurrentMenu] = useState([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileIndex, setOpenMobileIndex] = useState(null);

  const handleOpen = (event, items) => {
    setAnchorEl(event.currentTarget);
    setCurrentMenu(items);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setCurrentMenu([]);
  };

  const toggleMobileDropdown = (index) => {
    setOpenMobileIndex(openMobileIndex === index ? null : index);
  };

  return (
    <nav className="bg-gray-900 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">

        {/* Logo */}
        <div className="text-xl md:text-2xl font-extrabold">
          <span className="text-white">Anonymous </span>
          <span className="text-emerald-400">Samachar</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 text-sm font-semibold text-white">
          {navItems.map((item) => (
            <li
              key={item.name}
              className="flex items-center cursor-pointer hover:text-emerald-400"
              onMouseEnter={
                item.dropdown ? (e) => handleOpen(e, item.dropdown) : undefined
              }
            >
              {item.name}
              {item.dropdown && (
                <KeyboardArrowDownIcon fontSize="small" className="ml-1" />
              )}
            </li>
          ))}
        </ul>
{/* Desktop Search */}
<div className="hidden md:block">
  <TextField
    size="small"
    placeholder="Search"
    sx={{
      input: { color: "white" },

      "& .MuiOutlinedInput-root": {
        "& fieldset": {
          borderColor: "#374151", // default
        },
        "&:hover fieldset": {
          borderColor: "#34D399", // hover
        },
        "&.Mui-focused fieldset": {
          borderColor: "#34D399", // focus (click)
          borderWidth: "2px",
        },
      },
    }}
    InputProps={{
      endAdornment: (
        <IconButton>
          <SearchIcon sx={{ color: "white" }} />
        </IconButton>
      ),
    }}
  />
</div>


        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <IconButton onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? (
              <CloseIcon sx={{ color: "white" }} />
            ) : (
              <MenuIcon sx={{ color: "white" }} />
            )}
          </IconButton>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? "max-h-[1000px]" : "max-h-0"
        }`}
      >
        <div className="bg-gray-900 border-t border-gray-800 px-4 py-4 space-y-4 text-white">

          {/* Mobile Search */}
          <TextField
            fullWidth
            size="small"
            placeholder="Search news..."
            sx={{
              input: { color: "white" },
              fieldset: { borderColor: "#374151" },
            }}
            InputProps={{
              endAdornment: (
                <IconButton>
                  <SearchIcon sx={{ color: "white" }} />
                </IconButton>
              ),
            }}
          />

          {/* Mobile Menu Items */}
          {navItems.map((item, index) => (
            <div key={item.name}>
              {!item.dropdown ? (
                <div className="font-semibold py-2 cursor-pointer hover:text-emerald-400">
                  {item.name}
                </div>
              ) : (
                <>
                  <button
                    onClick={() => toggleMobileDropdown(index)}
                    className="w-full flex justify-between items-center font-semibold py-2"
                  >
                    {item.name}
                    <KeyboardArrowDownIcon
                      className={`transition-transform duration-300 ${
                        openMobileIndex === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`ml-4 overflow-hidden transition-all duration-300 ${
                      openMobileIndex === index
                        ? "max-h-40 opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    {item.dropdown.map((subItem) => (
                      <div
                        key={subItem}
                        className="py-1 text-sm text-gray-300 hover:text-emerald-400 cursor-pointer"
                      >
                        {subItem}
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Desktop Dropdown */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        MenuListProps={{ onMouseLeave: handleClose }}
      >
        {currentMenu.map((item, index) => (
          <MenuItem key={index} onClick={handleClose}>
            {item}
          </MenuItem>
        ))}
      </Menu>
    </nav>
  );
};

export default Navbar;
