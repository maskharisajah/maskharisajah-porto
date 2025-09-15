import Button from "../Element/Button.jsx/Index"
import { InputWithLabel, TextAreaWithLabel } from "../Element/Input/Index"

function FormPorto() {
  return (
    <>
        <h1 className="text-4xl mb-2 font-bold text-center" data-aos="fade-up" data-aos-duration="1000" >kontak</h1>
        <p className="text-base/loose text-center mb-10 opacity-50" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">Mari terhubung dengan saya</p>
        <form 
          action="https://formsubmit.co/59ec26b9eb49a3dded8543da531e2759" 
          method="POST" 
          className="bg-zinc-900 dark:bg-zinc-800 text-white p-10 md:w-fit w-full mx-auto rounded-md" 
          autoComplete="off"
          data-aos="fade-up" data-aos-duration="1000" data-aos-delay="500"
        >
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
              <Button type="submit" children="Kirim Pesan" />
            </div>
          </div>
          </form>
    </>
  )
}

export default FormPorto