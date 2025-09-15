function Button(props) {
    const {type, id, children, ...rest} = props
  return (
    <button type={type} id={id} {...rest} className="bg-violet-700 p-3 rounded-lg w-full cursor-pointer borderborder-zinc-600 hover:bg-violet-600">
        {children}
    </button>
  )
}

export default Button