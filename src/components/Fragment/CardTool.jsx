import { listTools } from "../../data"

const ToolBox = (props) => {
    const {children} = props;
    return (
        <>
        <h1 className="text-4xl font-bold mb-4" data-aos="fade-up" data-aos-duration="1000">Tools yang dipakai</h1>
        <p className="xl:w-2/5 lg:w-2/4 md:w-2/3 sm:w-3/4 w-full text-base/loose opacity-50" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">
            Berikut ini adalah tools yang biasa saya gunakan saat pembuatan website
        </p>
        <div className="tools-box mt-14 grid lg:grid-cols-4 gap-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1">
            {children}
        </div>      
        </>
    )

}

export const CardTool = (props) => {
    const {children, ...rest} = props;
    return (
        <div className="group flex items-center gap-2 p-3 border border-zinc-600 rounded-md hover:bg-zinc-200 dark:hover:bg-zinc-800" data-aos="fade-up" data-aos-duration="1000" {...rest}>
            {children}
        </div>
    )
}

const Header = (props) => {
    const {gambar} = props;
    return (
        <>
            <img src={gambar} alt="Tools Image" className="w-14 bg-zinc-800 p-1 group-hover:bg-zinc-900" loading="lazy"/>
        </>
    )
}

const Body = (props) => {
    const {nama, ket} = props;
    return (
        <div>
            <h4 className="font-bold">{nama}</h4>
            <p className="dark:opacity-50 opacity-80">{ket}</p>
        </div>
    )
}

CardTool.Header = Header
CardTool.Body = Body

export default CardTool
export {ToolBox}

function CardToolol() {
  return (
    <>
        <h1 className="text-4xl font-bold mb-4">Tools yang dipakai</h1>
        <p className="xl:w-2/5 lg:w-2/4 md:w-2/3 sm:w-3/4 w-full text-base/loose opacity-50">Berikut ini adalah tools yang biasa saya gunakan saat pembuatan website</p>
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
    </>
  )
}