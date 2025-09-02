import React, { useEffect, useRef, useState } from "react";
import { db } from "../firebase";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";

export default function useFirestore() {
  let getCollection = (colName, _q,search) => {
    let qRef = useRef(_q).current;
    let [error, setError] = useState("");
    let [loading, setLoading] = useState(false);
    let [data, setData] = useState([]);

    useEffect(() => {
      setLoading(true);
      let ref = collection(db, colName);
      let queries = [];
      if (qRef) {
        queries.push(where(...qRef));
      }
      queries.push(orderBy("date", "desc"));
      let q = query(ref, ...queries);
      onSnapshot(q, (docs) => {
        if (docs.empty) {
          setError("No Document founded.");
          setLoading(false);
          setData([]);
        } else {
          let collectionDatas = [];
          docs.forEach((doc) => {
            let document = { id: doc.id, ...doc.data() };
            collectionDatas.push(document);
          });

          if (search) {
            let searchData = collectionDatas.filter((doc) => {
              return doc.title.includes(search);
            });
            setData(searchData);
          }else{
            setData(collectionDatas);
          }
          console.log(data);
          
          setLoading(false);
          setError("");
        }
      });
    }, [qRef, search]);

    return { error, loading, data };
  };

  let getDocument = (colName, id) => {
    let [error, setError] = useState("");
    let [loading, setLoading] = useState(false);
    let [data, setData] = useState(null);

    useEffect(() => {
      setLoading(true);
      let ref = doc(db, colName, id);
      onSnapshot(ref, (doc) => {
        if (doc.exists()) {
          let document = { id: doc.id, ...doc.data() };
          setData(document);
          setLoading(false);
          setError("");
        } else {
          setError("No documents found.");
          setLoading(false);
        }
      });
    }, [id]);
    return { error, loading, data };
  };

  let addCollection = async (colName, data) => {
    data.date = serverTimestamp();
    let ref = collection(db, colName);
    return addDoc(ref, data);
  };

  let deleteDocument = async (colName, id) => {
    let ref = doc(db, colName, id);
    return deleteDoc(ref);
  };

  let updateDocument = async (colName, id, data, updateDate = true) => {
    if (updateDate) {
      data.date = serverTimestamp();
    }
    let ref = doc(db, colName, id);
    return updateDoc(ref, data);
  };

  return {
    getCollection,
    getDocument,
    addCollection,
    deleteDocument,
    updateDocument,
  };
}
