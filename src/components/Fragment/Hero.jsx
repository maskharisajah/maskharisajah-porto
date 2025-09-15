import DataImage from "../../data";
const Hero = () => {
  return (
    <>
      <LeftSide Image={DataImage.HeroImage} />
      <RightSide Image={DataImage.HeroImage} />
    </>
  );
};

const LeftSide = (props) => {
  const { Image } = props;
  return (
    <div className='animate__animated animate__bounceInUp animate__delay-3s'>
      <div className='flex items-center gap-3 mb-6 bg-zinc-900 dark:bg-zinc-600  p-4 w-fit rounded-2xl'>
        <img
          src={Image}
          alt='Hero Image'
          className='w-10 rounded-md'
          loading='lazy'
        />
        <q className='text-white'>Sedikit-sedikit, lama-lama konsisten</q>
      </div>
      <h1 className='text-5xl/tight font-bold mb-6 '>Hi, aku kharis</h1>
      <p className='text-base/loose dark:opacity-50 opacity-70'>
        Aku familiar dengan pengembangan web menggunakan JavaScript dan library
        React.js, serta sedang aktif memperluas keterampilan melalui kursus
        online. Saat ini saya fokus mempelajari framework Next.js untuk
        frontend, Express.js untuk backend, serta TypeScript untuk mengupgrade
        pemahaman JavaScript yang saya miliki.
      </p>
      <div className='mb-2'>
        <a target='_blank' href='https://github.com/maskharisajah'>
          <i className='ri-github-fill ri-2x'></i>
        </a>
        <a target='_blank' href='https://www.instagram.com/maskharis.wae/'>
          <i className='ri-instagram-fill ri-2x'></i>
        </a>
      </div>
      <div className='flex items-center sm:gap-4 gap-2 '>
        <a
          href='#'
          className='bg-violet-700 p-4 rounded-2xl hover:bg-violet-600 text-white'
        >
          Download CV <i className='ri-download-line ri-lg'></i>
        </a>
        <a
          href='#project-section'
          className='bg-zinc-900 dark:bg-zinc-600 p-4 rounded-2xl hover:bg-zinc-500 text-white'
        >
          Lihat Proyek <i className='ri-arrow-down-line ri-lg'></i>
        </a>
      </div>
    </div>
  );
};

const RightSide = (props) => {
  const { Image } = props;
  return (
    <img
      src={Image}
      alt='Hero Image'
      className='w-[500px] mx-auto rounded-b-4xl md:ml-auto animate__animated animate__bounceInUp animate__delay-4s'
      loading='lazy'
    />
  );
};

Hero.LeftSide = LeftSide;
Hero.RightSide = RightSide;

export default Hero;
