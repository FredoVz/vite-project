export default function DataSiswa() {
    const students = ['Fredo', 'Excello', 'Vidi', 'Ajeng'];
    return (
      <ul>
        {
          students.map((student) => (
            <li key={student}>{student}</li>
          ))
        }
      </ul>
    )
  }