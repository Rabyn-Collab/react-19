import axios from "axios";
import { useEffect, useState } from "react"
import withAuth from "../../hoc/withAuth";
import ProductList from "../products/ProductList";

export default function Home() {
  const [data, setData] = useState([]);

  const Products = withAuth(ProductList)

  useEffect(() => {
    const getData = async () => {

      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
        setData(response.data);

      } catch (err) {
        console.log(err);
      }

    }
    getData();
  }, [])



  return (
    <div>
      <Products age={90} />

      {
        data.map((item) => {
          return (
            <div key={item.id}>
              <h1>{item.title}</h1>
              <p>{item.body}</p>
            </div>
          )
        })
      }



    </div>
  )
}
