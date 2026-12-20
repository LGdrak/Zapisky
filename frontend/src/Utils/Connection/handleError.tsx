import axios from 'axios';

const composeError = (error: Error) => {
    if (axios.isAxiosError(error)) {
      console.error("Axios error:", error.message, "Error status:", error.status);
    switch(error.status){
        case undefined:
            error.message = "Něco se pokazilo.";
            return error;
        case 408:
            error.message = "Server není dostupný, prosím zkuste to později.";
            return error;

        case 401:
            error.message = "Špatné heslo.";
            return error;
            
        case 404:
            error.message = "Stránka neexistuje.";
            return error;

        
        
    }

      console.error("Axios error:", error.message);
      return;
    }
    else{
        console.error("Unexpected error:", error);
        error.message = "Něco se pokazilo."
        return error
    }
}

export { composeError }