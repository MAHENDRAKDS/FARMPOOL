import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Warehouse, MapPin, Search, ArrowLeft } from "lucide-react";
import { getStorage, createBooking } from "../api/api";

function StorageDashboard() {
  const [search, setSearch] = useState("");
  const [storageList, setStorageList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedStorage, setSelectedStorage] = useState(null);
  const [farmerName, setFarmerName] = useState("");
  const [requestedDays, setRequestedDays] = useState(1);

  // LOAD STORAGE FROM BACKEND
  useEffect(() => {
    async function loadStorage() {
      try {
        const data = await getStorage();

        const formattedStorage = data.map(storage => ({
          id: storage.id,
          name: storage.name,
          location: storage.location,
          capacity: storage.capacity,
          type: storage.storage_type,
          status: storage.available ? "Available" : "Unavailable"
        }));

        setStorageList(formattedStorage);
      } catch (err) {
        console.error("Storage loading error:", err);
        setError("Unable to load storage facilities. Check backend connection.");
      } finally {
        setLoading(false);
      }
    }

    loadStorage();
  }, []);

  // STORAGE BOOKING
  async function handleBooking() {
    if (!farmerName.trim() || Number(requestedDays) < 1) {
      alert("Please enter your name and valid requested days.");
      return;
    }

    try {
      await createBooking({
        resource_type: "storage",
        resource_id: selectedStorage.id,
        farmer_name: farmerName.trim(),
        requested_days: Number(requestedDays)
      });

      alert("Storage booking request submitted successfully!");

      setSelectedStorage(null);
      setFarmerName("");
      setRequestedDays(1);

    } catch (error) {
      console.error(error);
      alert("Booking failed. Please try again.");
    }
  }

  // SEARCH STORAGE
  const filteredStorage = storageList.filter((storage) =>
    `${storage.name} ${storage.location} ${storage.type}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "30px", minHeight: "100vh", background: "#f5f8f3" }}>

      <Link to="/" style={{ color: "#26733b", textDecoration: "none" }}>
        <ArrowLeft size={18} /> Back to Home
      </Link>

      <div style={{ marginTop: "30px" }}>
        <Warehouse size={45} color="#26733b" />

        <h1 style={{ color: "#205c31" }}>Storage Finder</h1>

        <p>
          Discover agricultural storage facilities and find
          space for your harvested crops.
        </p>
      </div>

      <div style={{ margin: "25px 0", maxWidth: "500px" }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          background: "white",
          padding: "12px",
          borderRadius: "10px",
          border: "1px solid #ddd"
        }}>
          <Search size={20} />

          <input
            type="text"
            placeholder="Search by name, location or storage type..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              border: "none",
              outline: "none",
              width: "100%",
              fontSize: "15px"
            }}
          />
        </div>
      </div>

      <h2>Available Storage Facilities</h2>

      {loading && <p>Loading storage facilities...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && filteredStorage.length === 0 && (
        <p>No storage facilities found. Try another search.</p>
      )}

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px",
        marginTop: "20px"
      }}>

        {filteredStorage.map((storage) => (
          <div
            key={storage.id}
            style={{
              background: "white",
              padding: "22px",
              borderRadius: "12px",
              boxShadow: "0 3px 12px rgba(0,0,0,0.06)"
            }}
          >
            <Warehouse size={35} color="#26733b" />

            <h3>{storage.name}</h3>

            <p>
              <MapPin size={15} /> {storage.location}
            </p>

            <p>Storage Type: {storage.type}</p>

            <p>Capacity: {storage.capacity}</p>

            <p style={{
              color: storage.status === "Available" ? "green" : "red",
              fontWeight: "bold"
            }}>
              {storage.status}
            </p>

            <button
              disabled={storage.status !== "Available"}
              onClick={() => setSelectedStorage(storage)}
              style={{
                background: storage.status === "Available" ? "#26733b" : "#999",
                color: "white",
                border: "none",
                padding: "10px 18px",
                borderRadius: "7px",
                cursor: storage.status === "Available" ? "pointer" : "not-allowed"
              }}
            >
              Book Storage
            </button>
          </div>
        ))}

      </div>

      {selectedStorage && (
        <div style={{
          background: "white",
          padding: "25px",
          marginTop: "30px",
          borderRadius: "12px",
          maxWidth: "450px",
          boxShadow: "0 3px 12px rgba(0,0,0,0.08)"
        }}>
          <h2>Book {selectedStorage.name}</h2>

          <p>Enter your booking details.</p>

          <input
            type="text"
            placeholder="Farmer Name"
            value={farmerName}
            onChange={(e) => setFarmerName(e.target.value)}
            style={{
              display: "block",
              width: "100%",
              padding: "12px",
              marginBottom: "15px",
              boxSizing: "border-box"
            }}
          />

          <input
            type="number"
            min="1"
            placeholder="Requested Days"
            value={requestedDays}
            onChange={(e) => setRequestedDays(e.target.value)}
            style={{
              display: "block",
              width: "100%",
              padding: "12px",
              marginBottom: "15px",
              boxSizing: "border-box"
            }}
          />

          <button
            onClick={handleBooking}
            style={{
              background: "#26733b",
              color: "white",
              border: "none",
              padding: "12px 18px",
              borderRadius: "7px",
              cursor: "pointer",
              marginRight: "10px"
            }}
          >
            Submit Booking Request
          </button>

          <button
            onClick={() => setSelectedStorage(null)}
            style={{
              background: "#ddd",
              border: "none",
              padding: "12px 18px",
              borderRadius: "7px",
              cursor: "pointer"
            }}
          >
            Cancel
          </button>
        </div>
      )}

    </div>
  );
}

export default StorageDashboard;