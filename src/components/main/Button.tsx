import Icon from "../Icon"

const Button = () => {
  return (
    <button class="bg-blue-700 rounded-full w-10 h-10 absolute right-5 bottom-5 cursor-pointer flex justify-center items-center">
      <div class="absolute w-full h-full animate-ping top-0 bg-inherit rounded-full [animation-duration:_2s] -z-1 "></div>
      <Icon/>
    </button>
  )
}

export default Button
