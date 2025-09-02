import { useState } from "react";
import { signOut} from "firebase/auth";
import { auth } from "../firebase";

export default function useSignOut() {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const logOut = async () => {
    try {
      setLoading(true);
      let res = await signOut(auth);
      setError(null);
      setLoading(false);
      return res.user;
    } catch (e) {
      setLoading(false);
      setError(e.message);
    }
  };

  return { error, loading, logOut };
}
