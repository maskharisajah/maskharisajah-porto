function SectionContainer(props) {
    const {children, id, className} = props
  return (
    <div id={id} className={className}>
        {children}
    </div>
  )
}

export default SectionContainer