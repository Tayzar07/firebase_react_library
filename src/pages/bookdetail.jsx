import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import BookImg from "../assets/bookcover.jpg";
import useTheme from "../hooks/useTheme";
import useFirestore from "../hooks/useFirestore";
import Noteform from "../components/noteform";
import Notelist from "../components/notelist";

export default function bookdetail() {
  let { id } = useParams();

  // let {
  //   data: book,
  //   loading,
  //   error,
  // } = useFetch(`http://localhost:3000/books/${id}`);

  let { getDocument } = useFirestore();

  let { error, loading, data: book } = getDocument("books", id);

  let { isDark } = useTheme();

  return (
    <>
      {error && <p>{error}</p>}
      {loading && <p>loading...</p>}
      {book && (
        <>
          <div className="grid grid-cols-2">
            <div>
              <img src={BookImg} className="w-[80%]" alt="" />
            </div>
            <div className="space-y-3">
              <h1
                className={`text-3xl font-bold ${isDark ? "text-white" : ""}`}
              >
                {book.title}
              </h1>
              <div className="space-x-3">
                {book.categories.map((category) => (
                  <span
                    className="bg-blue-500 text-white rounded-full text-sm px-2 py-1"
                    key={category}
                  >
                    {category}
                  </span>
                ))}
              </div>
              <p className={`${isDark ? "text-white" : ""}`}>
                {book.description}
              </p>
            </div>
          </div>
          <div>
            <h3 className="font-bold text-xl text-primary my-3 text-center">
              My Notes
            </h3>
                <Noteform/>
            <Notelist/>
          </div>
        </>
      )}
    </>
  );
}
