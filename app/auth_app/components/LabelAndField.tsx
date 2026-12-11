export default function LabelAndField({label, field_type}: LabelAndFieldProps) {
  const labelText = label[0].toUpperCase() + label.slice(1)
  
  return (
    <div className="flex flex-row items-center">
      <label className="m-2">{labelText}</label>
      <input name={label} type={field_type} className="bg-white m-2 p-2 rounded-lg text-black flex-auto"></input>
    </div>
  )
}

interface LabelAndFieldProps {
  label: string
  field_type: string
}
