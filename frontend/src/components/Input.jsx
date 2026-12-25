export default function Input({type,placeholder,onChange,style}) {
  return (
    <input type={type} placeholder={placeholder} onChange={onChange} className={`${style}`}/>
  )
}
