"use client"

import axios from "axios";
import { useEffect, useState } from "react";

interface ListData {
  id: number;
  title: string;
}

const MainPage = () => {
  const [listData, setListData] = useState<ListData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const fetchData = async () => {
    try {
      setIsLoading(true);
      const result = await axios.get('https://hacker-news.firebaseio.com/v0/topstories.json?print=pretty');

      if (result && !!result.data.length) {
        const lists = result.data.map((id: number) => new Promise(resolve => resolve(axios.get(`https://hacker-news.firebaseio.com/v0/item/${id}.json?print=pretty`))));

        Promise.all(lists).then(async (values) => {
          setIsLoading(false);
          if (values && !!values.length) {
            values.map((valData) => {
              setListData((prev) => {
                return [...prev, { id: valData.data.id, title: valData.data.title }];
              });
            });
          } else {
            setListData([]);
          }
        });
      }
    } catch {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    console.log(listData);
  }, [listData]);

  if (isLoading) {
    return (
      <h2>Loading list...</h2>
    );
  }

  return (
    <>
      <div style={{ padding: '20px 40px' }}>
        <h1 style={{ marginBottom: '20px', fontSize: '15px', fontWeight: '700' }}>List:</h1>
        <ol style={{ listStyleType: 'numeric' }}>
          {
            !!listData.length && listData.map((listVal) => {
              return (
                <li key={listVal.id} style={{ marginBottom: '10px' }}>
                  {listVal.title}
                </li>
              )
            })
          }
        </ol>
      </div>
    </>
  );
};

export default MainPage;