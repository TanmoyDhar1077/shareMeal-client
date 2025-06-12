import { useEffect } from "react";

const useTitle = (title) => {
  useEffect(() => {
    document.title = `${title} | ShareMeal`;
  }, [title]);
};

export default useTitle;
