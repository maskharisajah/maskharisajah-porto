import DataImage from "../../data"

const AboutBox = (props) => {
  const {children} = props;
  return (
    <div className="xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-zinc-900 dark:bg-zinc-600 rounded-lg " data-aos="fade-up"
     data-aos-duration="1000" >
      {children}
    </div>
  )
}

const Header = (props) => {
  const {Image} = props;
  return (
    <img src={Image} alt="Image" className="w-20 rounded-md sm:hidden mb-2" loading="lazy"/>
  )
}

const Body = () => {
  return (
    <p className="text-base/loose mb-10 text-white">
      Hi, perkenalkan saya Diky Prayoga, seorang Full Stack Web Developer dan Designer untuk UI/UX Design 
      maupun Product Digital, Saya percaya bahwa desain dan fungsionalitas harus berjalan beriringan, 
      sehingga setiap proyek yang saya kembangkan tidak hanya terlihat menarik tetapi juga memberikan 
      pengalaman pengguna yang optimal.
    </p>
  )
}

const Footer = (props) => {
  const {Image} = props;
  return (
    <div className="flex items-center justify-between">
      <img src={Image} alt="Image" className="w-20 rounded-md sm:block hidden" loading="lazy"/>
      <div className="flex items-center gap-6">
        <div>
          <h1 className="text-4xl mb-1 text-white">
            45 <span className="dark:text-violet-500 text-white">+</span>
          </h1>
          <p className="text-white">Proyek Selesai</p>
        </div>
        <div>
          <h1 className="text-4xl mb-1 text-white">
            4 <span className="dark:text-violet-500 text-white">+</span>
          </h1>
          <p className="text-white">Tahun Pengalaman</p>
        </div>
      </div>
    </div>
  )
}

const CardAbout = () => {
  return (
        <AboutBox>
          <Header Image={DataImage.HeroImage} />
          <Body />
          <Footer Image={DataImage.HeroImage} />
        </AboutBox>
  )
}

CardAbout.Header = Header
CardAbout.Body = Body
CardAbout.Footer = Footer

export default CardAbout