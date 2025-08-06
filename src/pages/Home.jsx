import {useSearchParams} from "react-router-dom";
import Button from "../component/button.jsx";
import Header from "../component/Header.jsx";

const Home = () => {
    const [searchParams, setSearchParams] = useSearchParams()
    console.log(searchParams.get('sort'))

    return (
        <div>
            <Header title={"Home"} leftChild={<Button type="positive" text={"긍정버튼"} onClick={()=>{alert('positive button')}} />}
            rightChild={<Button type="negative" text={"부정버튼"} onClick={()=>{alert('negative button')}} />}/>
        </div>
    )
}
export default Home;