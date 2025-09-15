import FormPorto from "./components/Fragment/FormPorto"
import { InputWithLabel, TextAreaWithLabel } from "./components/Element/Input/Index"
import SectionContainer from "./components/Layout/SectionContainer"
import DataImage from "./data"
import {listTools, listProyek} from "./data"

function App() {
  return (
    <>
      <div className="hero grid md:grid-cols-2 items center pt-10 xl:gap-0 gap-6 grid-cols-1">
        <div className="animate__animated animate__bounceInUp animate__delay-3s">
          <div className="flex items-center gap-3 mb-6 bg-zinc-600  p-4 w-fit rounded-2xl">
            <img src={DataImage.HeroImage} alt="Hero Image" className="w-10 rounded-md" loading="lazy"/>
            <q>Kode yang indah, lahir dari ketekunan</q>
          </div>
          <h1 className="text-5xl/tight font-bold mb-6 ">Hi, saya maskharis</h1>
          <p className="text-base/loose mb-6 opacity-50">
            Saya mempunyai ketertarikan dalam bidang Programming dan Designer, terutama pada pembuatan Website 
            dan Desain seperti Poster, Pamflet serta Banner, ketertarikan pada bidang ini sudah berlangsung lebih 
            dari 4 Tahun untuk semua Bidang.
          </p>
          <div className="flex items-center sm:gap-4 gap-2 ">
            <a href="#" className="bg-violet-700 p-4 rounded-2xl hover:bg-violet-600">Download CV <i className="ri-download-line ri-lg"></i></a>
            <a href="#" className="bg-zinc-600 p-4 rounded-2xl hover:bg-zinc-500">Lihat Proyek <i className="ri-arrow-down-line ri-lg"></i></a>
          </div>
        </div>
        <img src={DataImage.HeroImage} alt="Hero Image" className="w-[500px] md:ml-auto animate__animated animate__bounceInUp animate__delay-4s" loading="lazy"/>
      </div>

      {/* about */}
      <div className="about mt-32 py-10">
        <div className="xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-zinc-700 rounded-lg">
          <img src={DataImage.HeroImage} alt="Image" className="w-12 rounded-md mb-10 sm:hidden" loading="lazy"/>
          <p className="text-base/loose mb-10">
            Hi, perkenalkan saya Diky Prayoga, seorang Full Stack Web Developer dan Designer untuk UI/UX Design 
            maupun Product Digital, Saya percaya bahwa desain dan fungsionalitas harus berjalan beriringan, 
            sehingga setiap proyek yang saya kembangkan tidak hanya terlihat menarik tetapi juga memberikan 
            pengalaman pengguna yang optimal.
          </p>
          <div className="flex items-center justify-between">
            <img src={DataImage.HeroImage} alt="Image" className="w-12 rounded-md sm:block hidden" loading="lazy"/>
            <div className="flex items-center gap-6">
              <div>
                <h1 className="text-4xl mb-1">
                  45 <span className="text-violet-500">+</span>
                </h1>
                <p>Proyek Selesai</p>
              </div>
              <div>
                <h1 className="text-4xl mb-1">
                  4 <span className="text-violet-500">+</span>
                </h1>
                  <p>Tahun Pengalaman</p>
              </div>
            </div>
          </div>
        </div>


        <div className="tools mt-32">
          <h1 className="text-4xl font-bold mb-4">Tools yang dipakai</h1>
          <p className="xl:w-2/5 lg:w-2/4 md:w-2/3 sm:w-3/4 w-full text-base/loose opacity-50">Berikut ini adalah tools yang biasa saya gunakan saat pembuatan website</p>
        </div>
        <div className="tools-box mt-14 grid lg:grid-cols-4 gap-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1">

          {listTools.map((tool) => (
            <div className="group flex items-center gap-2 p-3 border border-zinc-600 rounded-md hover:bg-zinc-800" key={tool.id}>
            <img src={tool.gambar} alt="Tools Image" className="w-14 bg-zinc-800 p-1 group-hover:bg-zinc-900" loading="lazy"/>
            <div>
              <h4 className="font-bold">{tool.nama}</h4>
              <p className="opacity-50">{tool.ket}</p>
            </div>
          </div>
          ))}
        </div>
      </div>
      {/* about */}

      {/* project */}

      <div className="project mt-32 py-10">
          <h1 className="text-center text-4xl font-bold mb-2">Proyek</h1>
          <p className="text-base/loose text-center opacity-50">Berikut ini beberapa proyek yang pernah saya kerjakan</p>
          <div className="project-box mt-14 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
            {listProyek.map((project) => (
              <div className="p-4 bg-zinc-800 rounded-md" key={project.id}>
                <img src={project.gambar} alt="project image" loading="lazy"/>
                <div>
                  <h1 className="text-2xl font-bold my-4">{project.nama}</h1>
                  <p className="text-base/loose mb-4">{project.desk}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool, index) =>(
                      <p className="py-1 px-3 border border-zinc-500 bg-zinc-600 rounded-md font-semibold" key={index}>{tool}</p>
                    ))}
                  </div>
                  <div className="mt-8 text-center">
                    <a href="#" className="bg-violet-700 p-3 rounded-lg block border border-zinc-600 hover:bg-violet-600">lihat website</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
      </div>  
      {/* project */}

      {/* contact */}

      <SectionContainer id="contact-section" className="contact mt-32 sm:p-10 p-0">
            <FormPorto>
              <InputWithLabel 
              label="Nama Lengkap" 
              htmlFor="name" type="text" 
              name="name" 
              placeholder="Masukan Nama..." />

            <InputWithLabel 
              label="Email" 
              htmlFor="email" 
              type="email" 
              name="email" 
              placeholder="Masukan Email..." />

            <TextAreaWithLabel 
              label="Pesan" 
              htmlFor="pesan" 
              type="text" 
              name="pesan" 
              placeholder="Masukan Pesan..." />

            <div className="text-center">
              <button 
                type="submit" 
                className="bg-violet-700 p-3 rounded-lg w-full cursor-pointer border 
                  border-zinc-600 hover:bg-violet-600">
                    Kirim Pesan
              </button>
            </div>
            </FormPorto>
      </SectionContainer>

      {/* <div className="contact mt-32 sm:p-10 p-0">
        
        <h1 className="text-4xl mb-2 font-bold text-center">kontak</h1>
        <p className="text-base/loose text-center mb-10 opacity-50">Mari terhubung dengan saya</p>
        <form 
          action="https://formsubmit.co/59ec26b9eb49a3dded8543da531e2759" 
          method="POST" 
          className="bg-zinc-800 p-10 md:w-fit w-full mx-auto rounded-md" 
          autoComplete="off">
          <div className="flex flex-col gap-6">
            <InputWithLabel 
              label="Nama Lengkap" 
              htmlFor="name" type="text" 
              name="name" 
              placeholder="Masukan Nama..." />

            <InputWithLabel 
              label="Email" 
              htmlFor="email" 
              type="email" 
              name="email" 
              placeholder="Masukan Email..." />

            <TextAreaWithLabel 
              label="Pesan" 
              htmlFor="pesan" 
              type="text" 
              name="pesan" 
              placeholder="Masukan Pesan..." />

            <div className="text-center">
              <button 
                type="submit" 
                className="bg-violet-700 p-3 rounded-lg w-full cursor-pointer border 
                  border-zinc-600 hover:bg-violet-600">
                    Kirim Pesan
              </button>
            </div>

          </div>
        </form>
      </div> */}
      {/* contact */}

      {/* <div class="grid grid-cols-6 gap-4">
        <div class="bg-zinc-600">1</div>
        <div class="bg-zinc-600">2</div>
        <div class="bg-zinc-600">3</div>
        <div class="bg-zinc-600">4</div>
        <div class="bg-zinc-600">5</div>
        <div class="bg-zinc-600">6</div>
        <div class="col-span-6 col-start-1 bg-zinc-600">full</div>
        <div class="col-span-4 col-start-2 bg-zinc-600">01</div>
        <div class="col-start-1 col-end-3 bg-zinc-600">02</div>
        <div class="col-span-2 col-end-7 bg-zinc-600">03</div>
        <div class="col-start-1 col-end-7 bg-zinc-600">04</div>
      </div> */}

      {/* <div class="grid grid-flow-row-dense grid-rows-5 gap-4">
        <div className="bg-zinc-600">01</div>
        <div className="bg-zinc-600">02</div>
        <div className="bg-zinc-600">03</div>
        <div className="bg-zinc-600 row-span-2 row-start-2">04</div>
        <div className="bg-zinc-600 row-span-2 row-end-3">05</div>
        <div className="bg-zinc-600 row-start-1 row-end-4">06</div>
        <div className="bg-zinc-600">07</div>
        <div className="bg-zinc-600">08</div>
        <div className="bg-zinc-600">09</div>
        <div className="bg-zinc-600">09</div>
        <div className="bg-zinc-600">09</div>
        <div className="bg-zinc-600">09</div>
        <div className="bg-zinc-600">09</div>
        <div className="bg-zinc-600">09</div>
        <div className="bg-zinc-600">09</div>
        <div className="bg-zinc-600">09</div>
        <div className="bg-zinc-600">09</div>
      </div> */}
    </>
  )
}

export default App
