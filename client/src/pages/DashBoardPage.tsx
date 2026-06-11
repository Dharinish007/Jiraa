import { useEffect } from "react";
import axiosInstance from "../api/apiInstance";

function DashBoardPage(){
    
    useEffect(()=>{

        const testAPI = async()=>{
            try{
                const response = await axiosInstance.get("/health");
                console.log(response.data);
            }
            catch(error){
                console.error(error);
            }
        }

        testAPI();
    },[])

    return(
        <>
        <h1>DashBoardPage</h1>
        </>
    )
}
export default DashBoardPage;