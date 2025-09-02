import React, { useContext, useEffect, useState } from "react";
import bookcover from "../assets/bookcover.jpg";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useTheme from "../hooks/useTheme";

import trash from "../assets/trash.svg";
import pencil from "../assets/pencil.svg";
import useFirestore from "../hooks/useFirestore";
import { AuthContext } from "../contexs/AuthContext";

export default function booklist() {
  let location = useLocation();
  let param = new URLSearchParams(location.search);

  let search = param.get("search");

  let navigate = useNavigate();

  let { user } = useContext(AuthContext);

  let { getCollection, deleteDocument } = useFirestore();

  let {
    error,
    data: books,
    loading,
  } = getCollection("books", ["uid", "==", user.uid],search);
  // let {
  //   data: book,
  //   loading,
  //   error,
  // } = useFetch(`http://localhost:3000/books${search? `?q=${search}`: ""}`);

  let deleteBook = async (e, id) => {
    e.preventDefault();
    await deleteDocument("books", id);
    // setBooks((prev) => prev.filter((b) => b.id !== id));
  };

  if (error) {
    return <p className="text-xl text-center pt-[100px]">{error}</p>;
  }

  let { isDark } = useTheme();
  return (
    <div>
      {loading && <p>Loading...</p>}
      {!!books && (
        <div className="grid md:grid-cols-4 grid-cols-2 gap-4 my-3 ">
          {books.map((b) => (
            <Link to={`/books/${b.id}`} key={b.id}>
              <div
                className={`p-4 border-1 border-gray-300 md:min-h-[510px] min-h-[400px] space-y-3 ${
                  isDark ? "bg-dcard border-primary" : ""
                }`}
              >
                <img src={bookcover} alt="" />
                <div
                  className={`text-center space-y-2 ${
                    isDark ? "text-white" : ""
                  }`}
                >
                  <h1>{b.title}</h1>
                  <p>{b.description}</p>
                </div>
                {/* genres */}

                <div className="col-span-9 flex flex-wrap">
                  {b.categories.map((genre) => (
                    <span
                      key={genre}
                      className="mx-1 my-1 text-white rounded-2xl px-2 py-1 text-xs bg-blue-500"
                    >
                      {genre}
                    </span>
                  ))}
                </div>

                <div className="col-span-3">
                  <div className="flex justify-end">
                    <img
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/edit/${b.id}`);
                      }}
                      src={pencil}
                      alt=""
                    />

                    <img
                      src={trash}
                      onClick={(e) => deleteBook(e, b.id)}
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
      {books && !books.length && (
        <p className="text-center text-xl text-gray-500">
          No Search Results Found
        </p>
      )}
    </div>
  );
}
