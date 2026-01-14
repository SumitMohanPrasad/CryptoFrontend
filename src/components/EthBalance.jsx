import { useState } from "react";
import { getEthBalance } from "../api/ethApi";
import "../styles/EthBalance.css";
import RecentTransactions from "./RecentTransactions";


const EthBalance = () => {
  const [address, setAddress] = useState("");
  const [balance, setBalance] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setBalance(null);

    if (!address) {
      setError("Ethereum address is required");
      return;
    }

    try {
      setLoading(true);
      const response = await getEthBalance(address);
      setBalance(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch ETH balance");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="eth-card">
      <h2>ETH Balance Checker</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Ethereum address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="eth-input"
        />

        <button type="submit" className="eth-button" disabled={loading}>
          {loading ? "Checking..." : "Check Balance"}
        </button>
      </form>

      {balance && (
        <div className="eth-result">
          <p><strong>Address:</strong> {balance.address}</p>
          <p><strong>Balance:</strong> {balance.balanceInEth} ETH</p>
        </div>
      )}

      {balance && <RecentTransactions address={address} />}


      {error && <p className="eth-error">{error}</p>}
    </div>
  );
};

export default EthBalance;