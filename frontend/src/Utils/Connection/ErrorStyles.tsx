export const addErrorStyles = (target: HTMLInputElement) => {
target.classList.add("ring-error-color", "focus:ring-error-color");
target.classList.remove("ring-input-outline", "dark:ring-neutral-200");
if (target.previousElementSibling){
    target.previousElementSibling.classList.add("text-error-color")
}   
}

export const removeErrorStyles = (target: HTMLInputElement) => {
target.classList.remove("ring-error-color", "focus:ring-error-color");
target.classList.add("ring-input-outline", "dark:ring-neutral-200");
if (target.previousElementSibling){
    target.previousElementSibling.classList.remove("text-error-color")
}    
}