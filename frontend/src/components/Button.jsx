export default function Button({onClick,style,type,text}) {
  return (
    <button onClick={onClick} className={`${style}`} type={type}>
        {text}
    </button>
  )
}
