import React from "react";

const useOutsideClick = (callback: Function) => {
  const ref = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    const handleClick = (event: MouseEvent) => {
        if (ref.current && event.target instanceof Node && !ref.current.contains(event.target)) {
            callback();
        }
    };

    document.addEventListener('click', handleClick, true);

    return () => {
      document.removeEventListener('click', handleClick, true);
    };
  }, [ref]);

  return ref;
};

export default useOutsideClick