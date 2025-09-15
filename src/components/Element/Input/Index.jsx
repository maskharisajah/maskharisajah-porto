import Input from "./Input";
import Label from "./Label";
import TextArea from "./TextArea";

function InputWithLabel(props) {
  const { label, name, type, placeholder, id } = props;
  return (
    <div className='flex flex-col gap-2'>
      <Label htmlFor={name} className='font-semibold'>
        {label}
      </Label>
      <Input type={type} name={name} placeholder={placeholder} id={id} />
    </div>
  );
}

function TextAreaWithLabel(props) {
  const { label, name, type, placeholder, id } = props;
  return (
    <div className='flex flex-col gap-2'>
      <Label htmlFor={name} className='font-semibold'>
        {label}
      </Label>
      <TextArea type={type} name={name} placeholder={placeholder} id={id} />
    </div>
  );
}

export { InputWithLabel, TextAreaWithLabel };
