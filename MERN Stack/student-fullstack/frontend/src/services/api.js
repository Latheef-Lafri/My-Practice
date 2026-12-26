const API_URL=import.meta.env.VITE_API_URL;

//Common API fuction
async function apiRequest(endpoit,options={}){

    const response = await fetch(`${API_URL}${endpoit}`,options);

    if(!response.ok){
        throw new Error("API Requst Failed");
        
    }

    return response.json();
}
export default apiRequest;