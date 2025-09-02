import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useFirestore from "../hooks/useFirestore";

export default function noteform({ type = "create", setEditNote, editNote }) {
  let [body, setBody] = useState(null);

  let { updateDocument, addCollection } = useFirestore();
  let { id } = useParams();

  useEffect(() => {
    if (type == "update") {
      setBody(editNote.body);
    }
  }, [type]);

  let submitForm = async (e) => {
    e.preventDefault();
    if (type == "create") {
      let data = {
        body,
        bookUid: id,
      };
      await addCollection("notes", data);
      setBody("");
    } else {
      editNote.body = body;
      await updateDocument("notes", editNote.id, editNote,false);
      setEditNote(null);
    }
  };
  return (
    <form onSubmit={submitForm}>
      <textarea
        className="p-3 shadow-md bg-gray-50 w-full"
        cols="30"
        onChange={(e) => setBody(e.target.value)}
        rows="5"
        placeholder="what do you want to take a note?"
        value={body}
      ></textarea>
      <div className="flex space-x-3">
        <button
          type="submit"
          className="text-white bg-primary px-3 py-2 rounded-md my-3 cursor-pointer"
        >
          <span>{type == "create" ? "Add" : "Update"} Note</span>
        </button>
        {type == "update" && (
          <button
            type="button"
            onClick={() => setEditNote(null)}
            className="border text-primary border-primary px-3 py-2 rounded-md my-3 cursor-pointer"
          >
            <span>Cancel</span>
          </button>
        )}
      </div>
    </form>
  );
}
