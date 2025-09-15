// import CardAbout from "./components/Fragment/CardAbout";
import CardProject, { ProjectBox } from "./components/Fragment/CardProject";
import CardTool, { ToolBox } from "./components/Fragment/CardTool";
import FormPorto from "./components/Fragment/FormPorto";
import Hero from "./components/Fragment/Hero";
import SectionContainer from "./components/Layout/SectionContainer";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { listTools, listProyek } from "./data";

function App() {
  return (
    <>
      <div className='container mx-auto px-4 '>
        <Navbar />

        <SectionContainer
          id='hero-section'
          className='hero grid md:grid-cols-2 items center xl:gap-0 gap-6 grid-cols-1'
        >
          <Hero />
        </SectionContainer>

        {/* <SectionContainer id="about-section" className="about mt-32 py-10">
        <CardAbout />
      </SectionContainer> */}

        <SectionContainer id='tools-section' className='tools mt-32'>
          <ToolBox>
            {listTools.map((tool) => (
              <CardTool key={tool.id} data-aos-delay={tool.dad}>
                <CardTool.Header gambar={tool.gambar} />
                <CardTool.Body nama={tool.nama} ket={tool.ket} />
              </CardTool>
            ))}
          </ToolBox>
        </SectionContainer>

        <SectionContainer id='project-section' className='project mt-32 py-5'>
          <ProjectBox>
            {listProyek.map((project) => (
              <CardProject key={project.id} data-aos-delay={project.dad}>
                <CardProject.Header gambar={project.gambar} />
                <CardProject.Body
                  nama={project.nama}
                  desk={project.desk}
                  tool={project.tools}
                  link={project.link}
                />
              </CardProject>
            ))}
          </ProjectBox>
        </SectionContainer>

        <SectionContainer
          id='contact-section'
          className='contact mt-32 sm:p-5 p-0'
        >
          <FormPorto />
        </SectionContainer>

        <Footer />
      </div>
    </>
  );
}

export default App;
