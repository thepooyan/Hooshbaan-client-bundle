import { TextField, TextFieldInput } from "./text-field"

type t = typeof TextFieldInput
export const Input:t = (props) => {
  return (
    <TextField class="w-full">
      <TextFieldInput {...props}/>
    </TextField>
  )
}
