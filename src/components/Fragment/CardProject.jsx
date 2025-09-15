import Button from "../Element/Button.jsx/Index";

const ProjectBox = (props) => {
  const { children } = props;
  return (
    <>
      <h1
        className='text-center text-4xl font-bold mb-2'
        data-aos='fade-up'
        data-aos-duration='1000'
      >
        Proyek
      </h1>
      <p
        className='text-base/loose text-center opacity-50'
        data-aos='fade-up'
        data-aos-duration='1000'
        data-aos-delay='300'
      >
        Berikut ini beberapa proyek yang pernah saya kerjakan
      </p>
      <div className='project-box mt-14 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4'>
        {children}
      </div>
    </>
  );
};

const CardProject = (props) => {
  const { children, ...rest } = props;
  return (
    <>
      <div
        className='p-4 bg-zinc-900 dark:bg-zinc-800 rounded-md text-white flex flex-col h-full'
        data-aos='fade-up'
        data-aos-duration='1000'
        {...rest}
      >
        {children}
      </div>
    </>
  );
};

const Header = (props) => {
  const { gambar } = props;
  return (
    <div className='aspect-video w-full'>
      <img
        src={gambar}
        className='h-56 w-full object-fill '
        alt='project image'
        loading='lazy'
      />
    </div>
  );
};

const Body = (props) => {
  const { nama, desk, tool, link } = props;
  return (
    <div className='flex flex-col flex-1'>
      <h1 className='text-2xl font-bold my-4'>{nama}</h1>
      <p className='text-base/loose mb-4'>{desk}</p>
      <div className='flex flex-wrap gap-2 mb-5'>
        {tool.map((item, index) => (
          <p
            key={index}
            className='py-1 px-3 border border-zinc-500 bg-zinc-600 rounded-md font-semibold'
          >
            {item}
          </p>
        ))}
      </div>
      <div className='mt-auto text-center'>
        <Button>
          <a target='_blank' href={link}>
            lihat proyek
          </a>
        </Button>
      </div>
    </div>
  );
};

CardProject.Header = Header;
CardProject.Body = Body;

export default CardProject;
export { ProjectBox };
