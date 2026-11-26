//TODO add focus event on label

import { count } from "console"
import { MouseEvent, useState } from "react"

export function Label({name, text}: LabelProps) {
  let label_text = ''
  text ? label_text = text : label_text = name
  return (<label htmlFor={name}>{label_text}</label>)
}

export function Input({name}: InputProps) {
  return (
    <>
      <Label name={name}/>
      <input name={name} className="border-1 border-black"/>
    </>
  )
}

export function RadioButton(props: RadioButtonProps){
  return(
    <div className="flex flex-row">
      <input className="mr-1" type="radio" name={props.name} value={props.value} onClick={props.clickHandler}/>
      <Label name={props.value}/>
    </div>
  )
}

export const FirstComponent = () => {
  return(
    <>
      <h1>TESTE USANDO CONST</h1>
    </>
  )
}

export function ButtonCounter(){
  const [counter, setCounter] = useState(0)
  const clickHandler = (e: any) => {
    let newCounterValue = counter + 1
    setCounter(newCounterValue)
  }

  return (
    <>
      <p>Botão foi apertado {counter} vezes</p>
      <button className="bg-gray-500 p-3" onClick={clickHandler}>Aperte!</button>
    </>
  )
}

export function Container({children}: any) {
  return (
    <>
      <p className="bg-gray-400 p-3">This is a container</p>
      { <p className="bg-gray-400 p-3">{children}</p>}
      { /*children.map((child: any) => {<p>{child}</p>})*/ }
    </>
  )
}

export function ReceiveFunction({message}){
  return (
    <button className="bg-gray-500 p-3" onClick={message}>Get Message</button>
  )
}

export function Message({message}){
  return (
    <button className="bg-gray-500 p-3" onClick={message}>Get Message</button>
  )
}

export function TestContainer() {
  const [myOption, setMyOption] = useState('1')
  const clickHandler = (e: any) => {
    const newValue = e.target.value
    if(newValue != myOption){
      setMyOption(newValue)
      console.log(newValue)
    }

    const radioButton3Values = {
      name: "radioButtons",
      value: "2", 
      clickHandler: clickHandler
    }
  }

  function message() {
    console.log("This is a message!")
  }

  return (
    <>
      TEST
        <br></br>
        <Label text='TEXTO' name='test' />
        <br></br>
        <Input name="new_test" />
        <br></br>
        <RadioButton name="radio_buttons" value="1" clickHandler={clickHandler} />
        <RadioButton name="radio_buttons" value="2" clickHandler={clickHandler} />
        <div>Selected option: {myOption}</div>
        <FirstComponent/>
        { myOption == "1" && <p>Selecionado como 1</p> }
        { myOption == "2" && <p>Agora é o 2</p> }
        { myOption == "1" ? (
            <p>Deu 1</p>  
          ) : (
            <p>Deu 2</p>
            ) }
        <ButtonCounter />
        <Container>
          I'm a child!
        </Container>
        <ReceiveFunction message={message}/>
    </>
  )
}

interface LabelProps {
  name: string;
  text?: string;
}

interface InputProps {
  name: string
}

interface RadioButtonProps {
  name: string
  value: string
  clickHandler?: any
}