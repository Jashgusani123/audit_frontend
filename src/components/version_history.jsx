const VersionHistory = ({ data }) => {
  return (
    <div className="history_container">
      <h2>Version History</h2>

      <table className="history_table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Timestamp</th>
            <th>Added Words</th>
            <th>Removed Words</th>
            <th>Old - New</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{new Date(item.timestamp).toLocaleString()}</td>
              <td>{item.addedWords.join(", ") || "-"}</td>
              <td>{item.removedWords.join(", ") || "-"}</td>
              <td>{item.oldLength} - {item.newLength}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default VersionHistory;
