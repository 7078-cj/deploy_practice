import { useEffect, useState } from 'react'

function App() {
  const [data, setData] = useState()

  const getData = async () => {
    try {
      const response = await fetch(/api/')
      // change this to your actual API endpoint
      const jsonData = await response.json();
      console.log(jsonData);
      setData(jsonData);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    getData()
  }, [])

  return (
    <>
        {data && <div>{data.message}</div>}
    </>
  )
}

export default App
