import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useTheme from "../hooks/useTheme";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import useFirestore from "../hooks/useFirestore";
import { AuthContext } from "../contexs/AuthContext";

export default function Create() {
  let [title, setTitle] = useState("");
  let [description, setDescription] = useState("");
  let [newcategory, setNewcategory] = useState("");
  let [categories, setCategories] = useState([]);
  let [isEdit, setIsEdit] = useState(false);

  // let [file, setFile] = useState(null);
  // let [preview,setPreview] = useState(null);
  // let { setPostData, data: book } = useFetch(
  //   "http://localhost:3000/books",
  //   "POST"
  // );

  let { id } = useParams();
  
  let { addCollection, updateDocument} = useFirestore();
  
    
  useEffect(() => {
    if (id) {
      console.log("edit form",id);
      
      setIsEdit(true);
      let ref = doc(db, "books", id);
      getDoc(ref).then((doc) => {
        if (doc.exists()) {
          let { title, description, categories } = doc.data();
          setTitle(title);
          setDescription(description);
          setCategories(categories);
        }
      });
    } else {
      setIsEdit(false);
      setTitle("");
      setDescription("");
      setCategories([]);
    }
  }, []);
  let navigate = useNavigate();
  let addCategory = (e) => {
    if (categories.includes(newcategory)) {
      setNewcategory("");
      return;
    }
    setCategories((prev) => [newcategory, ...prev]);
    setNewcategory("");
  };

  let { user } = useContext(AuthContext);

  // let handlePhotoChange = (e) => {
  //   setFile(e.target.files[0]);
  // };

  // let handlePreviewImage = (file) => {
  //   let reader = new FileReader;
  //   reader.readAsDataURL(file);

  //   reader.onload = () => {
  //     setPreview(reader.result);
  //   };
  // };
  // useEffect(() => {
  //   if (file) {
  //     handlePreviewImage(file);
  //   }
  // }, [file]);

  let submitForm = async (e) => {
    e.preventDefault();
    let data = {
      title,
      description,
      categories,
      uid: user.uid,
    };
    if (isEdit) {
      await updateDocument("books", id, data);
    } else {
      await addCollection("books", data);
    }
    navigate("/");
  };

  let { isDark } = useTheme();

  return (
    <div className="h-screen">
      <form className="w-full max-w-lg mx-auto mt-5" onSubmit={submitForm}>
        <div className="flex flex-wrap -mx-3 mb-6 space-y-3">
          <div className="w-full px-3">
            <label
              className={`block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2 ${
                isDark ? "text-white" : ""
              }`}
              htmlFor="grid-password"
            >
              Book Title
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              value={title}
              type="text"
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Book Title"
            />
          </div>
          <div className="w-full px-3">
            <label
              className={`block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2 ${
                isDark ? "text-white" : ""
              }`}
              htmlFor="grid-password"
            >
              Book Description
            </label>
            <textarea
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              value={description}
              placeholder="Book Description"
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="w-full px-3">
            <label
              className={`block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2 ${
                isDark ? "text-white" : ""
              }`}
              htmlFor="grid-password"
            >
              Categories
            </label>
            <div className="flex items-center space-x-2">
              <input
                className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                onChange={(e) => setNewcategory(e.target.value)}
                type="text"
                value={newcategory}
                placeholder="Book Category"
              />
              <button
                onClick={addCategory}
                type="button"
                className="bg-primary p-1 rounded-lg mb-3 cursor-pointer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6 text-white"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
              </button>
            </div>
            <div className="flex flex-wrap">
              {categories.map((genre) => (
                <span
                  key={genre}
                  className="mx-1 my-1 text-white rounded-full px-2 py-1 text-sm bg-primary"
                >
                  {genre}
                </span>
              ))}
            </div>
          </div>
          {/* <div className="w-full px-3">
            <label
              className={`block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2 ${
                isDark ? "text-white" : ""
              }`}
              htmlFor="grid-password"
            >
              Book Cover
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              type="file"
              onChange={handlePhotoChange}
            />
            {preview && <img src={preview} alt="" className="mx-auto" width={500} />}
          </div> */}
        </div>
        <button className="text-white bg-primary px-3 py-2 rounded-2xl flex gap-1 w-full justify-center cursor-pointer">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            />
          </svg>
          <span className="">{isEdit ? "Update" : "Create"} Book</span>
        </button>
      </form>
    </div>
  );
}
