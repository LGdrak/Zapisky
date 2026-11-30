import axios from 'axios';

const composeError = (error: Error) => {
    if (axios.isAxiosError(error)) {
      console.error("Axios error:", error.message);
    switch(error.status){
        case 408:
            error.message = "Server není dostupný, prosím zkuste to později.";
            return error;

        case 401:
            error.message = "Špatné heslo.";
            return error;
    }

      console.error("Axios error:", error.message);
      return;
    }
    else{
        console.error("Unexpected error:", error);
        error.message = "Something went wrong."
    }

    return error
}

export { composeError }