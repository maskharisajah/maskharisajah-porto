import HeroImage from "/assets/hero.jpg";

const Image = {
  HeroImage,
};

export default Image;

import Tools1 from "/assets/tools/vscode.png";
import Tools2 from "/assets/tools/reactjs.png";
import Tools4 from "/assets/tools/tailwind.png";
import Tools6 from "/assets/tools/js.png";
import Tools7 from "/assets/tools/nodejs.png";
import Tools8 from "/assets/tools/github.png";
import Tools10 from "/assets/tools/canva.png";
import Tools11 from "/assets/tools/figma.png";

export const listTools = [
  {
    id: 1,
    gambar: Tools1,
    nama: "Visual Studio Code",
    ket: "Code Editor",
    dad: "100",
  },
  {
    id: 2,
    gambar: Tools2,
    nama: "React JS",
    ket: "Framework",
    dad: "200",
  },
  {
    id: 4,
    gambar: Tools4,
    nama: "Tailwind CSS",
    ket: "Framework",
    dad: "400",
  },
  {
    id: 6,
    gambar: Tools6,
    nama: "Javascript",
    ket: "Language",
    dad: "600",
  },
  {
    id: 7,
    gambar: Tools7,
    nama: "Node JS",
    ket: "Javascript Runtime",
    dad: "700",
  },
  {
    id: 8,
    gambar: Tools8,
    nama: "Github",
    ket: "Repository",
    dad: "800",
  },
  {
    id: 10,
    gambar: Tools10,
    nama: "Canva",
    ket: "Design App",
    dad: "1000",
  },
  {
    id: 11,
    gambar: Tools11,
    nama: "Figma",
    ket: "Design App",
    dad: "1100",
  },
];

import Proyek1 from "/assets/proyek/proyek1.png";
import Proyek2 from "/assets/proyek/proyek2.png";
import Proyek3 from "/assets/proyek/proyek3.png";

export const listProyek = [
  {
    id: 1,
    gambar: Proyek1,
    nama: "Manajemen kontak",
    desk: "contact management web app untuk menyimpan, mengatur, dan mencari kontak dengan mudah.",
    tools: ["ReactJS", "TailwindCSS", "Javascript", "Vite", "Express", "MySQL"],
    dad: "200",
    link: "https://github.com/maskharisajah/frontend-contact-management"
  },
  {
    id: 2,
    gambar: Proyek2,
    nama: "Raih Peduli",
    desk: "Dashboard untuk mengelola penggalangan dana, lowongan relawan, berita terkait isu lingkungan dan sosial, transaksi, serta fungsionalitas dashboard secara keseluruhan.",
    tools: ["ReactJS", "TailwindCSS", "Javascript", "Vite", "Shadcn", "Lightbox Gallery"],
    dad: "300",
    link: "https://github.com/Capstone-Alterra/react-raih-peduli"
  },
  {
    id: 3,
    gambar: Proyek3,
    nama: "Landing Page Kost Putri",
    desk: "Landing page untuk Kost Putri yang dirancang sebagai media informasi utama bagi calon penyewa. Menyajikan detail fasilitas, harga, galeri foto, serta kontak pemilik dalam tampilan yang modern dan responsif.",
    tools: ["Vite", "ReactJS", "TailwindCSS", "Shadcn"],
    dad: "400",
    link: "https://github.com/maskharisajah/landing-page-kost-putri"
  },

];
