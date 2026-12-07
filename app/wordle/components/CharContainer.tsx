import { CharContainerProps } from "../interfaces"

export default function CharContainer({status, char}: CharContainerProps) {
  return (
    <div className={`${status} text-sky-100 h-11 w-11 text-center p-1 m-[2px] rounded-md`}>{char}</div>
  )
}
