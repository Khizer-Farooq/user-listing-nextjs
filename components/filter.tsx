
interface Props {
  filter: string;
  setFilter: (value: string) => void;
}

export default function Filter({ filter, setFilter }: Props) {
  return (
    <select
      value={filter}
      onChange={(e) => setFilter(e.target.value)}
      className="border p-2 rounded"
    >
      <option value="">All Companies</option>
      <option value="Group">Company: Group</option>
      <option value="LLC">Company: LLC</option>
    </select>
  );
}