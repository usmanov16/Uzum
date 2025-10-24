import React, { useEffect, useState } from "react";
import { request } from "../../utils/request";
import toast from "react-hot-toast";

export const loader = async () => {
  try {
    const response = await request.get("products?style=comedy");

    if (!response.status === 200) {
      throw new Error(response.message);
    }
    return response.data;
  } catch (error) {
    toast.error(error.message);
  }
};

function Home() {
  const [data, setData] = useState(null);

  const getData = async () => {};

  useEffect(() => {
    getData();
  }, []);

  console.log(data);

  return <div>Home</div>;
}

export default Home;
