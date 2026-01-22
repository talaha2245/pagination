import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import Card from "./Card";

const RandomUser = () => {
  const [loading, setloading] = useState(false);
  const [data, setdata] = useState([]);
  const totalpage = useRef(0)
  const itmesInPage = useRef(9)
  const [pages , setpages] = useState()
  const [pagenumber , setpagenumber ] = useState(0)
  const getdata = async () => {
    const response = await axios({
      url: "https://dummyjson.com/users?limit=0",
      method: "GET",
    });
    console.log(response.data.users[0]);
    setdata(response.data.users);
    setloading(true);
    totalpage.current  = Math.floor(response.data.users.length/itmesInPage.current)
    console.log(totalpage.current +"the currnet page is" , response.data.users.length + " teh legth of data" + itmesInPage.current +"items in each page")
    let temp = []
    for(let i = 0 ; i < totalpage.current ; i ++){
      temp.push(i+1)
    }
    setpages(temp)
    // console.log("the page array is " + pages)
  };
  useEffect(() => {
    getdata();
  }, []);
  if (!loading) {
    return <>Loading </>;
  }
  return (
    <>
      <div className="w-screen h-screen p-5 flex flex-col items-center gap-10">
        <div id="rendernumbers" className="flex gap-3">
          {
            pages.map((page,id)=>{
              // console.log(" am rendering the page" + page )
              return <div key={id} className="border rounded p-1 overflow-auto cursor-pointer ">
                  <h1 className="font-bold text-xl" onClick={(e)=>{
                    // console.log(page)
                    setpagenumber(page - 1)
                  }}>{page}</h1>
              </div>
            })
          }
        </div>
        <div id="render-list-itmes" className="grid grid-cols-3 gap-3 ">
          {
            data.slice(itmesInPage.current * pagenumber , itmesInPage.current * (pagenumber + 1) ).map((resp,id)=>{
              console.log(" the value is " + itmesInPage.current * pagenumber + " the end value is " + itmesInPage.current * (pagenumber + 1) )
              return <Card key= {id} probs = {resp}></Card>
            })
          }
        </div>

      </div>
    </>
  );
};

export default RandomUser;
