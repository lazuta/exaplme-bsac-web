import Link from "next/link";

export default async function StudentsPage({
  searchParams,
}: {
  searchParams?: { created?: string; name?: string };
}) {
  const created = searchParams?.created === "1";
  const name = searchParams?.name ?? "";

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/students`,
    { cache: "no-store" }
  );
  const payload = await res.json();
  const students = payload?.data ?? [];

  return (
    <main style={{ maxWidth: 720, margin: "40px auto", padding: 16 }}>
      <h1>Список студентов</h1>

      {created && (
        <div
          style={{
            padding: 12,
            border: "1px solid #cce5cc",
            background: "#f4fff4",
            margin: "16px 0",
          }}
        >
          Запись успешно добавлена{name ? `: ${name}` : ""}.
        </div>
      )}

      <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        <Link href="/students/new">Добавить студента</Link>
      </div>

      <table width="100%" cellPadding={8} style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f6f6f6" }}>
            <th align="left">ID</th>
            <th align="left">Имя</th>
            <th align="left">Email</th>
            <th align="left">Группа</th>
            <th align="left">Создан</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s: any) => (
            <tr key={s.id} style={{ borderTop: "1px solid #eee" }}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.groupName ?? "—"}</td>
              <td>{new Date(s.createdAt).toLocaleString()}</td>
            </tr>
          ))}
          {students.length === 0 && (
            <tr>
              <td colSpan={5} style={{ padding: 24, textAlign: "center", color: "#666" }}>
                Пока нет данных. Добавьте первую запись.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </main>
  );
}
