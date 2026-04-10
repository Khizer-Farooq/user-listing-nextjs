import { User } from "@/types/user";

interface Props {
  user: User;
}

export default function UserCard({ user }: Props) {
  return (
    <div className="border p-4 rounded-lg shadow-md">
      <h2 className="font-bold text-lg">{user.name}</h2>
      <p>{user.email}</p>
      <p>{user.phone}</p>
      <p className="text-sm text-gray-500">{user.company.name}</p>
    </div>
  );
}