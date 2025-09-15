function Input(props) {
    const {type, name, id, placeholder} = props
  return (
    <input type={type} name={name} id={id} placeholder={placeholder} className="border border-zinc-500 p-2 rounded-md placeholder:text-white/70" required />
  )
}

export default Input