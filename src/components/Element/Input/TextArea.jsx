function TextArea(props) {
    const {type, name, id, placeholder} = props
  return (
    <textarea type={type} name={name} id={id} cols="45" rows="7" placeholder={placeholder}
        className="border border-zinc-500 p-2 rounded-md placeholder:text-white/70"  required />
  )
}

export default TextArea