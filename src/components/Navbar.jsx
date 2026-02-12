import { AppBar, Toolbar, Typography, Button, IconButton } from "@mui/material";
import { useContext } from "react";
import { ColorModeContext } from "../App";
import Brightness4Icon from "@mui/icons-material/Brightness4";

export default function Navbar() {
  const colorMode = useContext(ColorModeContext);

  return (
    <AppBar position="sticky" color="default" elevation={1}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h6">Ewi Emmanuel</Typography>
        <div>
          <Button href="#about">About</Button>
          <Button href="#skills">Skills</Button>
          <Button href="#projects">Projects</Button>
          <Button href="#contact">Contact</Button>
          <IconButton onClick={colorMode.toggleColorMode}>
            <Brightness4Icon />
          </IconButton>
        </div>
      </Toolbar>
    </AppBar>
  );
}

// export default function Navbar({ darkMode, setDarkMode }) {
//   return (
//     <nav className="flex justify-between items-center px-6 py-4 bg-white/80 dark:bg-gray-900/80 backdrop-blur sticky top-0 z-50 border-b border-gray-200 dark:border-gray-800">
//       <h1 className="text-xl font-bold">Emmanuel</h1>
//       <div className="flex items-center gap-6 text-sm">
//         <a href="#about" className="hover:text-blue-500">About</a>
//         <a href="#skills" className="hover:text-blue-500">Skills</a>
//         <a href="#projects" className="hover:text-blue-500">Projects</a>
//         <a href="#contact" className="hover:text-blue-500">Contact</a>
//         <button
//           onClick={() => setDarkMode(!darkMode)}
//           className="border px-3 py-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
//         >
//           {darkMode ? "🌙" : "☀️"}
//         </button>
//       </div>
//     </nav>
//   );
// }

// // export default function Navbar() {
// //   return (
// //     <nav style={{ padding: "1rem", display: "flex", justifyContent: "space-between" }}>
// //       <h2>Emmanuel</h2>
// //       <div>
// //         <a href="#about" style={{ margin: "0 10px" }}>About</a>
// //         <a href="#skills" style={{ margin: "0 10px" }}>Skills</a>
// //         <a href="#projects" style={{ margin: "0 10px" }}>Projects</a>
// //         <a href="#contact" style={{ margin: "0 10px" }}>Contact</a>
// //       </div>
// //     </nav>
// //   );
// // }
