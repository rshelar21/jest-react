import { useEffect, useState } from "react";
import { getUser } from "@/api/users.api";

export default function UserCard() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    getUser().then((data) => setUser(data));
  }, []);

  if (!user) return <p>Loading...</p>;

  return <h1 data-testid="username">{user.name}</h1>;
}
