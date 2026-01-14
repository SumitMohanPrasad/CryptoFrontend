import { useEffect, useState } from "react";
import { getRecentTransactions } from "../api/ethApi";
import "../styles/RecentTransactions.css";

const RecentTransactions = ({ address }) => {
  const [txs, setTxs] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!address) return;

    getRecentTransactions(address)
      .then((res) => setTxs(res.data))
      .catch((err) =>
        setError(err.response?.data?.message || "Failed to load transactions")
      );
  }, [address]);

  return (
    <div className="tx-card">
      <h3>Recent Transactions</h3>

      {error && <p className="tx-error">{error}</p>}

      {txs.length === 0 && !error && <p>No transactions found</p>}

      {txs.map((tx) => (
        <div key={tx.hash} className="tx-item">
          <p>
            <strong>Hash:</strong>{" "}
            <a
              href={`https://etherscan.io/tx/${tx.hash}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {tx.hash.slice(0, 20)}...
            </a>
          </p>
          <p>
            <strong>From:</strong> {tx.from}
          </p>
          <p>
            <strong>To:</strong> {tx.to}
          </p>
          <p>
            <strong>Value:</strong> {Number(tx.value) / 1e18} ETH
          </p>
          <p>
            <strong>Timestamp:</strong>{" "}
            {new Date(tx.timeStamp * 1000).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
};

export default RecentTransactions;
