import React, { useEffect, useState } from "react";
import { request } from "../../utils/request";

function Home() {
  const [data, setData] = useState(null);

  const getData = async () => {
    try {
      const response = await request.get("products");
      setData(response.data);
    } catch (error) {
      console.error("Ошибка при получении данных:", error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  console.log(data);

  return <div>Home</div>;
}

export default Home;
