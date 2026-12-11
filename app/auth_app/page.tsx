import MicroAppContainer from "../components/MicroAppContainer";
import LoginPage from "./components/LoginPage";

export default function Home(){
  return (
    <>
      <MicroAppContainer app_name="Simple Auth">
        <div className="flex flex-row justify-center">
          <div className="basis-1/3">
            <LoginPage />
          </div> 
        </div>
      </MicroAppContainer>
    </>
  )
}
