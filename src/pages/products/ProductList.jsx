import axios from "axios";
import { useEffect, useState } from "react"

export default function ProductList() {
  const [data, setData] = useState([]);



  useEffect(() => {
    const getData = async () => {

      try {
        const response = await axios.get('https://dummyjson.com/products');
        setData(response.data.products);

      } catch (err) {
        console.log(err);
      }

    }
    getData();
  }, [])



  return (
    <div>

      {
        data.map((item) => {
          return (
            <div key={item.id}>
              <h1>{item.title}</h1>
              <p>{item.description}</p>
            </div>
          )
        })
      }



    </div>
  )
}
